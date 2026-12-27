import { measurements, pickup } from "@/lib/case-studies";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export interface PublicPage {
  path: string;
  title: string;
  description: string;
}

/**
 * The finished public pages. sitemap.xml and llms.txt are both made from this list.
 * When one of the placeholder pages is built, remove the slashes in front of its line.
 */
export const PUBLIC_PAGES: PublicPage[] = [
  { path: "/", title: SITE_NAME, description: SITE_DESCRIPTION },
  { path: `/work/${pickup.slug}`, ...pickup.meta },
  { path: `/work/${measurements.slug}`, ...measurements.meta },
  { path: "/lab/silicon-garden", title: "Silicon Garden", description: "An interactive 3D particle tree rooted in a silicon wafer. Built with AI." },
  // { path: "/about", title: "About", description: "Who Suhas is, and the path into product design." },
  // { path: "/resume", title: "Résumé", description: "Roles, dates and results." },
  // { path: "/lab", title: "Lab", description: "Concepts, and things built with AI." },
  // { path: "/now", title: "Now", description: "What Suhas is working on at the moment." },
];
