import js from "@eslint/js"
import { plugin as shadcn } from "@shadcn/lint"
import astro from "eslint-plugin-astro"
import { defineConfig, globalIgnores } from "eslint/config"
import globals from "globals"
import tseslint from "typescript-eslint"

import site from "./eslint.site.js"

// shadcn's ESLint base from its Astro template, without the React plugins,
// plus eslint-plugin-astro for .astro files, and the design rules of
// DESIGN.md. fulldotdev/ui uses the same base and import rules, so installed
// Fulldev UI copies pass them unchanged. The template owns this file; the
// site's own exceptions are in eslint.site.js, appended last.

const designIgnores = ["src/components/ui/**", "src/components/blocks/**"]
// Fulldev UI components and blocks get layout and spacing classes only. The
// message replaces the rule's advice to add a variant in the installed copy.
const noRestyle = (extra = []) => [
  "error",
  {
    allow: ["layout", "spacing", ...extra],
    message:
      '"{{className}}" is not allowed on <{{component}}>: Fulldev UI components get layout and spacing classes only. Use a variant or size, or fix the item in fulldotdev/ui.',
  },
]

// A site installs whole components, so tools such as knip can only tell
// which ones it uses when components import each other through index.ts.
const importPatterns = [
  {
    regex: "^@/components/ui/[^/]+/",
    message:
      "Import another component through its index, and a file of the same component with ./",
  },
  {
    regex: "(^|/)\\.\\./",
    message:
      "Import through @/ instead of ../, and another component through its index",
  },
]

export default defineConfig([
  globalIgnores(["dist", ".astro", ".netlify", ".dev"]),
  { linterOptions: { reportUnusedDisableDirectives: "error" } },
  {
    files: ["**/*.{js,mjs,ts}"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  ...astro.configs.recommended,
  ...astro.configs["jsx-a11y-recommended"],
  {
    // Unhandled promises, in .ts files and .astro frontmatter. A <script>
    // in a .astro file is linted as a virtual file without type
    // information, so these rules skip it.
    files: ["**/*.{ts,astro}"],
    ignores: ["**/*.astro/*.ts"],
    plugins: { "@typescript-eslint": tseslint.plugin },
    languageOptions: { parserOptions: { projectService: true } },
    rules: {
      "@typescript-eslint/no-floating-promises": [
        "error",
        {
          // node:test runs top-level tests itself.
          allowForKnownSafeCalls: [
            { from: "package", package: "node:test", name: ["test"] },
          ],
        },
      ],
      "@typescript-eslint/no-misused-promises": "error",
    },
  },
  {
    // astro-eslint-parser has no projectService; it builds a program from
    // the nearest tsconfig.json instead.
    files: ["**/*.astro"],
    languageOptions: {
      parserOptions: { projectService: false, project: true },
    },
  },
  {
    files: ["**/*.{js,mjs,ts,astro}"],
    rules: { "no-restricted-imports": ["error", { patterns: importPatterns }] },
  },
  {
    files: ["src/components/**/*.{astro,ts}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            ...importPatterns,
            {
              group: [
                "astro:content",
                "@/content.config",
                "@/lib/content",
                "@/schemas/*",
              ],
              message:
                "Layouts load content and translations. Components receive plain props.",
            },
          ],
        },
      ],
    },
  },
  {
    // Design rules from @shadcn/lint for site code: theme colours and scale
    // values only, styles as classes, and Fulldev UI components get only
    // layout and spacing classes. The Fulldev UI copies stay unchanged, so
    // only the import rules above check them.
    files: ["src/**/*.{astro,ts}"],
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
    },
  },
  {
    // shadcn/no-inline-styles reads style objects and <style> elements, but
    // not a plain string style attribute in .astro files.
    files: ["src/**/*.astro"],
    ignores: designIgnores,
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: 'JSXAttribute[name.name="style"][value.type="Literal"]',
          message:
            "Style through classes; a style attribute only passes CSS custom properties, as an object. See DESIGN.md.",
        },
      ],
    },
  },
  ...site,
])
