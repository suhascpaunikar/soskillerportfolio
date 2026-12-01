/**
 * The words on the main site, in one place. Short lines, one idea each: a role, a problem and a result
 * per case study, and a single sentence per card. Facts only; nothing here is new.
 * V8 keeps its own copy in lib/portfolio.ts.
 */

import type { Concept } from "@/lib/portfolio";

export const HERO = {
  label: "Product designer · AI builder",
  title: "Product designer building simple things for shoppers & the people who serve them ~",
  prev: "prev Lenskart, Ting.",
  line: "I like to cut a flow down until it just makes sense, working closely with engineers & PMs. On the side, I build my own tools with AI.",
};

export const FACTS = [
  { k: "Experience", v: "4 years" },
  { k: "Most recently", v: "Lenskart, 2024 – 26" },
  { k: "Building", v: "fidle.app & Silicon Garden" },
  { k: "Status", v: "Open to full-time roles" },
] as const;

export const WORK = {
  title: "Work I shipped at Lenskart, & things I built on the side.",
  lenskartNote: "Product designer · 2024 – 26",
  conceptsNote: "Concepts & AI builds",
};

/** The two case studies, in the Role / Challenge / Impact shape. Stats come from the case studies themselves. */
export const CASES = {
  pickup: {
    meta: "2024 – Lenskart",
    tags: "Checkout  /  Interaction design",
    title: "Store pickup, brought back at checkout",
    role: "Sole designer.",
    challenge: "Lenskart had launched store pickup once, and pulled it.",
    impact: "Pickup is now one clear choice above the pay button.",
  },
  measurements: {
    meta: "2025 – Lenskart",
    tags: "iPad  /  AI  /  Store tools",
    title: "Progressive lens measurements any staff member can take",
    role: "Led the iPad experience, end to end.",
    challenge: "Only a trained specialist could measure, and it took 15–20 minutes.",
    impact: "An AI-assisted flow anyone in store can run in 3–5 minutes.",
  },
};

export const MORE_AT_LENSKART = [
  { id: "cashback", title: "Claim Cashback", line: "Rewards that are easier to find & redeem, online and in store.", when: "2025" },
  { id: "pos", title: "Handheld POS", line: "A point of sale that fits in a store staff member’s hand, end to end.", when: "2025 – 26" },
] as const;

export const CONCEPTS: Concept[] = [
  { id: "fidle", kind: "Built with AI", title: "fidle.app", line: "A shader editor for images, video & 3D. The visual up top was made in it.", when: "2026", href: "https://fidle.app", external: true },
  { id: "garden", kind: "Built with AI", title: "Silicon Garden", line: "Water a silicon wafer four times & grow a tree of light. It lives at the bottom of this page.", when: "Nov 2026", href: "#garden" },
  { id: "noon", kind: "Concept", title: "Noon AI Search", line: "Type what you need; AI builds the shopping list.", when: "≈ 2025", href: "/lab" },
  { id: "yt", kind: "Concept", title: "YouTube × Google Maps", line: "Save a place from a video straight to Google Maps.", when: "≈ 2024", href: "/lab" },
  { id: "cred", kind: "Concept", title: "CRED Milestones", line: "Every card milestone, tracked & redeemed in one place.", when: "≈ 2023", href: "/lab" },
  { id: "swiggy", kind: "Concept", title: "Swiggy Ad Discount", line: "Watch a short ad, answer a question, get a discount.", when: "≈ 2023", href: "/lab" },
];

export const ABOUT = {
  title: "Hi, I’m Suhas.",
  intro: "A product designer who spent the last two years at Lenskart, designing checkout & in-store tools for shoppers and the staff who serve them.",
  qa: [
    { q: "Where did it start?", a: "In an edit suite. I cut films at OML, then ran Saoji Spice, a cloud kitchen. Both taught me to cut what doesn’t need to be there. 10k Designers got me into product." },
    { q: "What keeps me going?", a: "Shipping real things, working closely with engineers, & building my own tools with AI, like fidle.app & Silicon Garden." },
  ],
  details: [
    { k: "Focus", v: "Checkout, store tools & AI features" },
    { k: "Tools", v: "Figma, Framer & Claude Code" },
    { k: "Way in", v: "10k Designers, cohort 8" },
    { k: "Before design", v: "Film editor at OML, then Saoji Spice, a cloud kitchen" },
  ],
};

export const CONTACT = {
  title: "Let’s make something simple.",
  line: "Open to full-time product design roles. Send me the role & the problem, and I’ll reply with a time to talk.",
};

export const GARDEN = {
  label: "Silicon Garden · built with AI",
  line: "One last thing. Water the wafer four times to grow a tree, then drag to turn it.",
};
