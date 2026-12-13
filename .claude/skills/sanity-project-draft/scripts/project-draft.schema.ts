import { z } from "zod";

/** A technology the project uses: an existing `technology` document, or one proposed in `newTechnologies`. */
const technologyChoiceSchema = z.discriminatedUnion("kind", [
  z.object({ id: z.string().min(1), kind: z.literal("existing") }),
  z.object({ key: z.string().min(1), kind: z.literal("new") })
]);

const newTechnologySchema = z.object({
  description: z.string().min(1).optional(),
  icon: z.string().min(1),
  key: z.string().min(1),
  name: z.string().min(1)
});

const projectImageSchema = z.object({
  alt: z.string().min(1),
  path: z.string().min(1)
});

export const projectDraftPayloadSchema = z
  .object({
    groupId: z.string().min(1).nullable(),
    images: z.array(projectImageSchema),
    newTechnologies: z.array(newTechnologySchema),
    project: z.object({
      description: z.string().min(1),
      highlights: z.array(z.string().min(1)),
      links: z.object({
        github: z.url(),
        live: z.url().optional(),
        npm: z.url().optional()
      }),
      technologies: z.array(technologyChoiceSchema).min(1),
      title: z.string().min(1)
    })
  })
  .superRefine((payload, context) => {
    const newKeys = new Set(payload.newTechnologies.map((technology) => technology.key));

    if (newKeys.size !== payload.newTechnologies.length) {
      context.addIssue({ code: "custom", message: "newTechnologies keys must be unique", path: ["newTechnologies"] });
    }

    const usedKeys = new Set(
      payload.project.technologies.flatMap((choice) => (choice.kind === "new" ? [choice.key] : []))
    );

    payload.newTechnologies.forEach((technology, index) => {
      if (!usedKeys.has(technology.key)) {
        context.addIssue({
          code: "custom",
          message: `New technology "${technology.key}" is not listed in project.technologies`,
          path: ["newTechnologies", index]
        });
      }
    });

    payload.project.technologies.forEach((choice, index) => {
      if (choice.kind === "new" && !newKeys.has(choice.key)) {
        context.addIssue({
          code: "custom",
          message: `No new technology with key "${choice.key}"`,
          path: ["project", "technologies", index]
        });
      }
    });
  });

export type ProjectDraftPayload = z.infer<typeof projectDraftPayloadSchema>;
