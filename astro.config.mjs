// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://www.mirandagiaccon.it",
  trailingSlash: "never",
  output: "server",
  adapter: vercel(),
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith("/casi/scuola-sacra-famiglia"),
    }),
  ],
});
