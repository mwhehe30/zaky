// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { site } from "./src/site.ts";

// https://astro.build/config
export default defineConfig({
    // Canonical URLs, sitemap entries, and Open Graph URLs all build on this.
    site,
    vite: {
        plugins: [tailwindcss()],
    },
});
