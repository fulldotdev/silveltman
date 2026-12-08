import { z } from "astro/zod"
import { type SchemaContext } from "astro:content"

import { baseSchema } from "@/schemas/pages/base"

export const pageLayoutSchema = (ctx: SchemaContext) => baseSchema(ctx).strict()

export type PageLayoutSchema = z.infer<ReturnType<typeof pageLayoutSchema>>
