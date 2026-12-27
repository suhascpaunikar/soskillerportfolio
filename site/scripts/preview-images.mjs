/**
 * Makes the link preview pictures in public/og/ (1200 × 630), in the main site's look.
 *
 * It opens the built site in a browser and borrows its fonts, colours and case study art, so build first:
 *
 *   PAGES_BASE_PATH=/soskillerportfolio npx next build
 *   node scripts/preview-images.mjs
 *
 * Needs Node 22.18 or later and Playwright, which is not one of the site's own packages: `npm install --no-save playwright`.
 * Run it again after changing the words in components/portfolio/copy.ts or the numbers in lib/case-studies/.
 */
import { createReadStream, existsSync, mkdirSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { FACTS, HERO } from "../components/portfolio/copy.ts";
import { measurements } from "../lib/case-studies/ai-progressive-measurements.ts";
import { pickup } from "../lib/case-studies/pickup-in-store.ts";

const { chromium } = createRequire(import.meta.url)("playwright");
const SITE = fileURLToPath(new URL("..", import.meta.url));
const OUT = join(SITE, "out");
const BASE = process.env.PAGES_BASE_PATH ?? "/soskillerportfolio";
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2" };

if (!existsSync(join(OUT, "index.html"))) throw new Error("No build in out/. Build the site first (see the top of this file).");

const server = createServer((req, res) => {
  let file = join(OUT, decodeURIComponent(new URL(req.url, "http://localhost").pathname).replace(BASE, ""));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));

const CSS = `
  body { margin: 0; }
  .og { box-sizing: border-box; width: 1200px; height: 630px; display: flex; overflow: hidden; background: #fff; color: var(--color-capital-black); font-family: var(--font-sahi-sans); }
  .og-text, .og-text * { box-sizing: border-box; }
  .og-text p { margin: 0; }
  .og-text { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; padding: 56px; }
  .og-name { display: flex; align-items: center; gap: 14px; font-size: 28px; font-weight: 500; line-height: 1; letter-spacing: -0.01em; }
  .og-name svg { width: 36px; height: 36px; color: var(--color-capital-purple); }
  .og-title { font-family: var(--font-sahi-display); font-weight: 400; line-height: 1.04; letter-spacing: -0.025em; text-wrap: balance; }
  .og-soft { color: var(--color-grey-500); }
  .og-value { font-size: 40px; font-weight: 500; line-height: 1; letter-spacing: -0.02em; color: var(--color-capital-purple); }
  .og-text .og-label { margin-top: 10px;  font-size: 22px; line-height: 1.25; color: var(--color-grey-600); }
  .og-art { width: 460px; flex: none; display: flex; align-items: center; justify-content: center; }
  .og-art > div { flex: none; zoom: 1.12; }
`;

const name = (mark) => `<p class="og-name">${mark}Suhas Paunikar</p>`;

const home = ({ mark }) => `
  <div class="og"><div class="og-text">
    ${name(mark)}
    <p class="og-title" style="font-size:68px">${HERO.title} <span class="og-soft">${HERO.prev}</span></p>
    <div style="display:flex;gap:56px;border-top:1px solid var(--color-grey-200);padding-top:28px">
      ${FACTS.slice(0, 3).map((f) => `<div><p class="og-label" style="margin:0;color:var(--color-grey-500)">${f.k}</p><p style="margin-top:8px;font-size:26px;font-weight:500;line-height:1.2">${f.v}</p></div>`).join("")}
    </div>
  </div></div>`;

const caseStudy = (study, tint) => ({ mark, art }) => `
  <div class="og"><div class="og-text">
    ${name(mark)}
    <p class="og-title" style="font-size:66px">${study.title}</p>
    <div><p class="og-value">${study.stats[0].value}</p><p class="og-label">${study.stats[0].label}</p></div>
  </div><div class="og-art" style="background:var(${tint})">${art[study.slug]}</div></div>`;

const IMAGES = [
  ["home", home],
  [pickup.slug, caseStudy(pickup, "--color-capital-purple")],
  [measurements.slug, caseStudy(measurements, "--color-capital-black")],
];

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  // Only the page's HTML, styles and fonts: its scripts would paint the page back over the picture, and the embeds are not needed.
  await page.route("**/*", (route) => (["document", "stylesheet", "font"].includes(route.request().resourceType()) && route.request().url().startsWith("http://127.0.0.1") ? route.continue() : route.abort()));
  await page.goto(`http://127.0.0.1:${server.address().port}${BASE}/`, { waitUntil: "domcontentloaded" });

  const parts = await page.evaluate((slugs) => {
    const art = (slug) => document.querySelector(`article a[href*="/work/${slug}"]`)?.closest("article")?.firstElementChild?.innerHTML;
    return { mark: document.querySelector("header a svg")?.outerHTML, art: Object.fromEntries(slugs.map((slug) => [slug, art(slug)])) };
  }, [pickup.slug, measurements.slug]);
  if (!parts.mark || Object.values(parts.art).some((html) => !html)) throw new Error("The mark or the case study art was not found on the home page.");

  mkdirSync(join(SITE, "public/og"), { recursive: true });
  for (const [file, template] of IMAGES) {
    await page.evaluate(({ css, html }) => {
      document.body.innerHTML = `<style>${css}</style>${html}`;
    }, { css: CSS, html: template(parts) });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(SITE, `public/og/${file}.png`) });
    console.log(`public/og/${file}.png`);
  }
} finally {
  await browser.close();
  server.close();
}
