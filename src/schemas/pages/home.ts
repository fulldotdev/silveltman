import { z } from "astro/zod"
import { type SchemaContext } from "astro:content"

import { baseSchema } from "@/schemas/pages/base"
import { imageSchema, linkSchema } from "@/schemas/shared"

// The one-pager: a centred hero with a portrait, then the videos.
export const homeSchema = (ctx: SchemaContext) =>
  baseSchema(ctx)
    .extend({
      hero: z.object({
        title: z.string(),
        description: z.string(),
        buttons: linkSchema.array(),
        image: imageSchema(ctx),
      }),
      videos: z.object({
        // An anchor, so the hero can link to /#<id>.
        id: z.string(),
        title: z.string(),
        description: z.string(),
        button: linkSchema,
        // YouTube Shorts and Instagram reels, newest first. The date is the
        // day it was first posted and the thumbnail the video's own frame;
        // both go to search engines as the video's structured data.
        items: z
          .object({
            title: z.string(),
            href: z.url(),
            date: z.coerce.date(),
            thumbnail: ctx.image(),
          })
          .array(),
      }),
    })
    .strict()

export type HomeSchema = z.infer<ReturnType<typeof homeSchema>>
