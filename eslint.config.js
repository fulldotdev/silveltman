import { plugin as shadcn } from "@shadcn/lint"
import astro from "eslint-plugin-astro"
import { defineConfig, globalIgnores } from "eslint/config"

import site from "./eslint.site.js"

// ESLint lints the markup of .astro files, which Oxlint cannot read: the
// Astro and accessibility rules of eslint-plugin-astro and the design rules
// of DESIGN.md. Vite+ lints all code, see vite.config.ts. fulldotdev/ui
// uses the same configs, so installed Fulldev UI copies pass them unchanged.
// The template owns this file; the site's own exceptions are in
// eslint.site.js, appended last.

const designIgnores = ["src/components/ui/**", "src/components/blocks/**"]
// Fulldev UI components and blocks get layout and spacing classes only, plus
// the extra classes eslint.site.js allows in a file. The message replaces the
// rule's advice to add a variant in the installed copy.
function noRestyle(extra = []) {
  return [
    "error",
    {
      allow: ["layout", "spacing", ...extra],
      message:
        '"{{className}}" is not allowed on <{{component}}>: Fulldev UI components get layout and spacing classes only. Use a variant or size, or fix the item in fulldotdev/ui.',
    },
  ]
}

// Oxlint cannot read .astro markup, so ESLint keeps any out of it.
const noAny = {
  selector: "TSAnyKeyword",
  message: "Use a real type instead of any.",
}

export default defineConfig([
  globalIgnores(["dist", ".astro", ".netlify", ".dev"]),
  { linterOptions: { reportUnusedDisableDirectives: "error" } },
  ...astro.configs.recommended,
  ...astro.configs["jsx-a11y-recommended"],
  {
    // Oxlint cannot read .astro markup, so ESLint keeps any and TypeScript
    // suppression comments out of it; see noAny.
    files: ["**/*.astro"],
    rules: {
      "no-restricted-syntax": ["error", noAny],
      "no-warning-comments": [
        "error",
        { terms: ["@ts-ignore", "@ts-expect-error", "@ts-nocheck"] },
      ],
    },
  },
  {
    // Design rules from @shadcn/lint for site code: theme colours and scale
    // values only, styles as classes, and Fulldev UI components get only
    // layout and spacing classes. The Fulldev UI copies stay unchanged.
    files: ["src/**/*.astro"],
    ignores: designIgnores,
    plugins: { shadcn },
    settings: {
      shadcn: {
        // Blocks are Fulldev UI items too, imported by path.
        componentImports: ["^@/components/blocks/"],
        note: "See DESIGN.md for the tokens and the approved exceptions.",
      },
    },
    rules: {
      "shadcn/no-raw-colors": "error",
      "shadcn/require-static-classes": "error",
      "shadcn/no-inline-styles": "error",
      "shadcn/no-restyle": noRestyle(),
      "shadcn/no-arbitrary-values": "error",
      // shadcn/no-inline-styles reads style objects and <style> elements,
      // but not a plain string style attribute.
      // A later no-restricted-syntax replaces the earlier one, so it repeats
      // noAny.
      "no-restricted-syntax": [
        "error",
        noAny,
        {
          selector: 'JSXAttribute[name.name="style"][value.type="Literal"]',
          message:
            "Style through classes; a style attribute only passes CSS custom properties, as an object. See DESIGN.md.",
        },
      ],
    },
  },
  ...site({ noRestyle }),
])
