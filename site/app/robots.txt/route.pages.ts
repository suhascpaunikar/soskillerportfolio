import { absoluteUrl } from "@/lib/site";

// The static export needs this and the normal build refuses it, so this file is only part of the Pages build (see pageExtensions in next.config.ts).
export const dynamic = "force-static";

/**
 * Crawlers only read robots.txt at the root of a domain, so under /soskillerportfolio/ on github.io this file does nothing.
 * It starts to work, and points crawlers to the sitemap, once the site has a domain of its own.
 * Nothing is blocked: /v1 to /v11 and /versions carry a noindex tag, and crawlers have to open a page to see it.
 */
export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`, { headers: { "Content-Type": "text/plain" } });
}
