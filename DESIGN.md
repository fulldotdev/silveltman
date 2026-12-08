# silveltman.nl design

How silveltman.nl looks and reads. Follow it for every section, component or copy change. The brand is Fulldev's: this site follows the shared system in [fulldotdev/fulldev `packages/web/DESIGN.md`](https://github.com/fulldotdev/fulldev/blob/main/packages/web/DESIGN.md) and differs only where this file says so.

## Reader and copy

- The site is Sil's own, not a company site: who he is, his videos, and how to reach him. Work, clients and services belong on full.dev.
- One page with the videos. The action is "Contact opnemen" to `/contact/`: mail, phone and WhatsApp as buttons, and Sil's Cal.com booking (cal.com/silveltman/meeting) inline. The privacy statement, `/meeting/` and the 404 are the only other pages.
- Dutch only, in Sil's words (`~/.agents/global/references/sil-writing-style.md`). Titles end without a full stop. No em dashes.
- No projects, client logos, reviews, figures or posts (owner decision, 12 October 2026: too much like a company site).

## Brand

- Calm, as full.dev since 22 November 2026: stone page `#fbfaf8` with every other part on a white band, blue `#1442e9` as the one accent, also in the dark end, the panel `#0c0b09` that ends every page with the blue glowing up from below. Geist with its single-storey a, straight l, alternate G and round dots, titles at 600 with `tracking-tight`, squircle radii, and buttons as quiet glass at shadcn's nova sizes (36, 32 and 28px) that only darken on hover.
- `src/styles/fulldev-tokens.css` is a copy of full.dev's `packages/web/src/styles/tokens.css`, taken at fulldotdev/fulldev `2d5b29dc9`, and `src/assets/fonts/geist-latin-variable.woff2` of its Geist file: Fontsource's Geist lacks those letters. Change them by copying a newer version, not here. `src/styles/global.css` maps the tokens and holds the part of full.dev's `globals.css` this site uses; keep those rules in line with full.dev's.
- Where it differs from full.dev: the logo is Sil's studio portrait, round as an avatar, not the Fulldev mark. The header has no navigation, only the logo and "Contact opnemen", also on `/contact/` itself (owner decision, 12 October 2026). The dark end is only the footer, centred, without block art (owner decision, 12 October 2026): a title, one line and "Contact opnemen", then the social buttons and the copyright with the privacy link. `/contact/` has no call to action in its footer, only the social buttons and the legal line.

## The page

- Hero: centred title, lead and two actions (contact, the videos), with the studio portrait below it at 20rem wide, 4:5.
- Videos: every Short and every reel that is only on Instagram, newest first, as 9:16 frames with a play button in the centre and the title below; four per row from `lg`, three from `sm`, two on phones, with a centred last row. A Short is the registry `Video` with its frame as poster, so a click swaps the frame for YouTube's player; a reel opens on Instagram.
- Footer: the dark end, centred, as above.
- `/contact/`: a centred head, the contact buttons, then the Cal.com booking inline (`cal-embed.astro`, as on full.dev's contact page), at most 896px wide, without a box or a heading of its own: Cal.com shows the meeting itself. It loads the way Cal.com does: Cal.com's own skeleton at once in the space the booking takes, then the calendar with the times sliding in (owner decision, 12 October 2026). A spinner shows only until that skeleton is there. From 809px wide the footer stays put; narrower, the booking grows below the fold. The frame never shows a scrollbar, also not while Cal.com moves. A direct link to the calendar shows when Cal.com fails or is blocked. Cal.com's own frame is what Lighthouse and Fulldev Scan count as slow script work on this page. Cal.com has no lazy or prerender option for an inline booking, and loading it on a click would hide the free times, so it loads at once (7 December 2026). Below it, on a white band, "Goed om te weten": three short points, centred, each with an optional link.
- `/meeting/`: Cal.com's own booking page in a frame across the viewport, without header and footer, as full.dev/meeting/.
- Photos are real: the studio portrait from full.dev's team row and the videos' own frames, saved in `src/assets/videos`. No stock.

## Lint

`vp run check` runs the template's `@shadcn/lint` rules on the `.astro` files of site code, outside `src/components/ui`: theme colours and scale values only, classes instead of style attributes, static class strings, and only layout and spacing classes on Fulldev UI components. Each exception is also in `eslint.site.js`, with its file and reason:

- `cal-embed.astro`: `min-h-[calc(85vw+50rem)]` while the booking loads, the height Cal.com stacks it to up to a 768px frame; and `text-muted-foreground` on `Spinner`, which has no colour variant.
- `home.astro`: the video widths, a share of the row less the gaps (two, three or four per row), so the last row can be centred.
- `page.astro`: one reading measure plus the gutters as the text page's width, and `site-prose` on `Typography` for the body.

## Library gaps

- The registry `Video` plays only YouTube, so `video-tile.astro` links a reel's frame to Instagram itself. Its border gives way to the panel's radius in `global.css`.
- Simple Icons and Lucide have no LinkedIn logo, so `site-footer.astro` draws it inline.
- The registry header and footer blocks have navigation and page columns this site does not need, so `site-header.astro` and `site-footer.astro` are the site's own.
- The registry `header` item installs `sheet` and `dialog` for its mobile menu. This header has no menu, so remove both, and `@data-slot/dialog`, after `update-site.mjs` adds them back.
