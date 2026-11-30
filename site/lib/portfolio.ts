/**
 * Content for the main site at /. The seven earlier versions keep their own content;
 * this file is only read by components/portfolio.
 */

import { companies } from "@/lib/career";

/** The places on the hero timeline: product design only, oldest first. */
export const PLACES = companies
  .filter((c) => ["ting", "tenk", "lenskart", "freelance"].includes(c.id))
  .map((c) => ({ id: c.id, name: c.name, role: c.role, dates: c.dates, s: c.s, e: c.e, focus: Boolean(c.focus) }));

/** The facts beside the introduction. */
export const FACTS = [
  { k: "Experience", v: "4 years in product design" },
  { k: "Most recently", v: "Lenskart, 2024 – 2026" },
  { k: "Building", v: "fidle.app and Silicon Garden" },
  { k: "Status", v: "Open to full-time roles" },
] as const;

/** Lenskart work that has no case study yet. */
export const MORE_AT_LENSKART = [
  { id: "cashback", title: "Claim Cashback", line: "Rewards that are easier to find, and faster app adoption through redemption online and in store.", when: "2025" },
  { id: "pos", title: "Handheld POS", line: "End-to-end design of a handheld point of sale for store staff.", when: "2025 – 26" },
] as const;

export type ConceptKind = "Concept" | "Built with AI";

export interface Concept {
  id: string;
  kind: ConceptKind;
  title: string;
  line: string;
  when: string;
  href: string;
  /** Opens in a new tab. */
  external?: boolean;
}

/** Concepts and things built with AI. The concepts' dates are estimates until confirmed. */
export const CONCEPTS: Concept[] = [
  { id: "fidle", kind: "Built with AI", title: "fidle.app", line: "A shader editor for images, video and 3D. Stack effects, animate them, then export or embed. The visual at the top of this page was made in it.", when: "2026", href: "https://fidle.app", external: true },
  { id: "garden", kind: "Built with AI", title: "Silicon Garden", line: "Water a silicon wafer four times and grow a tree of light you can turn in 3D. It lives at the bottom of this page.", when: "Nov 2026", href: "#garden" },
  { id: "noon", kind: "Concept", title: "Noon AI Search", line: "Type what you need, and AI builds your shopping list.", when: "≈ 2025", href: "/lab" },
  { id: "yt", kind: "Concept", title: "YouTube × Google Maps", line: "Liked a place while watching a video? Save it straight to Google Maps.", when: "≈ 2024", href: "/lab" },
  { id: "cred", kind: "Concept", title: "CRED Milestones", line: "Track every credit card milestone and redeem them in one place.", when: "≈ 2023", href: "/lab" },
  { id: "swiggy", kind: "Concept", title: "Swiggy Ad Discount", line: "Watch a short ad, answer a question, get a discount on your order.", when: "≈ 2023", href: "/lab" },
];

/**
 * The three grey hero visuals, each a fidle.app embed. The embed link carries the whole effect stack,
 * so these are the pieces themselves: open one in fidle to edit it.
 */
const STACKS = {
  metal: {
    v: 1,
    badge: false,
    layers: [{ id: "lm", type: "liquidMetal" }],
    values: {
      "layer.lm.liquidMetal.preset": "Custom",
      "layer.lm.liquidMetal.color1": "#ecebe6",
      "layer.lm.liquidMetal.color2": "#c9c8c3",
      "layer.lm.liquidMetal.color3": "#8e8d88",
      "layer.lm.liquidMetal.color4": "#dcdbd6",
      "layer.lm.liquidMetal.color5": "#55544f",
      "layer.lm.liquidMetal.speed": 20,
      "layer.lm.liquidMetal.scale": 14,
      "layer.lm.liquidMetal.distortion": 40,
    },
  },
  contour: {
    v: 1,
    badge: false,
    layers: [
      { id: "ct", type: "contour" },
      { id: "nn", type: "neuroNoise" },
    ],
    values: {
      "layer.ct.contour.color": "#5c5b56",
      "layer.ct.contour.paperOn": true,
      "layer.ct.contour.paper": "#e4e3de",
      "layer.ct.contour.levels": 14,
      "layer.ct.contour.drift": 30,
      "layer.nn.neuroNoise.color1": "#ffffff",
      "layer.nn.neuroNoise.color2": "#555555",
      "layer.nn.neuroNoise.background": "#000000",
    },
  },
  halftone: {
    v: 1,
    badge: false,
    layers: [
      { id: "adj", type: "adjust" },
      { id: "ht", type: "halftone" },
      { id: "lm", type: "liquidMetal" },
    ],
    values: {
      "layer.adj.adjust.contrast": -45,
      "layer.adj.adjust.brightness": 18,
      "layer.ht.halftone.mode": "Mono",
      "layer.ht.halftone.size": 7,
      "layer.lm.liquidMetal.preset": "Custom",
      "layer.lm.liquidMetal.color1": "#ffffff",
      "layer.lm.liquidMetal.color2": "#bbbbbb",
      "layer.lm.liquidMetal.color3": "#555555",
      "layer.lm.liquidMetal.color4": "#dddddd",
      "layer.lm.liquidMetal.color5": "#222222",
      "layer.lm.liquidMetal.speed": 20,
    },
  },
} as const;

/** fidle reads the stack from the link's #s= part: JSON, base64url-encoded. The JSON is plain ASCII. */
function embedUrl(stack: object) {
  const b64 = btoa(JSON.stringify(stack)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return `https://fidle.app/embed.html?badge=off#s=${b64}`;
}

export const VISUALS = [
  { id: "metal", label: "Metal", effect: "Liquid metal", src: embedUrl(STACKS.metal) },
  { id: "contour", label: "Contour", effect: "Contour lines over neuro noise", src: embedUrl(STACKS.contour) },
  { id: "halftone", label: "Halftone", effect: "Halftone over liquid metal", src: embedUrl(STACKS.halftone) },
] as const;

export type VisualId = (typeof VISUALS)[number]["id"];
