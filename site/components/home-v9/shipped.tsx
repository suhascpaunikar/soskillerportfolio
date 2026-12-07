"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";

import { cn } from "@/lib/utils";

import { CaseArt } from "./case-art";
import { CASES, type CaseId } from "./data";
import { FOCUS, MONO, PAPER_BTN } from "./ui";

/** A small sticker for the closed folders: holographic paper with a line icon per project. */
function Sticker({ id }: { id: CaseId }) {
  const icon: Record<CaseId, string> = {
    pickup: "M5 7h10l-1 9H6zM8 7a2 2 0 0 1 4 0",
    cashback: "M10 4.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM10 7v6M8.2 8.3h2.6a1.2 1.2 0 0 1 0 2.4H9.2a1.2 1.2 0 0 0 0 2.4h2.6",
    measure: "M3.5 10.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0zM11.5 10.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0zM8.5 10c.9-.8 2.1-.8 3 0",
    pos: "M6.5 4h7v12h-7zM8.5 13h3M8.5 6.5h3v3h-3z",
  };
  return (
    <span aria-hidden="true" className="absolute left-1/2 top-[17px] grid size-6 -translate-x-1/2 place-items-center rounded-full bg-[conic-gradient(from_200deg,#fde6f7,#c9d4ff,#e3fff4,#fff3d6,#fde6f7)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4),0_1px_2px_rgba(0,0,0,0.5)]">
      <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="#000042" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d={icon[id]} />
      </svg>
    </span>
  );
}

/**
 * Shipped: four folders on the left and the open one's outcomes on the right, after the wireframe.
 * The folders are tabs: click one, or use the arrow keys, Home and End. The open folder's paper label
 * rises out of it.
 */
export function Shipped({ className }: { className?: string }) {
  const [open, setOpen] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const c = CASES[open];

  const select = (i: number) => {
    const next = (i + CASES.length) % CASES.length;
    setOpen(next);
    tabs.current[next]?.focus();
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, number> = { ArrowDown: open + 1, ArrowRight: open + 1, ArrowUp: open - 1, ArrowLeft: open - 1, Home: 0, End: CASES.length - 1 };
    if (e.key in moves) {
      e.preventDefault();
      select(moves[e.key]);
    }
  };

  return (
    <div className={cn("grid gap-x-[77px] gap-y-6 lg:grid-cols-[180px_minmax(0,1fr)]", className)}>
      <div role="tablist" aria-label="Shipped work" className="no-scrollbar -mx-5 flex items-end gap-3 overflow-x-auto px-5 pt-8 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:items-stretch lg:overflow-visible lg:px-0 lg:pt-0">
        {CASES.map((k, i) => {
          const active = i === open;
          return (
            <button
              key={k.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`v9-tab-${k.id}`}
              aria-selected={active}
              aria-controls={`v9-panel-${k.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setOpen(i)}
              onKeyDown={onKey}
              className={cn("group relative block w-[180px] shrink-0 cursor-pointer rounded-[3px] border-0 bg-transparent p-0 text-left transition-[margin] duration-300 ease-(--taste-ease)", active ? "lg:mt-8" : "lg:mt-0", FOCUS)}
            >
              <span
                aria-hidden="true"
                className={cn(
                  MONO,
                  "absolute left-2.5 top-0 h-[45px] w-[160px] bg-(--taste-paper) px-1.5 pt-1 text-xs leading-[14px] text-(--taste-ground) transition-transform duration-300 ease-(--taste-ease) [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]",
                  active ? "-translate-y-8" : "translate-y-0",
                )}
              >
                {k.tab}
              </span>
              <span
                className={cn(
                  "relative block h-[97px] rounded-[2.4px] shadow-[0.6px_1.8px_1.2px_rgba(0,0,0,0.75)] transition-[translate,background] duration-150",
                  active ? "bg-[linear-gradient(#3b3b44,#26263f)]" : "bg-[linear-gradient(#34343a,#22223c)] group-hover:-translate-y-0.5",
                )}
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[29px] rounded-t-[2.4px] bg-[#2b2c3b] shadow-[0_0.5px_0_rgba(255,255,255,0.17)] [clip-path:polygon(0_0,100%_0,97%_100%,3%_100%)]" />
                <span aria-hidden="true" className="absolute inset-x-px bottom-px top-[26px] border-t-[0.5px] border-[#424248]" />
                {!active && <Sticker id={k.id} />}
                <span className="sr-only">{k.title}</span>
                <span aria-hidden="true" className={cn("absolute bottom-0.5 right-1 font-mono text-lg leading-[18px] tracking-[-0.04em]", active ? "text-white" : "text-white/70 group-hover:text-white")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`v9-panel-${c.id}`} aria-labelledby={`v9-tab-${c.id}`} tabIndex={0} className={cn("min-w-0 bg-(--taste-panel) pt-7", FOCUS)}>
        <div key={c.id} className="v9-in">
          <div className="flex flex-wrap items-start justify-between gap-4 px-5 sm:px-[31px]">
            <h3 className="m-0 text-[clamp(26px,2.6vw,32px)] font-normal leading-[1.1] tracking-[-0.01em] text-white">{c.title}</h3>
            {c.href ? (
              <Link href={c.href} className={cn(PAPER_BTN, FOCUS)}>
                Read the case study →
              </Link>
            ) : (
              <span className={cn(MONO, "pt-2 text-xs text-(--taste-ink-faint)")}>Case study soon</span>
            )}
          </div>
          <div className="mx-5 mt-8 h-px bg-[#11100f] sm:mx-[31px]" />
          <dl className="m-0 mt-8 grid gap-x-6 gap-y-8 px-5 sm:grid-cols-2 sm:px-[31px]">
            {c.items.map((it) => (
              <div key={it.k} className="flex flex-col gap-2.5">
                <dt className={cn(MONO, "text-base leading-[1.1] text-white")}>{it.k}</dt>
                <dd className="m-0 max-w-[300px] text-base leading-[1.32] text-(--taste-ink-soft)">{it.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 pl-5 sm:pl-[31px]">
            <CaseArt id={c.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
