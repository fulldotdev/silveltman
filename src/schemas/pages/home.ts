import { z } from "astro/zod"
import { type SchemaContext } from "astro:content"

import { baseSchema } from "@/schemas/pages/base"
import { imageSchema, linkSchema } from "@/schemas/shared"

// The one-pager: a centred hero with a portrait, then the videos.
export const homeSchema = (ctx: SchemaContext) => {
  const video = z.object({
    title: z.string(),
    href: z.url(),
    date: z.coerce.date(),
    thumbnail: ctx.image(),
  })

  const recording = {
    action: z.string(),
    details: z.string(),
    duration: z.string().regex(/^\d+:[0-5]\d$/),
  }

  return baseSchema(ctx)
    .extend({
      hero: z.object({
        title: z.string(),
        description: z.string(),
        buttons: linkSchema.array(),
        image: imageSchema(ctx),
        stage: ctx.image(),
        conversation: ctx.image(),
      }),
      videos: z.object({
        // An anchor, so the hero can link to /#<id>.
        id: z.string(),
        title: z.string(),
        talk: video.extend(recording),
        podcast: z.object({
          title: z.string(),
          ...recording,
          format: z.string(),
          show: z.string(),
          host: z.string(),
          pause: z.string(),
          seek: z.string(),
          src: z.string().startsWith("/"),
          captions: z.string().startsWith("/").endsWith(".vtt"),
          thumbnail: ctx.image(),
        }),
        shortsTitle: z.string(),
        more: z.string(),
        less: z.string(),
        button: linkSchema,
        // YouTube Shorts and Instagram reels, newest first. The date is the
        // day it was first posted and the thumbnail the video's own frame;
        // both go to search engines as the video's structured data.
        items: video.extend({ caption: z.string().optional() }).array(),
      }),
    })
    .strict()
}

export type HomeSchema = z.infer<ReturnType<typeof homeSchema>>
