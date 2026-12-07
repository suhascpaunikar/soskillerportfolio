import Link from "next/link";

import { HERO } from "@/components/home-v9/data";
import { FOCUS, GHOST_BTN, Mark, MONO, PAPER_BTN } from "@/components/home-v9/ui";
import { EMAIL } from "@/lib/career";
import { cn } from "@/lib/utils";

import { STATUS } from "./data";
import { SideNav } from "./side-nav";

/**
 * The side column: name and links at the top, the intro in the middle, a status card at the foot.
 * On wide screens tall enough to hold it, it stays put while the index scrolls beside it.
 */
export function Sidebar() {
  return (
    <header className="flex flex-col px-5 pb-14 pt-6 sm:px-8 lg:min-h-dvh lg:px-10 lg:pb-8 lg:tall:sticky lg:tall:top-0 lg:tall:h-dvh">
      <p className={cn(MONO, "m-0 flex items-center gap-2.5 text-sm leading-4 text-white")}>
        <Mark className="size-5 shrink-0" />
        Suhas Paunikar
      </p>
      <SideNav className="mt-5" />

      <div className="mt-16 lg:mt-auto lg:pt-12">
        <h1 className="m-0 max-w-[15ch] text-[clamp(36px,3vw,44px)] font-normal leading-[1.04] tracking-[-0.01em] text-white">{HERO.title}</h1>
        <p className="m-0 mt-5 max-w-[46ch] text-base leading-[21px] tracking-[-0.01em] text-(--taste-ink-soft)">{HERO.line}</p>
        <div className="mt-7 flex flex-wrap gap-2">
          <a href={`mailto:${EMAIL}`} className={cn(PAPER_BTN, FOCUS)}>
            Email me →
          </a>
          <Link href="/resume" className={cn(GHOST_BTN, FOCUS)}>
            Résumé
          </Link>
        </div>
      </div>

      <section aria-labelledby="v10-status" className="mt-12 bg-(--taste-panel) px-5 pb-1 pt-4 lg:mt-auto lg:pt-4">
        <h2 id="v10-status" className={cn(MONO, "m-0 text-[11px] font-normal leading-[14px] text-(--taste-ink-soft)")}>
          Status
        </h2>
        <dl className="m-0 mt-3 border-t border-white/8">
          {STATUS.map((r) => (
            <div key={r.k} className="flex items-center justify-between gap-4 border-b border-white/8 py-3 last:border-0">
              <dt className={cn(MONO, "shrink-0 text-[13px] leading-4 text-white")}>{r.k}</dt>
              <dd className="m-0 flex items-center gap-2 text-right text-[13px] leading-[17px] tracking-[-0.01em] text-(--taste-ink-soft)">
                {r.on && <i aria-hidden="true" className="block size-[7px] shrink-0 rounded-full bg-(--taste-accent)" />}
                {r.v}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </header>
  );
}
