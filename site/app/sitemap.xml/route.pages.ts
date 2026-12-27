import { PUBLIC_PAGES } from "@/lib/pages";
import { absoluteUrl } from "@/lib/site";

// The static export needs this and the normal build refuses it, so this file is only part of the Pages build (see pageExtensions in next.config.ts).
export const dynamic = "force-static";

/** /sitemap.xml: the finished public pages, from lib/pages.ts. */
export function GET() {
  const urls = PUBLIC_PAGES.map((page) => `  <url><loc>${absoluteUrl(page.path)}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`, { headers: { "Content-Type": "application/xml" } });
}
