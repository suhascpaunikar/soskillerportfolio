import type { CaseId } from "@/components/home-v9/data";
import { measurements, pickup } from "@/lib/case-studies";

/**
 * Words for home page V10, the index. The hero, the four shipped projects and the six builds are
 * shared with V9 (components/home-v9/data.ts); only what this layout adds lives here.
 */

export const NAV = [
  { href: "#work", label: "Work" },
  { href: "#builds", label: "AI builds" },
  { href: "#contact", label: "Contact" },
  { href: "/resume", label: "Résumé" },
] as const;

/** The card at the foot of the side column. `on` gets the orange status dot. */
export const STATUS: { k: string; v: string; on?: boolean }[] = [
  { k: "Open to", v: "Full-time product design roles", on: true },
  { k: "Now", v: "Freelance product designer" },
  { k: "Before", v: "Lenskart, Ting" },
];

export const WORK = {
  label: "Shipped",
  intro: "From consumer checkout to in-store operations. Open a project to see what it changed.",
};

export const BUILDS_HEAD = {
  label: "AI builds",
  intro: "Side projects, concepts and tools I built to test an idea. What I made, and what I learned along the way.",
};

export const BAND = {
  title: "Let’s build the next one.",
  line: "Open to full-time product design roles.",
};

/**
 * The lede and headline numbers of each written case study, read from the study itself so the
 * index never disagrees with it. Projects without a study show what was owned instead.
 */
export const STUDIES: Partial<Record<CaseId, { lede: string; stats: { value: string; label: string }[] }>> = {
  pickup: { lede: pickup.lede, stats: pickup.stats },
  measure: { lede: measurements.lede, stats: measurements.stats },
};
