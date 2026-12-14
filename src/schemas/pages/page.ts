import { z } from "astro/zod"
import { type SchemaContext } from "astro:content"

import { baseSchema } from "@/schemas/pages/base"
import { linkSchema } from "@/schemas/shared"

export const pageLayoutSchema = (ctx: SchemaContext) =>
  baseSchema(ctx).extend({ button: linkSchema.optional() }).strict()

export type PageLayoutSchema = z.infer<ReturnType<typeof pageLayoutSchema>>
