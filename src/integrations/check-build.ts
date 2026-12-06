import { execSync } from "node:child_process"
import { existsSync } from "node:fs"
import type { AstroIntegration } from "astro"

export default function checkBuild(): AstroIntegration {
  return {
    name: "check-build",
    hooks: {
      // src/pages/[file].ts writes _redirects from src/content/redirects.json,
      // and one in public would silently replace it or be replaced.
      "astro:build:start": () => {
        if (existsSync("public/_redirects"))
          throw new Error(
            "Move public/_redirects into src/content/redirects.json."
          )
      },
      // Keep this integration last so every generated file is checked.
      "astro:build:done": () => {
        execSync(
          "node --test scripts/redirects.test.ts && node scripts/translations.ts dist && fulldev-check dist",
          { stdio: "inherit" }
        )
      },
    },
  }
}
