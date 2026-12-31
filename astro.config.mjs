import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import markdown from "./scripts/markdown.mjs";

export default defineConfig({
  output: "server",
  // The Content Security Policy blocks inline styles.
  build: { inlineStylesheets: "never" },
  // It blocks data: fonts too, so Vite must not inline the small ones.
  vite: { build: { assetsInlineLimit: 0 } },
  adapter: cloudflare({
    prerenderEnvironment: "node",
    imageService: "compile",
  }),
  integrations: [markdown()],
  session: false,
  security: {
    checkOrigin: true,
  },
  site: "https://whoisjk.me",
});
