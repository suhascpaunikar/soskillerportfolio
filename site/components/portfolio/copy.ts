/**
 * The words on the main site, in one place. Kept as short as possible: one line per case study, a few words per card.
 * V8 keeps its own copy in lib/portfolio.ts.
 */

import type { Concept } from "@/lib/portfolio";

export const HERO = {
  label: "Product designer · AI builder",
  title: "Product designer building simple things for shoppers & store teams ~",
  prev: "prev Lenskart, Ting.",
  line: "Close to engineers & PMs. Building my own tools with AI.",
};

export const FACTS = [
  { k: "Experience", v: "4 years" },
  { k: "Most recently", v: "Lenskart, 2024 – 26" },
  { k: "Building", v: "fidle.app & Silicon Garden" },
  { k: "Status", v: "Open to full-time roles" },
] as const;

export const WORK = {
  title: "Lenskart, & things on the side.",
  lenskartNote: "Product designer · 2024 – 26",
  conceptsNote: "Concepts & builds",
};

/** The two case studies: one line each. Stats come from the case studies themselves. */
export const CASES = {
  pickup: {
    meta: "2024 – Lenskart",
    tags: "Checkout  /  Interaction design",
    title: "Store pickup at checkout",
    role: "Sole designer. Launched once, pulled, brought back.",
  },
  measurements: {
    meta: "2025 – Lenskart",
    tags: "iPad  /  AI  /  Store tools",
    title: "Lens measurements, for any staff",
    role: "Led the iPad flow. Specialist task, now anyone’s.",
  },
};

export const MORE_AT_LENSKART = [
  { id: "cashback", title: "Claim Cashback", line: "Rewards, easier to redeem.", when: "2025" },
  { id: "pos", title: "Handheld POS", line: "Point of sale, in hand.", when: "2025 – 26" },
] as const;

export const CONCEPTS: Concept[] = [
  { id: "fidle", kind: "Built with AI", title: "fidle.app", line: "Shader editor. Made the visual up top.", when: "2026", href: "https://fidle.app", external: true },
  { id: "garden", kind: "Built with AI", title: "Silicon Garden", line: "Grow a tree of light. Bottom of the page.", when: "Nov 2026", href: "#garden" },
  { id: "noon", kind: "Concept", title: "Noon AI Search", line: "Say it; AI builds the list.", when: "≈ 2025", href: "/lab" },
  { id: "yt", kind: "Concept", title: "YouTube × Google Maps", line: "Save places from videos.", when: "≈ 2024", href: "/lab" },
  { id: "cred", kind: "Concept", title: "CRED Milestones", line: "Card milestones, in one place.", when: "≈ 2023", href: "/lab" },
  { id: "swiggy", kind: "Concept", title: "Swiggy Ad Discount", line: "Watch an ad, get a discount.", when: "≈ 2023", href: "/lab" },
];

export const ABOUT = {
  title: "Hi, I’m Suhas.",
  intro: "Two years at Lenskart, on checkout & store tools.",
  qa: [
    { q: "Where did it start?", a: "Cutting films at OML, then a cloud kitchen. Both taught me to cut." },
  ],
  details: [
    { k: "Focus", v: "Checkout, store tools, AI" },
    { k: "Tools", v: "Figma, Framer & Claude Code" },
    { k: "Way in", v: "10k Designers, cohort 8" },
    { k: "Before design", v: "Films, then food" },
  ],
};

export const CONTACT = {
  title: "Let’s make something simple.",
  line: "Open to full-time roles.",
};

export const GARDEN = {
  label: "Silicon Garden · built with AI",
  line: "Water it four times. Drag to turn.",
};
