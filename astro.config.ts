import { defineConfig, fontProviders } from "astro/config"
import netlifyDev from "@netlify/vite-plugin"
import tailwindcss from "@tailwindcss/vite"
import favicons from "astro-favicons"

import checkBuild from "./src/integrations/check-build"

export default defineConfig({
  // The production URL. Canonical links, the sitemap, robots.txt and the
  // analytics domain check all derive from it.
  site: "https://silveltman.nl",
  trailingSlash: "always",
  // The stylesheet in each page, so it does not hold up the first paint.
  build: { format: "directory", inlineStylesheets: "always" },
  devToolbar: { enabled: false },
  // Each locale has its own pages folder and globals file. The default
  // locale lives at the root; others under /<locale>/. Pages are independent
  // per language: translate folder names freely, there is no pairing.
  i18n: {
    defaultLocale: "nl",
    locales: ["nl"],
    routing: { prefixDefaultLocale: false },
  },
  image: {
    responsiveStyles: true,
    // Widths for images with a layout. Source photos are at most 3840 pixels,
    // so the list ends there; the browser picks one through srcset and sizes.
    breakpoints: [640, 828, 1080, 1280, 1920, 2560, 3840],
  },
  fonts: [
    {
      // full.dev's Geist 1.7.2, cut to Latin and the weights 400 to 600,
      // with its single-storey a, straight l, alternate G and round dots,
      // which Fontsource's Geist lacks (DESIGN.md, "Brand").
      provider: fontProviders.local(),
      name: "Geist",
      cssVariable: "--font-sans",
      featureSettings: '"ss02" 1, "ss03" 1, "ss06" 1, "ss08" 1',
      // Fallbacks sized to Geist, so lines barely move when Geist swaps in:
      // Astro's for macOS, Windows, Android and iOS (its list for system-ui),
      // then global.css's for Linux. Not font-display optional: that kept the
      // system font on a first visit, as the inlined stylesheet paints first.
      fallbacks: [
        "Geist fallback: Liberation Sans",
        "Geist fallback: Arimo",
        "Geist fallback: DejaVu Sans",
        "system-ui",
      ],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/geist-latin-variable.woff2"],
            weight: "400 600",
            style: "normal",
          },
        ],
      },
    },
  ],
  integrations: [
    // Generates the favicons, app icons and web manifest from
    // public/favicon.svg and adds their tags to every page.
    favicons({
      name: "Sil Veltman",
      short_name: "Sil Veltman",
      // The brand's stone page, also behind the app icons. The site has no
      // dark mode, so there is no dark theme colour.
      themes: ["#f8f7f4"],
      background: "#f8f7f4",
      // A website, not an app: open in the browser and keep only the
      // icons current browsers use.
      manifest: { display: "browser", display_override: [], start_url: "/" },
      // Keep the head in the order base.astro writes it.
      withCapo: false,
      icons: {
        favicons: true,
        android: ["android-chrome-192x192.png", "android-chrome-512x512.png"],
        appleIcon: ["apple-touch-icon.png"],
        appleStartup: false,
        windows: false,
        yandex: false,
      },
    }),

    checkBuild(),
  ],
  vite: {
    // Scripts as files, never inline, for the Content-Security-Policy in
    // netlify.toml.
    build: { assetsInlineLimit: 0 },
    plugins: [tailwindcss(), netlifyDev({ edgeFunctions: { enabled: false } })],
  },
})
