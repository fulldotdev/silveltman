// This site's lint exceptions, appended last to eslint.config.js. The site
// owns this file: give each exception its file and reason, and record it in
// DESIGN.md too. Options set here replace the template's for that file, so
// repeat what the rule allows there.
const restyle = (allow) => [
  "error",
  {
    allow: ["layout", "spacing", ...allow],
    message:
      '"{{className}}" is not allowed on <{{component}}>: Fulldev UI components get layout and spacing classes only. Use a variant or size, or fix the item in fulldotdev/ui.',
  },
]

export default [
  {
    // Cal.com stacks the booking up to a 768px frame, about 85vw + 50rem
    // high, and the space is held until the frame shows. The spinner takes
    // the muted text colour, which Spinner has no variant for.
    files: ["src/components/elements/cal-embed.astro"],
    rules: {
      "shadcn/no-arbitrary-values": [
        "error",
        { allow: ["data-[state=loading]:min-h-[calc(85vw+50rem)]"] },
      ],
      "shadcn/no-restyle": restyle(["text-muted-foreground"]),
    },
  },
  {
    // Videos sit in a flex row with a centred last row, so each takes a
    // share of the width less the gaps: two, three or four per row.
    files: ["src/layouts/home.astro"],
    rules: {
      "shadcn/no-arbitrary-values": [
        "error",
        {
          allow: [
            "w-[calc((100%-1.25rem)/2)]",
            "sm:w-[calc((100%-2.5rem)/3)]",
            "lg:w-[calc((100%-3.75rem)/4)]",
          ],
        },
      ],
    },
  },
  {
    // A text page is one reading measure wide plus the gutters, and its
    // body takes the site's prose styles from global.css.
    files: ["src/layouts/page.astro"],
    rules: {
      "shadcn/no-arbitrary-values": [
        "error",
        { allow: ["max-w-[calc(var(--fd-measure)+2*var(--gutter))]"] },
      ],
      "shadcn/no-restyle": restyle(["site-prose"]),
    },
  },
]
