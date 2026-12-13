import { projectDraftPayloadSchema } from "./project-draft.schema";
import {
  buildGroupDraft,
  buildProjectDraft,
  buildPublishOrder,
  buildReference,
  findPendingGroupIds,
  findProjectByGithub,
  findTechnologyByName,
  normalizeGithubUrl,
  parseRepository,
  summarizeTechnologies
} from "./project-draft.utils";

function sequentialKeys() {
  let next = 0;
  return () => {
    next += 1;
    return `k${next}`;
  };
}

const project = {
  description: "A **Next.js** app.",
  highlights: ["Typed end to end"],
  links: { github: "https://github.com/JanSzewczyk/demo", live: undefined },
  technologies: [{ id: "tech-1", kind: "existing" as const }],
  title: "Demo"
};

describe("parseRepository", () => {
  test.each([
    ["demo", "JanSzewczyk", "demo"],
    ["octo/demo", "octo", "demo"],
    ["https://github.com/octo/demo", "octo", "demo"],
    ["https://github.com/octo/demo.git", "octo", "demo"],
    ["github.com/octo/demo/tree/main/src", "octo", "demo"],
    ["git@github.com:octo/demo.git", "octo", "demo"]
  ])("parses %s", (input, owner, name) => {
    expect(parseRepository(input)).toEqual({ name, owner, url: `https://github.com/${owner}/${name}` });
  });

  test("rejects a non-GitHub value", () => {
    expect(() => parseRepository("https://gitlab.com/octo/demo")).toThrow("Not a GitHub repository");
  });
});

describe("normalizeGithubUrl", () => {
  test("ignores stray whitespace, case, www, trailing slash and .git", () => {
    expect(normalizeGithubUrl(" https://www.GitHub.com/JanSzewczyk/Demo.git/ ")).toBe(
      "https://github.com/janszewczyk/demo"
    );
  });
});

describe("findProjectByGithub", () => {
  const projects = [
    { _id: "p1", links: { github: " https://github.com/JanSzewczyk/demo" } },
    { _id: "drafts.p1", links: { github: "https://github.com/janszewczyk/demo/" } },
    { _id: "p2", links: { github: "https://github.com/JanSzewczyk/other" } },
    { _id: "p3", links: null }
  ];

  test("prefers the draft of the matching project", () => {
    expect(findProjectByGithub(projects, "https://github.com/JanSzewczyk/demo")?._id).toBe("drafts.p1");
  });

  test("returns null when nothing matches", () => {
    expect(findProjectByGithub(projects, "https://github.com/JanSzewczyk/missing")).toBeNull();
  });

  test("throws when two projects link to the same repository", () => {
    const duplicated = [...projects, { _id: "p4", links: { github: "https://github.com/JanSzewczyk/other" } }];
    expect(() => findProjectByGithub(duplicated, "https://github.com/JanSzewczyk/other")).toThrow("Several projects");
  });
});

describe("summarizeTechnologies", () => {
  test("merges draft and published versions and prefers the published, most used duplicate", () => {
    const result = summarizeTechnologies([
      { _id: "a", icon: "SiGithubactions", name: "GitHub Actions", usage: 0 },
      { _id: "b", icon: "SiGithubactions", name: "GitHub Actions ", usage: 3 },
      { _id: "drafts.c", icon: "SiGithubactions", name: "github actions", usage: 9 },
      { _id: "d", icon: "SiReact", name: "React", usage: 1 },
      { _id: "drafts.d", icon: "SiReact", name: "React (draft)", usage: 0 }
    ]);

    const byId = [...result].sort((a, b) => a.id.localeCompare(b.id));

    expect(byId.map(({ id, preferred, published }) => ({ id, preferred, published }))).toEqual([
      { id: "a", preferred: false, published: true },
      { id: "b", preferred: true, published: true },
      { id: "c", preferred: false, published: false },
      { id: "d", preferred: true, published: true }
    ]);
    expect(result.find((technology) => technology.id === "d")?.name).toBe("React (draft)");
  });
});

describe("findTechnologyByName", () => {
  const technologies = [
    { _id: "a", icon: "SiReact", name: "React", usage: 0 },
    { _id: "b", icon: "SiReact", name: "react ", usage: 3 }
  ];

  test("returns the preferred technology, ignoring case and extra spaces", () => {
    expect(findTechnologyByName(technologies, " REACT")?.id).toBe("b");
  });

  test("returns null for an unknown name", () => {
    expect(findTechnologyByName(technologies, "Vue")).toBeNull();
  });
});

describe("buildReference", () => {
  test("is strong for a published target", () => {
    expect(buildReference("drafts.t1", "technology", true, sequentialKeys())).toEqual({
      _key: "k1",
      _ref: "t1",
      _type: "reference"
    });
  });

  test("is weak and strengthened on publish for a draft-only target", () => {
    expect(buildReference("t1", "technology", false, sequentialKeys())).toEqual({
      _key: "k1",
      _ref: "t1",
      _strengthenOnPublish: { type: "technology" },
      _type: "reference",
      _weak: true
    });
  });
});

describe("buildProjectDraft", () => {
  const images = [
    { _key: "i1", _type: "image" as const, alt: "Home", asset: { _ref: "image-1", _type: "reference" as const } }
  ];
  const technologies = [buildReference("tech-1", "technology", true, sequentialKeys())];

  test("creates a new draft that is not featured", () => {
    const draft = buildProjectDraft({ base: null, id: "p1", images, project, technologies });

    expect(draft).toEqual({
      _id: "drafts.p1",
      _type: "project",
      description: project.description,
      featured: false,
      highlights: project.highlights,
      images,
      links: { github: "https://github.com/JanSzewczyk/demo" },
      technologies,
      title: "Demo"
    });
  });

  test("keeps the existing images and featured flag on update", () => {
    const base = {
      _createdAt: "2026-01-01",
      _id: "p1",
      _rev: "r1",
      _type: "project",
      featured: true,
      images: [{ _key: "old" }],
      title: "Old"
    };
    const draft = buildProjectDraft({ base, id: "p1", images, project, technologies });

    expect(draft._id).toBe("drafts.p1");
    expect(draft.featured).toBe(true);
    expect(draft.images).toEqual([{ _key: "old" }]);
    expect(draft.title).toBe("Demo");
    expect(draft).not.toHaveProperty("_rev");
    expect(draft).not.toHaveProperty("_createdAt");
  });
});

describe("buildGroupDraft", () => {
  const group = { _id: "g1", _rev: "r1", _type: "projectGroup", label: "Web", projects: [{ _key: "a", _ref: "p0" }] };

  test("appends a weak reference to a project that is not published yet", () => {
    expect(buildGroupDraft(group, "drafts.p1", false, sequentialKeys())).toEqual({
      _id: "drafts.g1",
      _type: "projectGroup",
      label: "Web",
      projects: [
        { _key: "a", _ref: "p0" },
        { _key: "k1", _ref: "p1", _strengthenOnPublish: { type: "project" }, _type: "reference", _weak: true }
      ]
    });
  });

  test("returns null when the group already lists the project", () => {
    expect(buildGroupDraft(group, "p0", true, sequentialKeys())).toBeNull();
  });
});

describe("findPendingGroupIds", () => {
  const listed = [{ _key: "a", _ref: "p1" }];

  test("returns a group draft that adds the project", () => {
    const groups = [
      { _id: "g1", _type: "projectGroup", projects: [] },
      { _id: "drafts.g1", _type: "projectGroup", projects: listed }
    ];

    expect(findPendingGroupIds(groups, "drafts.p1")).toEqual(["drafts.g1"]);
  });

  test("ignores a draft whose published group already lists the project", () => {
    const groups = [
      { _id: "g1", _type: "projectGroup", projects: listed },
      { _id: "drafts.g1", _type: "projectGroup", projects: listed }
    ];

    expect(findPendingGroupIds(groups, "p1")).toEqual([]);
  });
});

describe("buildPublishOrder", () => {
  test("lists draft-only technologies, the project and the group, without repeats", () => {
    const technologies = [
      buildReference("published", "technology", true, sequentialKeys()),
      buildReference("draft-only", "technology", false, sequentialKeys())
    ];

    expect(buildPublishOrder({ groupDraftIds: ["drafts.g1", "drafts.g1"], projectId: "p1", technologies })).toEqual([
      "drafts.draft-only",
      "drafts.p1",
      "drafts.g1"
    ]);
  });
});

describe("projectDraftPayloadSchema", () => {
  const payload = { groupId: null, images: [], newTechnologies: [], project };

  test("accepts a valid payload", () => {
    expect(projectDraftPayloadSchema.safeParse(payload).success).toBe(true);
  });

  test("rejects a reference to an undeclared new technology", () => {
    const result = projectDraftPayloadSchema.safeParse({
      ...payload,
      project: { ...project, technologies: [{ key: "missing", kind: "new" }] }
    });

    expect(result.success).toBe(false);
  });

  test("rejects a new technology that the project does not use", () => {
    const result = projectDraftPayloadSchema.safeParse({
      ...payload,
      newTechnologies: [{ icon: "VscTools", key: "unused", name: "Unused" }]
    });

    expect(result.success).toBe(false);
  });

  test("rejects a project without technologies", () => {
    expect(projectDraftPayloadSchema.safeParse({ ...payload, project: { ...project, technologies: [] } }).success).toBe(
      false
    );
  });
});
