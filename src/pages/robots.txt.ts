import type { APIRoute } from "astro";
import { siteUrl } from "../site";

export const GET: APIRoute = () =>
    new Response(
        `User-agent: *
Allow: /

# Keep the certificate PDFs out of the index; they are linked from the about page.
Disallow: /credentials/

Sitemap: ${siteUrl}/sitemap-index.xml
`,
        {
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
            },
        },
    );
