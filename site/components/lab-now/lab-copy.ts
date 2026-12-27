/**
 * The words on the Lab page (/lab). The four concepts' titles, lines and dates come from lib/portfolio.ts;
 * the two builds have their own lines here, because the ones there describe where they sit on the main page.
 */

import { CONCEPTS as ALL } from "@/lib/portfolio";

export const LAB = {
  title: "Things I make on the side.",
  line: "Two things built with AI, four design concepts.",
  builtNote: "Live, try them",
  conceptsNote: "Self-initiated",
  conceptsLine: "Not commissioned by these companies. The pictures are sketches drawn for this page. ≈\u00a0marks an approximate date.",
};

export const FIDLE = {
  id: "fidle",
  title: "fidle.app",
  line: "A shader editor for images, video & 3D. Stack effects, animate, export or embed.",
  /** Approximate in lib/career.ts, so it stays approximate here. */
  when: "≈ 2026",
  href: "https://fidle.app",
};

export const GARDEN = {
  id: "garden",
  title: "Silicon Garden",
  line: "Water a silicon wafer four times. Grow a tree of light you can turn in 3D.",
  when: "Nov 2026",
  href: "/lab/silicon-garden",
};

export const CONCEPTS = ALL.filter((c) => c.kind === "Concept");

/** The list at the top of the page. Each entry jumps to its card. */
export const INDEX = [
  { ...FIDLE, kind: "Built with AI" },
  { ...GARDEN, kind: "Built with AI" },
  ...CONCEPTS,
].map(({ id, title, kind, when }) => ({ id, title, kind, when }));
