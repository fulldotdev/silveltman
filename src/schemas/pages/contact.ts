import { type SchemaContext } from "astro:content"
import { z } from "astro/zod"

import { baseSchema } from "@/schemas/pages/base"
import { linkSchema } from "@/schemas/shared"

// The contact page: the ways to reach Sil as buttons, then his Cal.com
// booking page inline, then a few things worth knowing, each with an
// optional link.
export const contactSchema = (ctx: SchemaContext) =>
  baseSchema(ctx)
    .extend({
      lead: z.string(),
      options: linkSchema.extend({ icon: z.string() }).array(),
      booking: z.object({
        url: z.url(),
        // The direct link that shows when the calendar cannot load.
        linkLabel: z.string(),
        // What a screen reader hears while the calendar loads.
        loadingLabel: z.string(),
      }),
      details: z.object({
        title: z.string(),
        items: z
          .object({
            title: z.string(),
            description: z.string(),
            link: linkSchema.optional(),
          })
          .array(),
      }),
    })
    .strict()

export type ContactSchema = z.infer<ReturnType<typeof contactSchema>>
