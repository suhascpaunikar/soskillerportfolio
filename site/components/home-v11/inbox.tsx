"use client";

import { ArrowLeft, ArrowUpRight, ChevronDown, ChevronUp, FileText, Pin, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { BuildArt } from "@/components/home-v9/build-art";
import { CaseArt } from "@/components/home-v9/case-art";
import { BUILDS, CASES, HERO, type CaseId } from "@/components/home-v9/data";
import { FOCUS, GHOST_BTN, Mark, MONO, PAPER_BTN } from "@/components/home-v9/ui";
import { EMAIL } from "@/lib/career";
import { cn } from "@/lib/utils";

import { ATTACHMENTS, BOXES, GROUPS, MESSAGES, STATUS, type Box, type Message, type MsgId } from "./data";
import { EnvelopeArt } from "./envelope";

/** Where the list and the reader sit side by side. Below it, the page shows one at a time. */
const isWide = () => window.matchMedia("(min-width: 1024px)").matches;
const STEPS: Record<string, number> = { ArrowDown: 1, j: 1, ArrowUp: -1, k: -1 };
const LABEL = cn(MONO, "m-0 text-[11px] font-normal leading-[14px]");
const ELSEWHERE = [
  { href: "/resume", label: "Résumé" },
  { href: "/lab/silicon-garden", label: "Silicon Garden" },
  { href: "/versions", label: "Earlier versions" },
];

function StatusCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-[8px] bg-(--taste-blue) p-4 text-white", className)}>
      <p className={cn(LABEL, "flex items-center gap-2")}>
        <i aria-hidden="true" className="v11-blink block size-[7px] rounded-full bg-[#3fbf6f]" />
        {STATUS.label}
      </p>
      <p className="m-0 mt-6 text-[15px] leading-5 tracking-[-0.01em]">{STATUS.line}</p>
      <p className="m-0 mt-1 text-[13px] leading-[17px] tracking-[-0.01em]">{STATUS.since}</p>
      <a
        href={`mailto:${EMAIL}`}
        className="mt-4 inline-flex h-7 items-center rounded-[4px] px-2 text-xs font-medium leading-4 text-white no-underline shadow-[inset_0_0_0_1px_currentColor] outline-offset-2 transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
      >
        Say hello →
      </a>
    </div>
  );
}

function Elsewhere({ className }: { className?: string }) {
  return (
    <nav aria-label="Elsewhere" className={className}>
      <p className={cn(LABEL, "px-2.5 text-(--taste-ink-faint)")}>Elsewhere</p>
      <ul className="m-0 mt-2 list-none p-0">
        {ELSEWHERE.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={cn(MONO, "flex h-8 items-center justify-between rounded-[6px] px-2.5 text-[13px] leading-4 text-(--taste-ink-soft) no-underline transition-colors duration-150 hover:text-white", FOCUS)}>
              {l.label}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The buttons under a message: its way in, then the next message by name. */
function Actions({ primary, next, onNext, extra }: { primary: ReactNode; next?: Message; onNext: () => void; extra?: ReactNode }) {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-white/8 pt-6">
      {primary}
      {next && (
        <button type="button" onClick={onNext} className={cn(GHOST_BTN, "max-w-full gap-1.5", FOCUS)}>
          <span className="truncate">Next: {next.subject}</span>
          <ChevronDown className="size-4 shrink-0" aria-hidden="true" />
        </button>
      )}
      {extra}
    </div>
  );
}

/**
 * The inbox. Every project is a message: the pinned one introduces Suhas, then four shipped
 * projects and six builds. Mailboxes and search narrow the list; the reader shows one message.
 * On wide screens the list and the reader sit side by side (the arrow keys or J and K move
 * through the list); on phones the page shows the reader or the list, like a mail app.
 * The open message is kept in the address (#pickup), so a link can open one directly.
 */
export function Inbox({ ledes }: { ledes: Partial<Record<CaseId, string>> }) {
  const [box, setBox] = useState<Box>("inbox");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<MsgId>("hello");
  const [read, setRead] = useState<ReadonlySet<MsgId>>(() => new Set<MsgId>(["hello"]));
  const [view, setView] = useState<"reader" | "list">("reader");
  const [said, setSaid] = useState("");
  const rows = useRef(new Map<MsgId, HTMLButtonElement>());
  const pane = useRef<HTMLDivElement>(null);
  const subject = useRef<HTMLHeadingElement>(null);
  const listY = useRef(0);

  // Open the message named in the address, on arrival and whenever the address changes.
  useEffect(() => {
    const fromHash = () => {
      const m = MESSAGES.find((x) => x.id === decodeURIComponent(window.location.hash.slice(1)));
      if (!m) return;
      setOpenId(m.id);
      setRead((prev) => new Set(prev).add(m.id));
      setView("reader");
    };
    const frame = requestAnimationFrame(fromHash);
    window.addEventListener("hashchange", fromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  const q = query.trim().toLowerCase();
  const inBox = (m: Message, b: Box = box) => b === "inbox" || m.group === b;
  const visible = MESSAGES.filter((m) => inBox(m) && (!q || `${m.from} ${m.subject} ${m.preview}`.toLowerCase().includes(q)));
  const unread = (b: Box) => MESSAGES.filter((m) => inBox(m, b) && !read.has(m.id)).length;
  const msg = MESSAGES.find((m) => m.id === openId) ?? MESSAGES[0];
  const seq = visible.some((m) => m.id === msg.id) ? visible : MESSAGES;
  const at = seq.findIndex((m) => m.id === msg.id);
  const prev = seq[at - 1];
  const next = seq[at + 1];

  const open = (id: MsgId, how: { focusRow?: boolean; announce?: boolean } = {}) => {
    const m = MESSAGES.find((x) => x.id === id);
    if (!m) return;
    setOpenId(id);
    setRead((r) => (r.has(id) ? r : new Set(r).add(id)));
    if (how.announce) setSaid(`Opened ${m.subject}`);
    window.history.replaceState(null, "", id === "hello" ? window.location.pathname + window.location.search : `#${id}`);
    if (isWide()) {
      pane.current?.scrollTo({ top: 0 });
      if (how.focusRow) rows.current.get(id)?.focus();
      return;
    }
    if (view === "list") listY.current = window.scrollY;
    setView("reader");
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0 });
      subject.current?.focus({ preventScroll: true });
    });
  };

  const back = () => {
    setView("list");
    requestAnimationFrame(() => {
      window.scrollTo({ top: listY.current });
      rows.current.get(msg.id)?.focus({ preventScroll: true });
    });
  };

  const onListKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const id = (e.target as HTMLElement).dataset.msg;
    if (!id) return;
    const i = visible.findIndex((m) => m.id === id);
    let target: Message | undefined;
    if (e.key in STEPS) target = visible[i + STEPS[e.key]];
    else if (e.key === "Home") target = visible[0];
    else if (e.key === "End") target = visible[visible.length - 1];
    else return;
    e.preventDefault();
    if (!target) return;
    if (isWide()) open(target.id, { focusRow: true });
    else rows.current.get(target.id)?.focus();
  };

  const goNext = () => next && open(next.id, { announce: true });

  /* ---------- The reader's body, by kind of message ---------- */
  let body: ReactNode;
  const c = CASES.find((x) => x.id === msg.id);
  const b = BUILDS.find((x) => x.id === msg.id);
  if (c) {
    const lede = ledes[c.id];
    body = (
      <>
        {lede && <p className="m-0 mt-8 max-w-[60ch] text-lg leading-[1.32] tracking-[-0.01em] text-(--taste-ink-strong)">{lede}</p>}
        <section aria-labelledby="v11-facts" className="mt-8 bg-(--taste-panel) px-5 pb-1 pt-4">
          <h3 id="v11-facts" className={cn(LABEL, "text-(--taste-ink-soft)")}>
            {lede ? "Outcomes" : "Details"}
          </h3>
          <dl className="m-0 mt-3 border-t border-white/8">
            {c.items.map((it) => (
              <div key={it.k} className="grid gap-1 border-b border-white/8 py-3.5 last:border-0 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-4">
                <dt className={cn(MONO, "text-[13px] leading-[19px] text-white")}>{it.k}</dt>
                <dd className="m-0 text-sm leading-[19px] tracking-[-0.01em] text-(--taste-ink-soft)">{it.v}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div className="-mx-5 mt-8 sm:mx-0">
          <CaseArt id={c.id} />
        </div>
        <Actions
          primary={
            c.href ? (
              <Link href={c.href} className={cn(PAPER_BTN, FOCUS)}>
                Read the case study →
              </Link>
            ) : (
              <span className={cn(MONO, "mr-2 text-xs leading-4 text-(--taste-ink-faint)")}>Case study soon</span>
            )
          }
          next={next}
          onNext={goNext}
        />
      </>
    );
  } else if (b) {
    const primary = b.external ? (
      <a href={b.href} target="_blank" rel="noreferrer" className={cn(PAPER_BTN, FOCUS)}>
        Visit {b.title} ↗<span className="sr-only">(opens in a new tab)</span>
      </a>
    ) : (
      <Link href={b.href} className={cn(PAPER_BTN, FOCUS)}>
        {b.id === "garden" ? "Grow a tree →" : "See it in the lab →"}
      </Link>
    );
    body = (
      <>
        <p className="m-0 mt-8 max-w-[60ch] text-lg leading-[1.32] tracking-[-0.01em] text-(--taste-ink-strong)">{b.line}</p>
        <div className="relative -mx-5 mt-8 flex h-[360px] items-center justify-center overflow-hidden border-y border-white/8 bg-[radial-gradient(120%_90%_at_50%_0%,#171b26_0%,#111010_70%)] sm:mx-0 sm:border-x">
          <i aria-hidden="true" className="absolute inset-0 block bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[24px_24px]" />
          <div className={b.id === "garden" ? "absolute inset-0" : "relative"}>
            <BuildArt id={b.id} />
          </div>
        </div>
        <Actions primary={primary} next={next} onNext={goNext} />
      </>
    );
  } else {
    body = (
      <>
        <p className="m-0 mt-8 max-w-[60ch] text-lg leading-[1.32] tracking-[-0.01em] text-(--taste-ink-strong)">{HERO.line}</p>
        <div className="-mx-5 mt-10 h-[260px] overflow-hidden sm:mx-0 sm:aspect-[760/340] sm:h-auto">
          <EnvelopeArt />
        </div>
        <section aria-labelledby="v11-files" className="mt-10">
          <h3 id="v11-files" className={cn(LABEL, "text-(--taste-ink-faint)")}>
            Attachments · {ATTACHMENTS.length}
          </h3>
          <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-3">
            {ATTACHMENTS.map((f) => (
              <li key={f.href}>
                <Link href={f.href} className={cn("flex items-center gap-3 rounded-[6px] border border-white/8 bg-(--taste-panel) p-3 no-underline transition-colors duration-150 hover:border-white/20", FOCUS)}>
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-[4px] bg-(--taste-paper)">
                    <FileText className="size-4 text-(--taste-ground)" strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm leading-[18px] tracking-[-0.01em] text-white">{f.name}</span>
                    <span className={cn(MONO, "block text-[11px] leading-[14px] text-(--taste-ink-faint)")}>{f.type}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <p className="m-0 mt-10 text-base leading-[21px] tracking-[-0.01em] text-(--taste-ink-soft)">— Suhas</p>
        <Actions
          primary={
            <a href={`mailto:${EMAIL}`} className={cn(PAPER_BTN, FOCUS)}>
              Reply →
            </a>
          }
          next={next}
          onNext={goNext}
          extra={
            <button type="button" onClick={back} className={cn(GHOST_BTN, "lg:hidden", FOCUS)}>
              See all work
            </button>
          }
        />
      </>
    );
  }

  const groupLabel = GROUPS.find((g) => g.id === msg.group)?.label;

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh lg:min-h-[600px]">
      <a href="#reader" className="sr-only rounded-[6px] bg-(--taste-paper) px-3 py-2 text-(--taste-ground) focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">
        Skip to the open message
      </a>

      <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-white/8 px-4 lg:px-5">
        <h1 className={cn(MONO, "m-0 flex min-w-0 items-center gap-2.5 text-sm font-normal leading-4 text-white")}>
          <Mark className="size-5 shrink-0" />
          <span className="truncate">Suhas Paunikar</span>
          <span aria-hidden="true" className="hidden text-(--taste-ink-faint) sm:inline">
            / Inbox
          </span>
          <span className="sr-only">, product designer</span>
        </h1>
        <div className="flex shrink-0 items-center gap-5">
          <Link href="/resume" className={cn(MONO, "hidden rounded text-[13px] leading-4 text-(--taste-ink-soft) no-underline transition-colors duration-150 hover:text-white sm:inline", FOCUS)}>
            Résumé
          </Link>
          <a href={`mailto:${EMAIL}`} className={cn(PAPER_BTN, "xl:hidden", FOCUS)}>
            Email me →
          </a>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col xl:grid xl:grid-cols-[224px_minmax(0,1fr)] xl:grid-rows-[minmax(0,1fr)]">
        {/* Mailboxes: wide screens only. Below that, the list carries them as a row of buttons. */}
        <aside aria-label="Mailboxes" className="relative hidden min-h-0 flex-col overflow-y-auto border-r border-white/8 px-4 pb-5 pt-4 xl:flex">
          <a href={`mailto:${EMAIL}`} className={cn(PAPER_BTN, "w-full justify-between", FOCUS)}>
            Write to Suhas <span aria-hidden="true">→</span>
          </a>
          <ul className="m-0 mt-5 list-none p-0">
            {BOXES.map((x) => {
              const on = box === x.id;
              const n = unread(x.id);
              return (
                <li key={x.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setBox(x.id)}
                    className={cn(MONO, "flex h-9 w-full cursor-pointer items-center justify-between rounded-[6px] border-0 px-2.5 text-[13px] leading-4 transition-colors duration-150", on ? "bg-white/8 text-white" : "bg-transparent text-(--taste-ink-soft) hover:bg-white/[0.04] hover:text-white", FOCUS)}
                  >
                    {x.label}
                    {n > 0 && (
                      <span className="text-(--taste-ink-faint)">
                        {n}
                        <span className="sr-only"> unread</span>
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          <Elsewhere className="mt-8" />
          <StatusCard className="mt-auto" />
          <p className={cn(LABEL, "mt-4 px-1 text-(--taste-ink-faint)")}>© 2026 Suhas Paunikar</p>
        </aside>

        <main id="main" className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-[340px_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)] xl:grid-cols-[352px_minmax(0,1fr)]">
          {/* The list of messages. */}
          <section aria-labelledby="v11-box" className={cn("min-h-0 lg:flex lg:flex-col lg:border-r lg:border-white/8", view === "reader" && "max-lg:hidden")}>
            <div className="shrink-0 border-b border-white/8 px-4 pb-3 pt-4 lg:px-5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 id="v11-box" className="m-0 text-xl font-normal leading-6 tracking-[-0.01em] text-white">
                  {BOXES.find((x) => x.id === box)?.label}
                </h2>
                <span className={cn(MONO, "text-[11px] leading-[14px] text-(--taste-ink-faint)")}>{unread(box)} unread</span>
              </div>
              <div role="group" aria-label="Mailboxes" className="mt-3 flex gap-1 xl:hidden">
                {BOXES.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    aria-pressed={box === x.id}
                    onClick={() => setBox(x.id)}
                    className={cn(MONO, "h-7 cursor-pointer rounded-[4px] border-0 px-2 text-[11px] leading-[14px] transition-colors duration-150", box === x.id ? "bg-white/12 text-white" : "bg-transparent text-(--taste-ink-soft) hover:text-white", FOCUS)}
                  >
                    {x.label}
                  </button>
                ))}
              </div>
              <label className="mt-3 flex h-9 items-center gap-2 rounded-[6px] bg-white/[0.06] px-2.5 outline-offset-2 focus-within:outline-2 focus-within:outline-(--taste-ink-strong)">
                <Search className="size-4 shrink-0 text-white/50" aria-hidden="true" />
                <span className="sr-only">Search messages</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setQuery("");
                  }}
                  placeholder="Search work"
                  className="min-w-0 flex-1 border-0 bg-transparent p-0 text-sm leading-[18px] text-white outline-none placeholder:text-white/48 [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className={cn("grid size-6 cursor-pointer place-items-center rounded border-0 bg-transparent text-white/60 hover:text-white", FOCUS)}>
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </label>
            </div>

            <div className="relative lg:min-h-0 lg:flex-1 lg:overflow-y-auto" onKeyDown={onListKey}>
              {GROUPS.map((g) => {
                const ms = visible.filter((m) => m.group === g.id);
                if (!ms.length) return null;
                return (
                  <section key={g.id} aria-labelledby={`v11-g-${g.id}`}>
                    <h3 id={`v11-g-${g.id}`} className={cn(LABEL, "flex items-center justify-between border-b border-white/8 px-4 pb-2 pt-5 text-(--taste-ink-faint) lg:px-5")}>
                      {g.label}
                      <span>{ms.length}</span>
                    </h3>
                    <ul className="m-0 list-none divide-y divide-white/[0.06] p-0">
                      {ms.map((m) => {
                        const on = m.id === msg.id;
                        const fresh = !read.has(m.id);
                        return (
                          <li key={m.id}>
                            <button
                              ref={(el) => {
                                if (el) rows.current.set(m.id, el);
                                else rows.current.delete(m.id);
                              }}
                              type="button"
                              data-msg={m.id}
                              aria-current={on ? "true" : undefined}
                              aria-controls="reader"
                              onClick={() => open(m.id)}
                              className={cn(
                                "relative grid w-full cursor-pointer grid-cols-[7px_minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 border-0 px-4 py-3.5 text-left transition-colors duration-150 lg:px-5",
                                on ? "bg-(--taste-panel)" : "bg-transparent hover:bg-white/[0.03]",
                                "outline-offset-[-2px] focus-visible:outline-2 focus-visible:outline-(--taste-ink-strong)",
                              )}
                            >
                              <i aria-hidden="true" className={cn("block size-[7px] self-center rounded-full", fresh ? "bg-(--taste-blue)" : "bg-transparent")} />
                              <span className={cn("truncate text-sm leading-[18px] tracking-[-0.01em]", fresh ? "text-white" : "text-(--taste-ink-soft)")}>{m.from}</span>
                              <span className={cn(MONO, "flex items-center gap-1 text-[11px] leading-[14px] text-(--taste-ink-faint)")}>
                                {m.group === "pinned" && <Pin className="size-3" aria-hidden="true" />}
                                {m.date}
                              </span>
                              <span className="col-span-2 col-start-2 flex min-w-0 items-center gap-2">
                                <span className={cn("truncate text-[15px] leading-5 tracking-[-0.01em]", fresh || on ? "text-white" : "text-(--taste-ink-strong)")}>{m.subject}</span>
                                {m.tag && <span className={cn(MONO, "shrink-0 rounded-[3px] bg-(--taste-paper) px-1 py-0.5 text-[10px] leading-3 text-(--taste-ground)")}>{m.tag}</span>}
                              </span>
                              <span className="col-span-2 col-start-2 truncate text-[13px] leading-[17px] tracking-[-0.01em] text-(--taste-ink-faint)">{m.preview}</span>
                              {fresh && <span className="sr-only">, unread</span>}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}

              {visible.length === 0 && (
                <div className="px-5 py-14 text-center">
                  <p className="m-0 text-[15px] leading-5 text-white">Nothing matches “{query.trim()}”.</p>
                  <button type="button" onClick={() => setQuery("")} className={cn(GHOST_BTN, "mt-4", FOCUS)}>
                    Clear search
                  </button>
                </div>
              )}

              <p className={cn(LABEL, "hidden px-5 pt-6 text-(--taste-ink-faint) lg:block")}>↑ ↓ or J K to move through messages</p>

              {/* What the mailbox column holds on wide screens. */}
              <div className="px-2 pb-8 pt-10 lg:px-2.5 xl:hidden">
                <StatusCard className="mx-2 lg:mx-2.5" />
                <Elsewhere className="mt-6" />
                <p className={cn(LABEL, "mt-4 px-2.5 text-(--taste-ink-faint)")}>© 2026 Suhas Paunikar</p>
              </div>
            </div>
          </section>

          {/* The open message. */}
          <article id="reader" aria-labelledby="v11-subject" className={cn("min-h-0 min-w-0", view === "list" && "max-lg:hidden")}>
            <div ref={pane} className="relative lg:h-full lg:overflow-y-auto">
              <div className="sticky top-0 z-10 flex h-12 items-center justify-between gap-3 border-b border-white/8 bg-(--taste-ground) px-4 lg:px-5">
                <button type="button" onClick={back} className={cn(MONO, "flex h-8 cursor-pointer items-center gap-1.5 rounded-[6px] border-0 bg-transparent px-1.5 text-[13px] leading-4 text-(--taste-ink-soft) hover:text-white lg:hidden", FOCUS)}>
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Inbox
                  {unread("inbox") > 0 && (
                    <span className="text-(--taste-ink-faint)">
                      {unread("inbox")}
                      <span className="sr-only"> unread</span>
                    </span>
                  )}
                </button>
                <span className={cn(LABEL, "hidden text-(--taste-ink-faint) lg:block")}>{groupLabel}</span>
                <div className="flex items-center gap-2">
                  <span className={cn(LABEL, "mr-1 text-(--taste-ink-faint)")}>
                    {at + 1} of {seq.length}
                  </span>
                  <button type="button" aria-label="Previous message" disabled={!prev} onClick={() => prev && open(prev.id, { announce: true })} className={cn(GHOST_BTN, "w-8 px-0", FOCUS)}>
                    <ChevronUp className="size-4" aria-hidden="true" />
                  </button>
                  <button type="button" aria-label="Next message" disabled={!next} onClick={goNext} className={cn(GHOST_BTN, "w-8 px-0", FOCUS)}>
                    <ChevronDown className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div key={msg.id} className="v9-in mx-auto max-w-[840px] px-5 pb-20 pt-8 sm:px-8 lg:px-10 lg:pt-10">
                <h2
                  id="v11-subject"
                  ref={subject}
                  tabIndex={-1}
                  className={cn("m-0 font-normal tracking-[-0.01em] text-white outline-none", msg.id === "hello" ? "max-w-[18ch] text-[clamp(36px,4.2vw,56px)] leading-[1.02]" : "text-[clamp(30px,3vw,40px)] leading-[1.1]")}
                >
                  {msg.subject}
                </h2>
                <div className="mt-6 flex items-center gap-3 border-b border-white/8 pb-6">
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-[6px] bg-(--taste-paper) text-(--taste-ground)">
                    {msg.id === "hello" ? <Mark className="size-5" /> : <span className="text-[15px] leading-none">{msg.from[0]}</span>}
                  </span>
                  <p className="m-0 min-w-0 flex-1 text-[15px] leading-5 tracking-[-0.01em] text-white">
                    <span className="sr-only">From </span>
                    {msg.from}
                    <span className={cn(MONO, "block text-[11px] leading-[14px] text-(--taste-ink-faint)")}>to you</span>
                  </p>
                  <span className={cn(MONO, "text-xs leading-4 text-(--taste-ink-faint)")}>{msg.id === "hello" ? "Today" : msg.date}</span>
                </div>
                {body}
              </div>
            </div>
          </article>
        </main>
      </div>

      <p className="sr-only" aria-live="polite">
        {said}
      </p>
    </div>
  );
}
