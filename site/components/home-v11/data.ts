import { BUILDS, CASES, HERO, type BuildId, type CaseId } from "@/components/home-v9/data";

/**
 * Words for home page V11, the inbox. Every message is a project from V9's data
 * (components/home-v9/data.ts); this file only puts them in mailboxes and in order.
 */

export type Group = "pinned" | "shipped" | "builds";
export type Box = "inbox" | "shipped" | "builds";
export type MsgId = "hello" | CaseId | BuildId;

export interface Message {
  id: MsgId;
  group: Group;
  from: string;
  subject: string;
  /** One line under the subject in the list. */
  preview: string;
  date: string;
  /** A paper tag on the row, for work with a written case study. */
  tag?: string;
}

/** The two written case studies first, then the rest; each group runs oldest to newest. */
const SHIPPED: CaseId[] = ["pickup", "measure", "cashback", "pos"];
/** Newest first. */
const BUILT: BuildId[] = ["fidle", "garden", "noon", "maps", "cred", "swiggy"];

const caseOf = (id: CaseId) => CASES.find((c) => c.id === id)!;
const buildOf = (id: BuildId) => BUILDS.find((b) => b.id === id)!;

export const MESSAGES: Message[] = [
  { id: "hello", group: "pinned", from: "Suhas Paunikar", subject: HERO.title, preview: HERO.line, date: "Pinned" },
  ...SHIPPED.map((id): Message => {
    const c = caseOf(id);
    return { id, group: "shipped", from: c.company, subject: c.title, preview: c.preview, date: c.when, tag: c.href ? "Case study" : undefined };
  }),
  ...BUILT.map((id): Message => {
    const b = buildOf(id);
    return { id, group: "builds", from: b.kind, subject: b.title, preview: b.line, date: b.when };
  }),
];

export const GROUPS: { id: Group; label: string }[] = [
  { id: "pinned", label: "Pinned" },
  { id: "shipped", label: "Shipped" },
  { id: "builds", label: "AI builds" },
];

export const BOXES: { id: Box; label: string }[] = [
  { id: "inbox", label: "Inbox" },
  { id: "shipped", label: "Shipped" },
  { id: "builds", label: "AI builds" },
];

/** Files on the pinned message. */
export const ATTACHMENTS = [
  { href: "/resume", name: "Résumé", type: "Page" },
  { href: "/work/pickup-in-store", name: "Pickup in store", type: "Case study" },
  { href: "/work/ai-progressive-measurements", name: "AI progressive measurements", type: "Case study" },
];

export const STATUS = {
  label: "Available",
  line: "Open to full-time product design roles.",
  since: "Freelancing since March 2026",
};
