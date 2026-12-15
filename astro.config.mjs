// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { site } from "./src/site.ts";

// https://astro.build/config
export default defineConfig({
    // Canonical URLs, sitemap entries, and Open Graph URLs all build on this.
    site,
    integrations: [
        sitemap({
            filter: (page) =>
                !page.endsWith("/404/") && !page.endsWith("/robots.txt"),
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});
