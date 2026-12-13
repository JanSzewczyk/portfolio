import type { ProjectDraftPayload } from "./project-draft.schema";

const DRAFTS_PREFIX = "drafts.";
const SYSTEM_FIELDS = ["_rev", "_createdAt", "_updatedAt"] as const;

const DEFAULT_GITHUB_OWNER = "JanSzewczyk";

export type Repository = {
  name: string;
  owner: string;
  url: string;
};

export type Reference = {
  _key: string;
  _ref: string;
  _strengthenOnPublish?: { type: string };
  _type: "reference";
  _weak?: true;
};

export type ImageItem = {
  _key: string;
  _type: "image";
  alt: string;
  asset: { _ref: string; _type: "reference" };
};

export type SanityDocument = {
  _id: string;
  _type: string;
  [field: string]: unknown;
};

export type TechnologySummary = {
  _id: string;
  icon: string | null;
  name: string;
  usage: number;
};

export type TechnologyContext = {
  icon: string | null;
  id: string;
  name: string;
  preferred: boolean;
  published: boolean;
  usage: number;
};

type KeyFactory = () => string;

export function isDraftId(id: string): boolean {
  return id.startsWith(DRAFTS_PREFIX);
}

export function getPublishedId(id: string): string {
  return isDraftId(id) ? id.slice(DRAFTS_PREFIX.length) : id;
}

export function getDraftId(id: string): string {
  return `${DRAFTS_PREFIX}${getPublishedId(id)}`;
}

/**
 * Accepts `name`, `owner/name`, an https GitHub URL (with or without `.git` or a sub-path) or an SSH remote.
 * A bare name gets the default owner.
 */
export function parseRepository(input: string, defaultOwner: string = DEFAULT_GITHUB_OWNER): Repository {
  const value = input.trim();
  const urlMatch = value.match(/^(?:https?:\/\/)?(?:www\.)?github\.com\/([^/\s]+)\/([^/\s#?]+)/i);
  const sshMatch = value.match(/^git@github\.com:([^/\s]+)\/([^/\s]+)$/i);
  const pathMatch = value.match(/^([A-Za-z0-9-]+)\/([A-Za-z0-9._-]+)$/);
  const nameMatch = value.match(/^[A-Za-z0-9._-]+$/);

  let owner: string;
  let name: string;

  if (urlMatch?.[1] && urlMatch[2]) {
    [owner, name] = [urlMatch[1], urlMatch[2]];
  } else if (sshMatch?.[1] && sshMatch[2]) {
    [owner, name] = [sshMatch[1], sshMatch[2]];
  } else if (pathMatch?.[1] && pathMatch[2]) {
    [owner, name] = [pathMatch[1], pathMatch[2]];
  } else if (nameMatch) {
    [owner, name] = [defaultOwner, value];
  } else {
    throw new Error(`Not a GitHub repository name or URL: "${input}"`);
  }

  name = name.replace(/\.git$/i, "");

  return { name, owner, url: `https://github.com/${owner}/${name}` };
}

/** Stored `links.github` values carry stray spaces, `www.`, `.git` or a trailing slash; compare them normalised. */
export function normalizeGithubUrl(url: string): string {
  return url
    .trim()
    .toLowerCase()
    .replace(/^http:\/\//, "https://")
    .replace(/^https:\/\/www\./, "https://")
    .replace(/\/+$/, "")
    .replace(/\.git$/, "");
}

function normalizeTechnologyName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

/** Picks the project whose `links.github` points at the repository, preferring its draft over the published version. */
export function findProjectByGithub<T extends { _id: string; links?: { github?: string | null } | null }>(
  projects: Array<T>,
  githubUrl: string
): T | null {
  const target = normalizeGithubUrl(githubUrl);
  const matches = projects.filter((project) => {
    const github = project.links?.github;
    return github ? normalizeGithubUrl(github) === target : false;
  });
  const publishedIds = new Set(matches.map((project) => getPublishedId(project._id)));

  if (publishedIds.size > 1) {
    throw new Error(`Several projects link to ${githubUrl}: ${[...publishedIds].join(", ")}`);
  }

  return matches.find((project) => isDraftId(project._id)) ?? matches[0] ?? null;
}

/**
 * Collapses drafts and published versions to one entry per technology and marks, among technologies with the
 * same normalised name, the one to reuse: published first, then the most referenced.
 */
export function summarizeTechnologies(technologies: Array<TechnologySummary>): Array<TechnologyContext> {
  const byId = new Map<string, TechnologyContext>();

  for (const technology of technologies) {
    const id = getPublishedId(technology._id);
    const published = !isDraftId(technology._id);
    const current = byId.get(id);

    if (!current || isDraftId(technology._id)) {
      byId.set(id, {
        icon: technology.icon,
        id,
        name: technology.name.trim(),
        preferred: false,
        published: published || (current?.published ?? false),
        usage: Math.max(technology.usage, current?.usage ?? 0)
      });
    } else {
      current.published = current.published || published;
      current.usage = Math.max(current.usage, technology.usage);
    }
  }

  const entries = [...byId.values()];
  const byName = new Map<string, Array<TechnologyContext>>();

  for (const entry of entries) {
    const key = normalizeTechnologyName(entry.name);
    byName.set(key, [...(byName.get(key) ?? []), entry]);
  }

  for (const group of byName.values()) {
    const [best] = [...group].sort(
      (a, b) => Number(b.published) - Number(a.published) || b.usage - a.usage || a.id.localeCompare(b.id)
    );
    if (best) {
      best.preferred = true;
    }
  }

  return entries.sort((a, b) => a.name.localeCompare(b.name));
}

/** The technology to reuse for a name, or `null` when no technology has it (case and extra spaces ignored). */
export function findTechnologyByName(technologies: Array<TechnologySummary>, name: string): TechnologyContext | null {
  const target = normalizeTechnologyName(name);
  const match = summarizeTechnologies(technologies).find(
    (technology) => technology.preferred && normalizeTechnologyName(technology.name) === target
  );

  return match ?? null;
}

/**
 * A strong reference must point at a published document. For a target that exists only as a draft, Sanity
 * expects a weak reference with `_strengthenOnPublish`, which becomes strong when the referring document is published.
 */
export function buildReference(id: string, type: string, isPublished: boolean, createKey: KeyFactory): Reference {
  const reference: Reference = { _key: createKey(), _ref: getPublishedId(id), _type: "reference" };

  return isPublished ? reference : { ...reference, _strengthenOnPublish: { type }, _weak: true };
}

export function buildImageItem(assetId: string, alt: string, createKey: KeyFactory): ImageItem {
  return { _key: createKey(), _type: "image", alt, asset: { _ref: assetId, _type: "reference" } };
}

export function buildTechnologyDraft(
  id: string,
  technology: ProjectDraftPayload["newTechnologies"][number]
): SanityDocument {
  return {
    _id: getDraftId(id),
    _type: "technology",
    icon: technology.icon,
    name: technology.name,
    ...(technology.description ? { description: technology.description } : {})
  };
}

function stripSystemFields(document: SanityDocument): SanityDocument {
  const copy: SanityDocument = { ...document };
  for (const field of SYSTEM_FIELDS) {
    delete copy[field];
  }
  return copy;
}

function compactLinks(links: ProjectDraftPayload["project"]["links"]): Record<string, string> {
  return Object.fromEntries(
    Object.entries(links).filter((entry): entry is [string, string] => typeof entry[1] === "string")
  );
}

type ProjectDraftInput = {
  /** The project's current draft, or its published version when it has no draft; `null` for a new project. */
  base: SanityDocument | null;
  id: string;
  images: Array<ImageItem>;
  project: ProjectDraftPayload["project"];
  technologies: Array<Reference>;
};

/** An update rewrites the content fields and keeps the base's images (unless it has none) and `featured`. */
export function buildProjectDraft({ base, id, images, project, technologies }: ProjectDraftInput): SanityDocument {
  const baseImages = Array.isArray(base?.images) ? base.images : [];

  return {
    ...(base ? stripSystemFields(base) : { featured: false }),
    _id: getDraftId(id),
    _type: "project",
    description: project.description,
    highlights: project.highlights,
    images: baseImages.length > 0 ? baseImages : images,
    links: compactLinks(project.links),
    technologies,
    title: project.title
  };
}

function listsProject(group: SanityDocument, projectId: string): boolean {
  const projects = Array.isArray(group.projects) ? (group.projects as Array<{ _ref?: string }>) : [];
  return projects.some((reference) => reference._ref === getPublishedId(projectId));
}

/** Ids of the group drafts that add the project while their published version does not list it yet. */
export function findPendingGroupIds(groups: Array<SanityDocument>, projectId: string): Array<string> {
  return groups
    .filter((group) => {
      if (!(isDraftId(group._id) && listsProject(group, projectId))) {
        return false;
      }
      const published = groups.find((document) => document._id === getPublishedId(group._id));
      return published ? !listsProject(published, projectId) : true;
    })
    .map((group) => group._id);
}

type PublishOrderInput = {
  groupDraftIds: Array<string>;
  projectId: string;
  technologies: Array<Reference>;
};

/**
 * The drafts to publish, in order: technologies without a published version (their references are weak), the
 * project, then its group. Covers drafts written by an earlier run, not only by this one.
 */
export function buildPublishOrder({ groupDraftIds, projectId, technologies }: PublishOrderInput): Array<string> {
  const technologyDraftIds = technologies
    .filter((reference) => reference._weak)
    .map((reference) => getDraftId(reference._ref));

  return [...new Set([...technologyDraftIds, getDraftId(projectId), ...groupDraftIds])];
}

/** Returns the group's draft with the project appended, or `null` when the group already lists the project. */
export function buildGroupDraft(
  group: SanityDocument,
  projectId: string,
  projectIsPublished: boolean,
  createKey: KeyFactory
): SanityDocument | null {
  const projects = Array.isArray(group.projects) ? (group.projects as Array<{ _ref?: string }>) : [];
  const publishedProjectId = getPublishedId(projectId);

  if (listsProject(group, publishedProjectId)) {
    return null;
  }

  return {
    ...stripSystemFields(group),
    _id: getDraftId(group._id),
    projects: [...projects, buildReference(publishedProjectId, "project", projectIsPublished, createKey)]
  };
}
