# Astro site

Sil Veltman's personal one-page site, a static, content-driven Astro site built on the Fulldev Astro template. `DESIGN.md` holds the design rules; follow it for any section, component or copy change.

## Commands

Run scripts with `vp run <script>`; Netlify runs them with pnpm.

- `dev` serves the site with the redirects and headers of `netlify.toml`; those of `src/content/redirects.json` apply from `build` on.
- `fix` fixes formatting and lint; run it before you commit. `check`, read-only: Vite+ checks the formatting and lint of all code (`vite.config.ts`), ESLint the `.astro` markup (`eslint.config.js`), then knip, the source image check, `tsc` `tsconfig.json` and `astro check` the types.
- `build` compiles to `dist`, then checks its redirects and runs `fulldev-check`: static HTML, links, SEO and sitemap checks. There are no tests: the site's logic is its build, which checks itself.
- `images` converts source photos in `src` to the standard below and updates their references. Run it after adding photos.
- `a11y` builds and scans every page with axe in headless Chromium.

## Phases

1. Working: work locally with `dev` and `check`. Nothing goes to GitHub or Netlify.
2. Pull request: run `build` locally, then open a PR. Netlify builds a Deploy Preview with `build`, and GitHub runs `check`.
3. Merge: Netlify runs `build` for production. Merging needs Sil's OK.

## Layout

- `src/content/pages/<path>.md` renders at `/<path>/`; `index.md` is the homepage and `<folder>/index.md` the folder's page.
- One language, Dutch (`nl`), at the root. A page's `translationKey` stays for a later translation.
- `src/content/globals/nl.json`: site name, labels, contact details, header and footer. `src/content/redirects.json`: the site's redirects.
- `src/schemas/page.ts` is the union of page types, chosen by frontmatter `type`; each type has a schema in `src/schemas/pages/<type>.ts` and a layout in `src/layouts/<type>.astro`, which maps content to component props. `base.astro` is the shared shell and loads the globals.
- The page types: `home` (the hero and the videos), `contact` (the ways to reach Sil and the Cal.com booking), `meeting` (the booking across the viewport) and `page` (a title and Markdown body). The template's `sections` would need site-specific sections for each of them, so this site keeps its own types.
- `src/components/ui`: unchanged [Fulldev UI](https://ui.full.dev) copies, as is the item `images` (`scripts/images.ts`). Site components live in `src/components/elements`; they receive content through props.

## Rules

- Anything the editor marks as an error or warning must also fail `check`. When it does not, add a check step instead of only fixing the instance.
- Content owns copy and semantic values; frontmatter never holds classes, HTML or component details.
- A new page type: add its schema to `src/schemas/pages/` and `src/schemas/page.ts`, create its layout, and use `type: <type>` in content. `src/pages/[...page].astro` stays generic. Map page types to their typed layouts in `src/layouts/content.astro`.
- Use an existing Fulldev UI component before writing one. Install with `vp run ui:add @fulldev/<name>`, then `vp run fix`. Import a component through its index. Do not edit installed copies: fix the library in `fulldotdev/ui`, release, and update the site with `scripts/update-site.mjs` from `fulldotdev/ui`.
- Design decisions, lint exceptions and edits to installed Fulldev UI items are recorded in `DESIGN.md`, not here. Lint exceptions go in `eslint.site.js`, which the site owns; `eslint.config.js` comes from the template.
- Add a language: add it to `i18n.locales` in `astro.config.ts`, add `src/content/globals/<locale>.json` with its `languageName` and `src/content/pages/<locale>/`, and in `netlify.toml` add a 404 rule. Translations use the same `translationKey` as their source.
- Every indexed page has a Markdown version at `/<path>.md` (`/index.md` for the homepage), its source file as is, listed in `llms.txt`. Use root-relative links to web pages, such as `/contact/`, so they work in HTML and Markdown.
- Never add a site-wide `noindex`, as an `X-Robots-Tag` header or a robots meta tag. Netlify already noindexes Deploy Previews and branch deploys, and a site-wide one also reaches production and takes it out of Google. Use `seo.noindex` for a single page; it also keeps the page out of the sitemap, `llms.txt` and the Markdown versions.
- Source photos are WebP, quality 90, at most 3840 pixels on the longest edge, in their original orientation and never upscaled; Astro makes the delivery sizes, and no component asks for a wider image. `scripts/images.ts` reads the real format, not the extension. PNG, SVG and GIF files are graphics and keep their format; run `vp run images <file>` for a photo saved as `.png`. `scripts/images.ts --check` fails on JPEG content in a `.jpg` or `.jpeg` file and on photos over 3840 pixels, and warns on other mismatches.
- Logos and icons are SVG where possible.
- Redirects go in `src/content/redirects.json`, as `[{ "from": "/old/", "to": "/new/" }]` with an optional `status` (301 or 302); the build writes them to Netlify's `_redirects`. It fails on a path with a space, two redirects from the same path, a redirect that starts at a page, which Netlify would serve instead, a full URL to the site itself instead of a path, or a redirect to a page of the site that does not exist. Keep no `public/_redirects`.
- Fonts: configure them in `astro.config.ts` with a `cssVariable` (`--font-sans`, `--font-heading` or `--font-mono`) and load each with `<Font>` in the head of `src/layouts/base.astro`. Fulldev UI loads no fonts itself.
- Page-specific structured data goes in the layout, through the `head` slot of `base.astro`.
