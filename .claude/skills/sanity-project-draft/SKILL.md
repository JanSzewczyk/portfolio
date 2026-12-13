---
name: sanity-project-draft
description: Drafts a portfolio project in Sanity from a GitHub repository. Takes a repository name (owner JanSzewczyk by default) or link, reads the repository, shows a preview of the `project` document (title, description, highlights, images, technologies, links, group) and, after approval, writes it as a draft; publishing stays in Studio. Use when the user wants a project added to or refreshed on the portfolio site ("add <repo> to the portfolio", "draft a project from <url>", "dodaj projekt <repo> na stronę", "przygotuj opis projektu z repo"). NOT for editing schemas or publishing documents.
---

# Sanity project draft

Turns a repository into a draft `project` document. The script
[`scripts/project-draft.ts`](scripts/project-draft.ts) does every Sanity read and
write; this skill gathers facts, writes the content and asks for approval. Talk to the user in their
language; the content is written in English, like the rest of the site.

Schema: [`project.ts`](../../../lib/sanity/configuration/schema-types/project.ts),
[`technology.tsx`](../../../lib/sanity/configuration/schema-types/technology.tsx),
[`project-group.ts`](../../../lib/sanity/configuration/schema-types/project-group.ts).

## Steps

Work in a fresh scratch directory (`$WORK` below), never in the repository.

### 1. Read the repository

Read only; never clone into the portfolio repo.

```bash
gh repo view <owner>/<name> --json name,description,homepageUrl,url,repositoryTopics,languages,isArchived
gh api repos/<owner>/<name>/readme --jq .content | base64 -d
gh api repos/<owner>/<name>/contents/package.json --jq .content | base64 -d   # or pyproject.toml, go.mod, …
gh api "repos/<owner>/<name>/git/trees/HEAD?recursive=1" --jq '.tree[].path'
```

Note the facts the content may use: what it is, who it is for, notable features, stack (from manifests,
not guesses), deployment, tests and CI. A claim without a source in the repository does not go in.

### 2. Read the Sanity context

```bash
npx sanity exec .claude/skills/sanity-project-draft/scripts/project-draft.ts -- context <repo>
```

It returns the repository, the existing `project` for it (matched on `links.github`), every technology
(`id`, `name`, `icon`, `published`, `usage`, `preferred`), every project group, the icon names
`ReactIcon` can render, and `writeAccess`. An existing project means this run updates its draft.

### 3. Write the draft

| Field | Rule |
|---|---|
| `title` | Product name from the README or repository, in title case |
| `description` | Markdown, 2–4 sentences: what it is, for whom, how it is built. Bold at most 3 key technologies |
| `highlights` | 3–6 short entries, each `**Lead** — detail`; concrete facts from the repository |
| `technologies` | 3–10 that define the project. Reuse an existing one whose name matches (case and spaces ignored); among duplicates take `preferred: true` |
| new technology | Only when none matches: `name`, `icon`, one-sentence `description`. `icon` must be in `icons`; if no icon fits, say so and offer `VscTools`, or adding the icon to `components/ui/icon-registry.ts` as a separate code change |
| `links` | `github` (always), `live` from the homepage, `npm` from a published `package.json` name |
| `group` | The best fit among the groups (Web, Mobile, OS, AI / ML); `null` when the project already belongs to one |
| `images` | At least one, each with `alt` describing what the image shows. Skip when updating a project that has images |

Images, in this order of preference:

1. Screenshot of the live URL:
   `npx playwright screenshot --viewport-size=1280,800 --wait-for-timeout=2000 <url> $WORK/home.png`
2. Images from the README, downloaded with `curl -L -o $WORK/<file> <url>`.
3. The GitHub social preview: `curl -L -o $WORK/og.png https://opengraph.githubassets.com/1/<owner>/<name>`.

The script takes local files only.

Look at every image before using it; drop broken, blank or cookie-banner screenshots.

### 4. Show the preview

Show the user, before anything is written:

- create or update; for an update, which fields change and every existing link the update removes
  (`links` is replaced as a whole),
- title, description and highlights as they will appear,
- technologies: existing by name, new ones with icon and description,
- links, group, images with their alt text,
- the writes: project draft, technology drafts, group draft.

Revise until the user approves. No approval, no write.

### 5. Write

Save the payload to `$WORK/payload.json`:

```json
{
  "project": {
    "title": "Greedy Szumrak",
    "description": "…",
    "highlights": ["**Lead** — detail"],
    "technologies": [
      { "kind": "existing", "id": "092d51f0-32f2-411c-b211-bc859e0fe3d6" },
      { "kind": "new", "key": "drizzle" }
    ],
    "links": { "github": "https://github.com/JanSzewczyk/greedy-szumrak", "live": "https://greedy-szumrak.vercel.app" }
  },
  "newTechnologies": [{ "key": "drizzle", "name": "Drizzle ORM", "icon": "VscTools", "description": "…" }],
  "images": [{ "path": "/abs/path/home.png", "alt": "…" }],
  "groupId": "f69afeba-7daa-4af7-9f1f-a681a526ca00"
}
```

Check it, then write it:

```bash
npx sanity exec .claude/skills/sanity-project-draft/scripts/project-draft.ts -- write $WORK/payload.json --dry-run
npx sanity exec .claude/skills/sanity-project-draft/scripts/project-draft.ts --with-user-token -- write $WORK/payload.json --out $WORK/written.ndjson
```

The dry run validates the payload against the dataset and prints the documents without uploading or
writing. The real write needs `writeAccess: true`; if it is false, ask the user to run
`npx sanity login` themselves, then retry. The script writes only drafts (`drafts.<id>`): new
technologies, the project, and the group with the project appended. An update keeps the project's
images and `featured` flag.

### 6. Validate

```bash
npx sanity documents validate --file $WORK/written.ndjson --level error -y
```

Validates the documents as written (real asset and document ids) against the Studio schema (needs `npx sanity login`). Report any marker;
fix the payload and write again rather than editing around it.

### 7. Report

Give the project id, `mode` (create/update), the Studio link
`/studio/intent/edit/id=<projectId>;type=project` on the running site, and the publish order the script
printed: new technologies first, then the project, then the group. A project published before its new
technologies fails, because its references to them are weak until those are published.

## Rules

- Never publish, delete or discard a document.
- Never write without the user's approval of the preview in this run.
- Never invent features, users or numbers; the repository is the only source.
- One project per run.
