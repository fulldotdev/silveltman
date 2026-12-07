import type { APIRoute } from "astro"

import { redirectsSchema } from "@/schemas/redirect"
import redirects from "@/content/redirects.json"

// Netlify's _redirects, from src/content/redirects.json, which fails the build
// when it breaks redirectsSchema. Astro ignores page files whose name starts
// with _, so the route is [file].
export const getStaticPaths = () => [{ params: { file: "_redirects" } }]

export const GET: APIRoute = () =>
  new Response(
    redirectsSchema
      .parse(redirects)
      .map(({ from, to, status }) => `${from} ${to} ${status}\n`)
      .join("")
  )
