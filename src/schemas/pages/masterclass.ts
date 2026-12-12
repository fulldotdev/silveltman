import { z } from "astro/zod"
import { type SchemaContext } from "astro:content"

import { baseSchema } from "@/schemas/pages/base"
import { imageSchema } from "@/schemas/shared"

const section = z.object({ title: z.string(), description: z.string() })

export const masterclassSchema = (ctx: SchemaContext) =>
  baseSchema(ctx)
    .extend({
      label: z.string(),
      lead: z.string(),
      format: z.string(),
      apply: z.object({
        label: z.string(),
        emailLabel: z.string(),
        message: z.string(),
      }),
      story: z.object({
        title: z.string(),
        image: imageSchema(ctx),
        paragraphs: z.string().array(),
      }),
      workday: section.extend({
        levels: z.string().array(),
        insight: z.string(),
        demo: z.string(),
        context: z.string(),
        enlarge: z.string(),
        close: z.string(),
        steps: section
          .extend({
            tool: z.string(),
            image: imageSchema(ctx),
            prompt: z.string(),
            drafts: z
              .object({
                label: z.string(),
                text: z.string(),
                check: z.string(),
              })
              .array(),
          })
          .array(),
      }),
      session: z.object({
        title: z.string(),
        items: section.extend({ icon: z.string() }).array(),
      }),
      why: section,
      closing: section,
    })
    .strict()

export type MasterclassSchema = z.infer<ReturnType<typeof masterclassSchema>>
