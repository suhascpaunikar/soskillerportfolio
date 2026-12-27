/**
 * Every word on the Now page (/now). Edit this file to update the page,
 * and change UPDATED to the day you edit it.
 */

/** Year-month-day. The page shows it as "27 Dec 2026". */
export const UPDATED = "2026-12-27";

export const INTRO = "What I’m doing at the moment.";

export interface NowItem {
  id: string;
  label: string;
  title: string;
  line?: string;
  /** Addresses starting with https:// open in a new tab. */
  links?: { href: string; label: string }[];
}

/** One entry per section, in page order. Add, remove or reorder freely; the numbers follow. */
export const NOW: NowItem[] = [
  {
    id: "work",
    label: "Working",
    title: "Freelance product design.",
    line: "Since March 2026. Clients include Balter & Rainbow Hospitals.",
  },
  {
    id: "building",
    label: "Building",
    title: "fidle.app & Silicon Garden.",
    line: "A shader editor and a tree of light. This site too, with Claude Code.",
    links: [
      { href: "https://fidle.app", label: "Open fidle.app" },
      { href: "/lab", label: "See the Lab" },
    ],
  },
];

/** The purple panel at the end. */
export const LOOKING = {
  label: "Looking for",
  title: "A full-time product design role.",
  line: "Have one in mind? Email me.",
};
