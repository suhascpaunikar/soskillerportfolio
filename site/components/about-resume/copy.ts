/**
 * The words on /about and /resume, in one place. Facts come from lib/career.ts, lib/portfolio.ts,
 * lib/profile.ts and the two case studies. Dates marked approximate in lib/career.ts keep their ≈ here.
 */

import { companies, experiments, INTRO, START_YEAR, work, type CompanyId, type Span } from "@/lib/career";

const company = (id: CompanyId) => {
  const c = companies.find((x) => x.id === id);
  if (!c) throw new Error(`No company "${id}" in lib/career.ts`);
  return c;
};

const approx = (c: Span, text: string) => (c.approx ? `≈ ${text}` : text);

/** The dates of a job, with ≈ in front when they are estimates. */
const datesOf = (id: CompanyId) => approx(company(id), company(id).dates);

/** The years a project ran, for example "≈ 2024 – 25". */
const yearsOf = (id: string) => {
  const span = [...work, ...experiments].find((x) => x.id === id);
  if (!span) throw new Error(`No work or experiment "${id}" in lib/career.ts`);
  const year = (v: number) => START_YEAR + Math.floor((v - INTRO) / 12);
  const [from, to] = [year(span.s), year(span.e - 1)];
  return approx(span, from === to ? `${from}` : `${from} – ${String(to).slice(2)}`);
};

export const ABOUT_PAGE = {
  label: "About",
  title: "Films, then food, then product design.",
  line: "I’m Suhas. The first two taught me to cut. Now I cut steps from checkout.",
};

export type ActId = "films" | "food" | "design";

export interface Act extends Span {
  id: ActId;
  /** The one-word name on the timeline. */
  short: string;
  title: string;
  role: string;
  dates: string;
  line: string;
  taught: string;
}

/**
 * The three careers. The lessons for films and food are tightened from the suggested ones in
 * research/07-site-structure.md, so they are drafts until Suhas confirms them.
 * The product design lesson comes from the pickup case study.
 */
export const ACTS: Act[] = [
  {
    id: "films",
    short: "Films",
    title: "Cutting films",
    role: "Freelance video editor, OML",
    dates: datesOf("oml"),
    line: "Campaigns for Netflix, Amazon Prime, Tinder & HDFC Life. Videos with Zakir Khan & Biswa Kalyan Rath.",
    taught: "Pacing. If it doesn’t serve the scene, it goes.",
    s: company("oml").s,
    e: company("oml").e,
  },
  {
    id: "food",
    short: "Food",
    title: "Starting a cloud kitchen",
    role: "Founder, Saoji Spice",
    dates: datesOf("saoji"),
    line: "My own food business, after two years of film.",
    taught: "Unit economics, and how delivery apps look from the merchant’s side.",
    s: company("saoji").s,
    e: company("saoji").e,
    approx: true,
  },
  {
    id: "design",
    short: "Product design",
    title: "Designing products",
    role: "Ting, 10k Designers, Lenskart, freelance",
    dates: "≈ Mar 2022 – now",
    line: "Client websites at Ting, cohort 8 at 10k Designers, then two years on Lenskart’s checkout & store tools.",
    taught: "Lighter beats louder. Two lines on the cart did twice what a full screen did.",
    s: company("ting").s,
    e: company("freelance").e,
    approx: true,
  },
];

export const LESSONS = {
  label: "At Lenskart",
  title: "What shipping taught me.",
  items: [
    { title: "A funnel can be wrong about who it lost.", body: "It counted a 10% drop. Calls found some of them in a store.", href: "/work/pickup-in-store", from: "Store pickup" },
    { title: "The domain writes the brief.", body: "One fact about lenses set the order of every screen.", href: "/work/ai-progressive-measurements", from: "Lens measurements" },
    { title: "Design for an AI that starts imperfect.", body: "Staff made the call. Every measurement became training data.", href: "/work/ai-progressive-measurements", from: "Lens measurements" },
  ],
} as const;

export const CLOSING = { title: "Let’s make something simple.", line: "Open to full-time roles." };

export const RESUME = {
  name: "Suhas Paunikar",
  title: "Product designer · AI builder",
  line: "4 years in product design: checkout, store tools & AI. Most recently at Lenskart.",
  status: "Open to full-time roles",
};

export interface Job {
  id: string;
  company: string;
  role: string;
  dates: string;
  line?: string;
  projects?: { title: string; line: string; when: string; href?: string }[];
}

/** Newest first. */
export const JOBS: Job[] = [
  { id: "freelance", company: "Freelance", role: "Product Designer", dates: datesOf("freelance"), line: "Clients include Balter & Rainbow Hospitals." },
  {
    id: "lenskart",
    company: "Lenskart",
    role: "Product Designer",
    dates: datesOf("lenskart"),
    projects: [
      { title: "Store pickup at checkout", line: "Sole designer. Moved the choice from its own screen to two lines on the cart. Adoption doubled; conversion recovered.", when: yearsOf("pickup"), href: "/work/pickup-in-store" },
      { title: "AI lens measurements", line: "Led the iPad flow. A 15–20 minute specialist task became 3–5 minutes for any staff.", when: yearsOf("ai"), href: "/work/ai-progressive-measurements" },
      { title: "Claim Cashback", line: "Owned the design. Rewards easier to find, and to redeem online & in store.", when: yearsOf("cashback") },
      { title: "Handheld POS", line: "Owned the end-to-end design of a point of sale for store staff.", when: yearsOf("pos") },
    ],
  },
  {
    id: "ting",
    company: "Ting",
    role: "UX Designer",
    dates: datesOf("ting"),
    line: "User flows & interfaces for LA Times, Vedanta, Dabur UK & Prowise. Owned smaller projects end to end.",
  },
];

export const TRAINING: Job[] = [{ id: "tenk", company: "10k Designers", role: "Cohort 8", dates: datesOf("tenk") }];

export const BUILDS = [
  { id: "fidle", title: "fidle.app", line: "Shader editor for images, video & 3D.", when: yearsOf("fidle"), href: "https://fidle.app" },
  { id: "garden", title: "Silicon Garden", line: "Grow a tree of light on a silicon wafer.", when: "Nov 2026", href: "/lab/silicon-garden" },
];

/** The two internships are only in research/07-site-structure.md, by year. */
export const EARLIER: Job[] = [
  { id: "saoji", company: "Saoji Spice", role: "Founder, cloud kitchen", dates: datesOf("saoji") },
  { id: "oml", company: "OML", role: "Freelance video editor", dates: datesOf("oml"), line: "Netflix, Amazon Prime, Tinder & HDFC Life campaigns." },
  { id: "pinstorm", company: "Pinstorm", role: "Digital marketing intern", dates: "2018" },
  { id: "event-capital", company: "Event Capital", role: "Operations intern", dates: "2016" },
];

export const SKILLS = [
  { k: "Design", v: "Research, user flows, interfaces, prototyping, testing" },
  { k: "AI", v: "Research synthesis, prototypes, AI features people can check & correct" },
  { k: "Build", v: "Working front-end with Claude Code" },
  { k: "Tools", v: "Figma, Framer, Claude Code" },
] as const;
