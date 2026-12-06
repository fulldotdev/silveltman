import { type SchemaContext } from "astro:content"
import { z } from "astro/zod"

import { seoSchema } from "@/schemas/shared"

// Fields every page type shares. Page types extend this schema.
export const baseSchema = (ctx: SchemaContext) =>
  z.object({
    title: z.string(),
    description: z.string(),
    seo: seoSchema(ctx).optional(),
    // Pages with the same key are translations of each other. The language
    // switch and hreflang links follow it.
    translationKey: z.string().optional(),
    // The current site builder still emits this field.
    translatedFrom: z.string().optional(),
  })

export type BaseSchema = z.infer<ReturnType<typeof baseSchema>>
