/**
 * Reads the Sanity context for a project draft and writes the draft. Used by the `sanity-project-draft` skill.
 *
 *   npx sanity exec .claude/skills/sanity-project-draft/scripts/project-draft.ts -- context <repo>
 *   npx sanity exec .claude/skills/sanity-project-draft/scripts/project-draft.ts -- write <payload.json> --dry-run [--out <file.ndjson>]
 *   npx sanity exec .claude/skills/sanity-project-draft/scripts/project-draft.ts --with-user-token -- write <payload.json>
 *
 * Reads work with `SANITY_API_READ_TOKEN`; a real write needs `npx sanity login` and `--with-user-token`.
 * Everything is written as a draft; publishing stays in Studio.
 */
import { randomUUID } from "node:crypto";
import { createReadStream, existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { basename, resolve } from "node:path";
import { getCliClient } from "sanity/cli";

import { ICONS } from "../../../../components/ui/icon-registry";

import { type ProjectDraftPayload, projectDraftPayloadSchema } from "./project-draft.schema";
import {
  buildGroupDraft,
  buildImageItem,
  buildProjectDraft,
  buildPublishOrder,
  buildReference,
  buildTechnologyDraft,
  findPendingGroupIds,
  findProjectByGithub,
  findTechnologyByName,
  getDraftId,
  getPublishedId,
  type ImageItem,
  isDraftId,
  parseRepository,
  type Reference,
  type SanityDocument,
  summarizeTechnologies,
  type TechnologySummary
} from "./project-draft.utils";

type ProjectSummary = SanityDocument & { links?: { github?: string | null } | null };

const API_VERSION = "2026-01-27";
const ICON_NAMES = Object.keys(ICONS);

const cliClient = getCliClient({ apiVersion: API_VERSION });
const userToken = cliClient.config().token;
const client = cliClient.withConfig({
  perspective: "raw",
  token: userToken ?? process.env.SANITY_API_READ_TOKEN,
  useCdn: false
});

function createKey(): string {
  return randomUUID().replaceAll("-", "").slice(0, 12);
}

function print(value: unknown): void {
  process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}

function readOption(args: Array<string>, name: string): string | undefined {
  const index = args.indexOf(name);
  return index === -1 ? undefined : args[index + 1];
}

async function fetchProjects(): Promise<Array<ProjectSummary>> {
  return client.fetch<Array<ProjectSummary>>(`*[_type == "project"]`);
}

async function fetchTechnologies(): Promise<Array<TechnologySummary>> {
  return client.fetch<Array<TechnologySummary>>(
    `*[_type == "technology"]{ _id, name, icon, "usage": count(*[_type != "technology" && references(^._id)]) }`
  );
}

async function fetchGroups(): Promise<Array<SanityDocument>> {
  return client.fetch<Array<SanityDocument>>(`*[_type == "projectGroup"]`);
}

function preferDraft<T extends { _id: string }>(documents: Array<T>, id: string): T | null {
  return (
    documents.find((document) => document._id === getDraftId(id)) ??
    documents.find((document) => document._id === getPublishedId(id)) ??
    null
  );
}

async function context(input: string): Promise<void> {
  const repository = parseRepository(input);
  const [projects, technologies, groups] = await Promise.all([fetchProjects(), fetchTechnologies(), fetchGroups()]);
  const project = findProjectByGithub(projects, repository.url);
  const projectId = project ? getPublishedId(project._id) : null;
  const groupIds = [...new Set(groups.map((group) => getPublishedId(group._id)))];

  print({
    groups: groupIds.flatMap((id) => {
      const group = preferDraft(groups, id);
      if (!group) {
        return [];
      }
      const references = Array.isArray(group.projects) ? (group.projects as Array<{ _ref?: string }>) : [];
      const titles = references.flatMap((reference) => {
        const member = reference._ref ? preferDraft(projects, reference._ref) : null;
        return member ? [String(member.title)] : [];
      });
      return [
        {
          containsProject: projectId ? references.some((reference) => reference._ref === projectId) : false,
          hasDraft: groups.some((document) => document._id === getDraftId(id)),
          id,
          label: group.label,
          projects: titles
        }
      ];
    }),
    icons: ICON_NAMES,
    project: project
      ? {
          description: project.description,
          featured: project.featured,
          hasDraft: isDraftId(project._id),
          highlights: project.highlights,
          id: projectId,
          imageCount: Array.isArray(project.images) ? project.images.length : 0,
          links: project.links,
          published: projects.some((document) => document._id === projectId),
          technologyIds: Array.isArray(project.technologies)
            ? (project.technologies as Array<{ _ref?: string }>).map((reference) => reference._ref)
            : [],
          title: project.title
        }
      : null,
    repository,
    technologies: summarizeTechnologies(technologies)
  });
}

async function readPayload(path: string): Promise<ProjectDraftPayload> {
  const raw: unknown = JSON.parse(await readFile(resolve(path), "utf8"));
  const result = projectDraftPayloadSchema.safeParse(raw);

  if (!result.success) {
    throw new Error(`Invalid payload:\n${JSON.stringify(result.error.issues, null, 2)}`);
  }

  return result.data;
}

async function write(path: string, dryRun: boolean, outPath: string | undefined): Promise<void> {
  if (!(dryRun || userToken)) {
    throw new Error("Writing needs a user token: run `npx sanity login`, then add --with-user-token.");
  }

  const payload = await readPayload(path);
  const [projects, technologies, groups] = await Promise.all([fetchProjects(), fetchTechnologies(), fetchGroups()]);
  const errors: Array<string> = [];

  for (const technology of payload.newTechnologies) {
    if (!ICON_NAMES.includes(technology.icon)) {
      errors.push(`Icon "${technology.icon}" of "${technology.name}" is not in components/ui/icon-registry.ts`);
    }

    const duplicate = findTechnologyByName(technologies, technology.name);
    if (duplicate) {
      errors.push(
        `Technology "${technology.name}" already exists; use { "kind": "existing", "id": "${duplicate.id}" } instead`
      );
    }
  }

  const technologyRefs: Array<Reference> = [];
  const technologyDrafts: Array<SanityDocument> = [];
  const newTechnologyIds = new Map(payload.newTechnologies.map((technology) => [technology.key, randomUUID()]));

  for (const technology of payload.newTechnologies) {
    technologyDrafts.push(buildTechnologyDraft(newTechnologyIds.get(technology.key) ?? randomUUID(), technology));
  }

  for (const choice of payload.project.technologies) {
    if (choice.kind === "new") {
      const id = newTechnologyIds.get(choice.key);
      if (id) {
        technologyRefs.push(buildReference(id, "technology", false, createKey));
      }
      continue;
    }

    const publishedId = getPublishedId(choice.id);
    const versions = technologies.filter((technology) => getPublishedId(technology._id) === publishedId);

    if (versions.length === 0) {
      errors.push(`Technology "${choice.id}" does not exist`);
      continue;
    }

    const isPublished = versions.some((technology) => technology._id === publishedId);
    technologyRefs.push(buildReference(publishedId, "technology", isPublished, createKey));
  }

  const existing = findProjectByGithub(projects, payload.project.links.github);
  const projectId = existing ? getPublishedId(existing._id) : randomUUID();
  const projectIsPublished = projects.some((project) => project._id === projectId);
  const baseHasImages = Array.isArray(existing?.images) && existing.images.length > 0;
  const imagesToUpload = baseHasImages ? [] : payload.images;

  if (!baseHasImages && payload.images.length === 0) {
    errors.push("The project needs at least one image");
  }

  for (const image of imagesToUpload) {
    if (!existsSync(resolve(image.path))) {
      errors.push(`Image file not found: ${image.path}`);
    }
  }

  const group = payload.groupId ? preferDraft(groups, payload.groupId) : null;

  if (payload.groupId && !group) {
    errors.push(`Project group "${payload.groupId}" does not exist`);
  }

  if (errors.length > 0) {
    throw new Error(errors.join("\n"));
  }

  const images: Array<ImageItem> = [];

  for (const [index, image] of imagesToUpload.entries()) {
    const assetId = dryRun
      ? `image-dry-run-${index}`
      : (
          await client.assets.upload("image", createReadStream(resolve(image.path)), {
            filename: basename(image.path)
          })
        )._id;
    images.push(buildImageItem(assetId, image.alt, createKey));
  }

  const projectDraft = buildProjectDraft({
    base: existing,
    id: projectId,
    images,
    project: payload.project,
    technologies: technologyRefs
  });
  const groupDraft = group ? buildGroupDraft(group, projectId, projectIsPublished, createKey) : null;
  const documents = [...technologyDrafts, projectDraft, ...(groupDraft ? [groupDraft] : [])];

  if (outPath) {
    await writeFile(resolve(outPath), `${documents.map((document) => JSON.stringify(document)).join("\n")}\n`);
  }

  if (!dryRun) {
    const transaction = client.transaction();
    for (const technology of technologyDrafts) {
      transaction.create(technology);
    }
    transaction.createOrReplace(projectDraft);
    if (groupDraft) {
      transaction.createOrReplace(groupDraft);
    }
    await transaction.commit();
  }

  const groupDraftIds = [...(groupDraft ? [groupDraft._id] : []), ...findPendingGroupIds(groups, projectId)];

  print({
    documents,
    dryRun,
    group: payload.groupId ? { added: Boolean(groupDraft), id: getPublishedId(payload.groupId) } : null,
    imagesKept: baseHasImages,
    mode: existing ? "update" : "create",
    projectId,
    publishOrder: buildPublishOrder({ groupDraftIds, projectId, technologies: technologyRefs }),
    technologyIds: technologyDrafts.map((technology) => getPublishedId(technology._id))
  });
}

async function main(): Promise<void> {
  const [command, argument, ...rest] = process.argv.slice(2);

  if (command === "context" && argument) {
    await context(argument);
    return;
  }

  if (command === "write" && argument) {
    await write(argument, rest.includes("--dry-run"), readOption(rest, "--out"));
    return;
  }

  throw new Error("Usage: context <repo> | write <payload.json> [--dry-run] [--out <file.ndjson>]");
}

main().catch((error: unknown) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
