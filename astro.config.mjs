import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Canonical production URL. Update if the live domain changes — drives sitemap,
// canonical links, and absolute OpenGraph URLs.
const SITE_URL = "https://www.watchposthousing.com";

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: "static",
  trailingSlash: "ignore",
  integrations: [
    sitemap({
      // Keep the form confirmation page out of search results / sitemap.
      filter: (page) => !page.endsWith("/thank-you") && !page.endsWith("/thank-you/"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
