import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { CartArt, MarkerArt } from "@/components/home/work";
import { measurements, pickup } from "@/lib/case-studies";
import { CONCEPTS, MORE_AT_LENSKART, type Concept } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { DISPLAY, FOCUS, MONO, WRAP } from "./ui";

export function SectionHead({ index, label, title, id }: { index: string; label: string; title: string; id?: string }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_2fr]">
      <p className={cn("m-0 text-ink/55", MONO)}>
        {index} — {label}
      </p>
      <h2 id={id} className={cn("m-0 max-w-[20ch] text-[clamp(34px,4.4vw,60px)] text-ink", DISPLAY, "leading-[1.02]")}>
        {title}
      </h2>
    </div>
  );
}

function Sub({ children, note }: { children: ReactNode; note?: string }) {
  return (
    <div className="mt-16 flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/15 pb-4 lg:mt-24">
      <h3 className="m-0 text-2xl font-medium leading-none tracking-[-0.02em] text-ink">{children}</h3>
      {note && <p className={cn("m-0 text-ink/50", MONO)}>{note}</p>}
    </div>
  );
}

function CaseCard({ study, art, tint }: { study: typeof pickup; art: ReactNode; tint: string }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-ink text-white">
      <div className={cn("grain grain-light relative flex min-h-[300px] items-center justify-center p-6 lg:min-h-[360px]", tint)}>
        <div className="relative z-10 flex w-full justify-center">{art}</div>
      </div>
      <div className="flex flex-1 flex-col items-start gap-5 p-6 lg:p-8">
        <p className={cn("m-0 text-white/60", MONO)}>Case study · {study.facts[0].value.split(":")[0]}</p>
        <h4 className="m-0 text-[28px] font-normal leading-[1.08] tracking-[-0.02em] lg:text-[34px]">
          <Link href={`/work/${study.slug}`} className="rounded text-inherit no-underline outline-offset-4 after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-white">
            {study.title}
          </Link>
        </h4>
        <p className="m-0 max-w-[48ch] text-base leading-[1.45] text-white/70">{study.lede}</p>
        <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-3 p-0 pt-1">
          {study.stats.map((s) => (
            <li key={s.value}>
              <p className="m-0 text-xl leading-none tracking-[-0.02em]">{s.value}</p>
              <p className="m-0 mt-1.5 max-w-[18ch] text-[13px] leading-[1.3] text-white/55">{s.label}</p>
            </li>
          ))}
        </ul>
        <span className={cn("mt-auto flex items-center gap-1.5 pt-2 text-white/70 group-hover:text-white", MONO)}>
          Read the case study <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

function ConceptCard({ c }: { c: Concept }) {
  const built = c.kind === "Built with AI";
  const inner = (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className={cn("rounded-full px-2.5 py-1.5", MONO, "text-[11px]", built ? "bg-flame text-ink" : "border border-ink/25 text-ink/65")}>{c.kind}</span>
        <span className={cn(MONO, "text-[11px]", built ? "text-white/50" : "text-ink/45")}>{c.when}</span>
      </div>
      <div className="mt-auto">
        <h4 className={cn("m-0 flex items-start justify-between gap-3 text-2xl font-normal leading-[1.1] tracking-[-0.02em]", built ? "text-white" : "text-ink")}>
          {c.title}
          {c.external ? <ArrowUpRight className="mt-1 size-5 shrink-0 opacity-60" aria-hidden="true" /> : <ArrowRight className="mt-1 size-5 shrink-0 opacity-60 transition-transform group-hover:translate-x-1" aria-hidden="true" />}
        </h4>
        <p className={cn("m-0 mt-3 text-[15px] leading-[1.45]", built ? "text-white/65" : "text-ink/65")}>{c.line}</p>
      </div>
    </>
  );
  const box = cn("group flex min-h-[240px] flex-col gap-10 rounded-2xl p-5 no-underline transition-colors", built ? "bg-ink hover:bg-[#262422]" : "bg-white/55 ring-1 ring-ink/10 hover:bg-white/90", FOCUS);
  return c.external ? (
    <a href={c.href} target="_blank" rel="noreferrer" className={box}>
      {inner}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : (
    <Link href={c.href} className={box}>
      {inner}
    </Link>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className={cn(WRAP, "scroll-mt-4 py-24 lg:py-32")}>
      <SectionHead index="01" label="Work" id="work-title" title="Products I shipped at Lenskart, and the concepts I made along the way." />

      <Sub note="Product designer · Feb 2024 – Mar 2026">At Lenskart</Sub>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <CaseCard study={pickup} art={<CartArt />} tint="bg-stone" />
        <CaseCard study={measurements} art={<MarkerArt />} tint="bg-[#55524f]" />
      </div>
      <ul className="m-0 mt-4 grid list-none gap-4 p-0 sm:grid-cols-2">
        {MORE_AT_LENSKART.map((m) => (
          <li key={m.id} className="flex flex-col gap-3 rounded-2xl bg-white/55 p-5 ring-1 ring-ink/10">
            <div className="flex items-baseline justify-between gap-3">
              <h4 className="m-0 text-xl font-medium leading-[1.15] tracking-[-0.02em] text-ink">{m.title}</h4>
              <span className={cn("shrink-0 text-ink/45", MONO, "text-[11px]")}>{m.when}</span>
            </div>
            <p className="m-0 text-[15px] leading-[1.45] text-ink/65">{m.line}</p>
            <p className="m-0 mt-auto font-serif text-lg italic text-ink/45">Case study soon</p>
          </li>
        ))}
      </ul>

      <Sub note="Concepts and things I built with AI">Concepts</Sub>
      <div id="concepts" className="mt-8 grid scroll-mt-8 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CONCEPTS.map((c) => (
          <ConceptCard key={c.id} c={c} />
        ))}
      </div>
    </section>
  );
}
