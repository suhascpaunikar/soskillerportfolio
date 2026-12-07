import { MapPin, Smile, Store, Timer, Undo2, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";

import { CaseArt } from "@/components/home-v9/case-art";
import { CASES, type CaseId, type ShippedCase } from "@/components/home-v9/data";
import { FOCUS, MONO, PAPER_BTN } from "@/components/home-v9/ui";
import { cn } from "@/lib/utils";

import { Band } from "./band";
import { Builds } from "./builds";
import { STUDIES, WORK } from "./data";
import { SectionTop } from "./section-top";
import { Sidebar } from "./sidebar";
import { WorkIndex } from "./work-index";

/** One small line icon per headline number, in the order the case study lists them. */
const ICONS: Partial<Record<CaseId, LucideIcon[]>> = {
  pickup: [Store, Undo2, Smile],
  measure: [Timer, Users, MapPin],
};

/** The open row: the study's lede and numbers (or what was owned), the picture, and the way in. */
function CaseBody({ c }: { c: ShippedCase }) {
  const study = STUDIES[c.id];
  const icons = ICONS[c.id] ?? [];
  return (
    <div className="pb-10 sm:pl-[52px]">
      {study ? (
        <>
          <p className="m-0 max-w-[58ch] text-base leading-[21px] tracking-[-0.01em] text-(--taste-ink-soft)">{study.lede}</p>
          {/* Stat tiles after the taste: a paper icon, the number, and what it counts. */}
          <ul className="m-0 mt-6 grid list-none gap-1.5 p-0 sm:grid-cols-3">
            {study.stats.map((s, i) => {
              const Icon = icons[i];
              return (
                <li key={s.label} className={cn("flex flex-col gap-6 p-4 sm:gap-9", i === 1 ? "bg-(--taste-panel-warm)" : "bg-(--taste-panel)")}>
                  {Icon && (
                    <span aria-hidden="true" className="grid size-[26px] place-items-center rounded-[4px] bg-(--taste-paper)">
                      <Icon className="size-3.5 text-(--taste-ground)" strokeWidth={1.6} />
                    </span>
                  )}
                  <p className="m-0">
                    <span className="block whitespace-nowrap text-2xl leading-[26px] tracking-[-0.01em] text-white">{s.value}</span>
                    <span className="mt-1.5 block text-[13px] leading-[17px] tracking-[-0.01em] text-(--taste-ink-soft)">{s.label}</span>
                  </p>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <dl className="m-0 grid gap-x-6 gap-y-5 sm:grid-cols-3">
          {c.items.map((it) => (
            <div key={it.k}>
              <dt className={cn(MONO, "text-[13px] leading-4 text-white")}>{it.k}</dt>
              <dd className="m-0 mt-2 max-w-[30ch] text-sm leading-[18px] tracking-[-0.01em] text-(--taste-ink-soft)">{it.v}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="-mx-5 mt-6 sm:-mr-8 sm:ml-0 lg:-mr-12 xl:-mr-16">
        <CaseArt id={c.id} />
      </div>
      <div className="mt-6">
        {c.href ? (
          <Link href={c.href} className={cn(PAPER_BTN, FOCUS)}>
            Read the case study →
          </Link>
        ) : (
          <span className={cn(MONO, "text-xs leading-4 text-(--taste-ink-faint)")}>Case study soon</span>
        )}
      </div>
    </div>
  );
}

/**
 * Version 10: the index. The same words as V9 in another layout, still in the agentmail taste.
 * A side column holds the intro and stays put on wide screens; beside it, shipped work is a
 * numbered list whose rows open in place, then the builds in two columns, then one orange band.
 */
export function HomeV10() {
  const items = CASES.map((c) => ({ id: c.id, title: c.title, meta: `${c.company} · ${c.when}`, body: <CaseBody c={c} /> }));
  return (
    <div className="v10 min-h-dvh bg-(--taste-ground) font-figtree text-white antialiased [color-scheme:dark]">
      <a href="#main" className="sr-only rounded-[6px] bg-(--taste-paper) px-3 py-2 text-(--taste-ground) focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">
        Skip to content
      </a>
      <div className="mx-auto max-w-[1440px] lg:grid lg:grid-cols-[400px_minmax(0,1fr)] xl:grid-cols-[440px_minmax(0,1fr)]">
        <Sidebar />
        <main id="main" className="min-w-0 border-t border-white/8 px-5 pb-28 pt-6 sm:px-8 lg:border-l lg:border-t-0 lg:px-12 xl:px-16">
          <section id="work" aria-labelledby="v10-work-title" className="scroll-mt-6">
            <SectionTop id="v10-work-title" label={WORK.label} count={CASES.length} intro={WORK.intro} />
            <div className="mt-12 sm:mt-16">
              <WorkIndex items={items} />
            </div>
          </section>
          <Builds start={CASES.length + 1} />
        </main>
      </div>
      <Band />
    </div>
  );
}
