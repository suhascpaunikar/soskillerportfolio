import type { Metadata } from "next";

/**
 * The site's public address, with no slash at the end. This is the only place it is written:
 * canonicals, link previews, the sitemap, robots.txt and llms.txt all read it.
 * For a custom domain, change this one line, for example to "https://example.com".
 */
export const SITE_URL = "https://suhascpaunikar.github.io/soskillerportfolio";

export const SITE_NAME = "Suhas Paunikar";
export const SITE_TITLE = "Suhas Paunikar · Product designer & AI builder";
export const SITE_DESCRIPTION =
  "Product designer with 4 years of experience, most recently at Lenskart. Simple things for shoppers and store teams, and my own tools, built with AI.";

/** The full address of a page ("/work/pickup-in-store") or a file ("/og/home.png"). Pages end in a slash, as GitHub Pages serves them. */
export function absoluteUrl(path: string) {
  const isFile = /\.[a-z0-9]+$/i.test(path);
  return `${SITE_URL}${isFile || path.endsWith("/") ? path : `${path}/`}`;
}

export interface Preview {
  /** A 1200 × 630 picture in public/. Made by scripts/preview-images.mjs. */
  src: string;
  alt: string;
}

export const HOME_PREVIEW: Preview = {
  src: "/og/home.png",
  alt: "Suhas Paunikar, product designer building simple things for shoppers and store teams. Previously Lenskart, Ting.",
};

const previewImage = ({ src, alt }: Preview) => ({ url: absoluteUrl(src), width: 1200, height: 630, type: "image/png", alt });

/** What every page starts from: the root layout uses it, so a page with no metadata of its own still shares well. */
export const SITE_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  // No title, address or canonical here: pages inherit this, and those must be each page's own.
  openGraph: { type: "website", siteName: SITE_NAME, images: [previewImage(HOME_PREVIEW)] },
  twitter: { card: "summary_large_image" },
};

/**
 * Title, description, canonical and link preview for one finished page.
 * `preview` defaults to the home page's picture.
 */
export function pageMetadata({ path, title, description, preview = HOME_PREVIEW, type = "website" }: { path: string; title: string; description: string; preview?: Preview; type?: "website" | "article" }): Metadata {
  const images = [previewImage(preview)];
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: { type, siteName: SITE_NAME, url: absoluteUrl(path), title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** For pages that stay public but should not show up in search, such as the earlier versions of the home page. */
export const NOINDEX: Metadata["robots"] = { index: false, follow: true };
