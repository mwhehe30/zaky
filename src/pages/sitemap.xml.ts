import type { APIRoute } from "astro";
import { siteUrl } from "../site";

// Flat sitemap at the conventional /sitemap.xml. @astrojs/sitemap emits a
// sitemap index plus a child file, which Search Console sometimes reports as
// unfetchable because it caches the child's earlier failure. This endpoint
// lists every page in one file so it can be submitted on its own.
const paths = ["/", "/about/", "/illustration/", "/website/"];

export const GET: APIRoute = () => {
    const urls = paths
        .map((path) => `    <url><loc>${new URL(path, siteUrl).href}</loc></url>`)
        .join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

    return new Response(xml, {
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
        },
    });
};
