/**
 * Words for home page V9, laid out after the Figma "Wireframe - 5" and styled with taste/agentmail.
 * V10 and V11 read the same words in other layouts. Outcomes come from the case studies and
 * lib/career.ts; where a project has no published numbers, it says what was owned instead of
 * inventing one. Years follow the clips in lib/career.ts.
 */

export const NAV = [
  { href: "#shipped", label: "Work" },
  { href: "#experiments", label: "AI builds" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
  { href: "/resume", label: "Resume" },
] as const;

export const HERO = {
  title: "I’m Suhas, a product designer who builds",
  line: "Senior Product Designer with 4+ years in product design and a background in video editing. I design customer-facing ecommerce experiences and the operations tools that keep retail running behind them. On the side, I build product concepts. Some make sense, some are just experiments.",
};

export const SHIPPED = {
  title: "Shipped",
  intro: "From consumer checkout to in-store operations. Open a folder to see what I shipped and what it changed.",
};

export type CaseId = "pickup" | "cashback" | "measure" | "pos";

export interface ShippedCase {
  id: CaseId;
  /** The words on the folder's paper label. */
  tab: string;
  title: string;
  company: string;
  /** When it shipped, as years. */
  when: string;
  /** One line for a list of messages (V11). */
  preview: string;
  /** A case study page, when there is one. */
  href?: string;
  items: { k: string; v: string }[];
}

/** Ordered from the shopper's side of the counter to the staff's. */
export const CASES: ShippedCase[] = [
  {
    id: "pickup",
    tab: "Pickup in store",
    title: "Pickup in Store",
    company: "Lenskart",
    when: "2024",
    preview: "23 in 100 online orders are now picked up in store.",
    href: "/work/pickup-in-store",
    items: [
      { k: "Adoption", v: "23 in 100 online orders are now picked up in store." },
      { k: "Returns", v: "2.5× fewer returns on pickup orders than on delivery." },
      { k: "NPS", v: "+20 among customers who picked up from store." },
    ],
  },
  {
    id: "cashback",
    tab: "Claim cashback",
    title: "Claim Cashback",
    company: "Lenskart",
    when: "2025",
    preview: "Rewards that are easier to find, redeemed online and in store.",
    items: [
      { k: "Role", v: "Owned the design, end to end." },
      { k: "Find", v: "Rewards that are easier to find in the app." },
      { k: "Redeem", v: "Redeemed online and in store, which sped up app adoption." },
    ],
  },
  {
    id: "measure",
    tab: "Lens measurements",
    title: "Progressive lens measurements",
    company: "Lenskart",
    when: "2024–25",
    preview: "70% faster: 3–5 minutes per measurement, down from 15–20.",
    href: "/work/ai-progressive-measurements",
    items: [
      { k: "Speed", v: "70% faster: 3–5 minutes per measurement, down from 15–20." },
      { k: "Staff", v: "Any staff member can take it after minimal training." },
      { k: "Reach", v: "Live in Lenskart stores across India." },
    ],
  },
  {
    id: "pos",
    tab: "Handheld POS",
    title: "Handheld POS",
    company: "Lenskart",
    when: "2025–26",
    preview: "Store staff, billing from a device in hand.",
    items: [
      { k: "Role", v: "Owned the design, end to end." },
      { k: "For", v: "Store staff, billing from a device in hand." },
      { k: "When", v: "Late 2025 into early 2026." },
    ],
  },
];

export const EXPERIMENTS = {
  title: "Experiments",
  intro: "Side projects, concepts and tools I built to test an idea. What I made, and what I learned along the way.",
};

export type BuildId = "maps" | "fidle" | "garden" | "noon" | "cred" | "swiggy";

/** `kind` says what each one is: a concept, a live side project, or a lab piece on this site. */
export const BUILDS: { id: BuildId; title: string; line: string; href: string; external?: boolean; kind: string; when: string }[] = [
  { id: "maps", title: "YouTube × Google Maps", line: "Liked a place while watching a video? Save it straight to Google Maps.", href: "/lab", kind: "Concept", when: "2024" },
  { id: "fidle", title: "fidle.app", line: "A shader editor for images, video and 3D. Stack effects, animate them, then export or embed.", href: "https://fidle.app", external: true, kind: "Side project", when: "2026" },
  { id: "garden", title: "Silicon Garden", line: "Water a silicon wafer four times and grow a tree of light you can turn in 3D.", href: "/lab/silicon-garden", kind: "Lab", when: "2026" },
  { id: "noon", title: "Noon AI Search", line: "Type what you need, and AI builds your shopping list.", href: "/lab", kind: "Concept", when: "2025" },
  { id: "cred", title: "CRED Milestones", line: "Track every credit card milestone and redeem them in one place.", href: "/lab", kind: "Concept", when: "2023" },
  { id: "swiggy", title: "Swiggy Ad Discount", line: "Watch a short ad, answer a question, get a discount on your order.", href: "/lab", kind: "Concept", when: "2023" },
];
