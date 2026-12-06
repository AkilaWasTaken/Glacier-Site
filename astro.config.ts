import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import config from "./site.config";
import { frostedSteel } from "./src/lib/shiki-theme";

export default defineConfig({
  site: config.studio.url,
  trailingSlash: "never",
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, "");
        return path === "/docs" || !/^\/(docs\/)?[^/]+$/.test(path);
      },
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  build: { format: "file" },
  redirects: {
    "/discord": config.links.discord,
  },
  markdown: {
    shikiConfig: {
      theme: frostedSteel,
      wrap: false,
    },
  },
});
