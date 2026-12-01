import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { measurements, pickup } from "@/lib/case-studies";
import type { Concept } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { CartArt, MarkerArt } from "./art";
import { CASES, CONCEPTS, MORE_AT_LENSKART, WORK } from "./copy";
import { DISPLAY, FOCUS, LABEL, WRAP } from "./ui";

export function SectionHead({ index, label, title, id, tone = "light" }: { index: string; label: string; title: string; id?: string; tone?: "light" | "warm" }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_2fr]">
      <p className={cn("m-0 flex gap-3 text-sm", LABEL, tone === "warm" && "text-grey-600")}>
        <span className="text-capital-purple">{index}</span>
        {label}
      </p>
      <h2 id={id} className={cn("m-0 max-w-[20ch] text-[clamp(34px,4.4vw,60px)] text-capital-black", DISPLAY, "leading-[1.04]")}>
        {title}
      </h2>
    </div>
  );
}

function Sub({ children, note }: { children: ReactNode; note?: string }) {
  return (
    <div className="mt-16 flex flex-wrap items-baseline justify-between gap-3 border-b border-grey-200 pb-4 lg:mt-24">
      <h3 className={cn("m-0 text-[28px] text-capital-black lg:text-[32px]", DISPLAY, "leading-none")}>{children}</h3>
      {note && <p className={cn("m-0 text-sm", LABEL)}>{note}</p>}
    </div>
  );
}

function CaseCard({ study, copy, art, tint }: { study: typeof pickup; copy: (typeof CASES)["pickup"]; art: ReactNode; tint: string }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl bg-grey-100">
      <div className={cn("relative flex min-h-[300px] items-center justify-center p-6 lg:min-h-[360px]", tint)}>{art}</div>
      <div className="flex flex-1 flex-col items-start gap-5 p-6 lg:p-8">
        <p className={cn("m-0 flex w-full flex-wrap justify-between gap-2", LABEL)}>
          <span>{copy.meta}</span>
          <span className="whitespace-pre">{copy.tags}</span>
        </p>
        <h4 className={cn("m-0 text-[28px] text-capital-black lg:text-[34px]", DISPLAY, "leading-[1.08]")}>
          <Link href={`/work/${study.slug}`} className="rounded text-inherit no-underline outline-offset-4 after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-2 focus-visible:outline-capital-purple">
            {copy.title}
          </Link>
        </h4>
        <dl className="m-0 grid w-full gap-2.5 text-[15px] leading-[1.45]">
          {(
            [
              ["Role", copy.role],
              ["Challenge", copy.challenge],
              ["Impact", copy.impact],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className="grid grid-cols-[88px_1fr] gap-3">
              <dt className="text-grey-500">{k}</dt>
              <dd className="m-0 text-grey-700">{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="m-0 flex list-none flex-wrap gap-x-8 gap-y-3 p-0 pt-1">
          {study.stats.map((s) => (
            <li key={s.value}>
              <p className="m-0 text-[22px] font-medium leading-none tracking-[-0.02em] text-capital-purple">{s.value}</p>
              <p className="m-0 mt-1.5 max-w-[18ch] text-[13px] leading-[1.3] text-grey-500">{s.label}</p>
            </li>
          ))}
        </ul>
        <span className="mt-auto flex items-center gap-1.5 pt-2 text-[15px] font-medium leading-none text-capital-purple">
          Read the case study <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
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
        <span className={cn("rounded-full px-3 py-1.5 text-xs font-medium leading-none", built ? "bg-brand-200 text-capital-purple" : "bg-white text-grey-600")}>{c.kind}</span>
        <span className={cn("text-[13px] leading-none", built ? "text-white/60" : "text-grey-500")}>{c.when}</span>
      </div>
      <div className="mt-auto">
        <h4 className={cn("m-0 flex items-start justify-between gap-3 text-[26px]", DISPLAY, "leading-[1.1]", built ? "text-white" : "text-capital-black")}>
          {c.title}
          {c.external ? <ArrowUpRight className="mt-1 size-5 shrink-0 opacity-60" aria-hidden="true" /> : <ArrowRight className="mt-1 size-5 shrink-0 opacity-60 transition-transform group-hover:translate-x-1" aria-hidden="true" />}
        </h4>
        <p className={cn("m-0 mt-3 text-[15px] leading-[1.5]", built ? "text-white/75" : "text-grey-600")}>{c.line}</p>
      </div>
    </>
  );
  const box = cn("group flex min-h-[240px] flex-col gap-10 rounded-3xl p-6 no-underline transition-colors", built ? "bg-capital-purple hover:bg-brand-800" : "bg-grey-100 hover:bg-grey-200", FOCUS);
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
      <SectionHead index="01" label="Work" id="work-title" title={WORK.title} />

      <Sub note={WORK.lenskartNote}>At Lenskart</Sub>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <CaseCard study={pickup} copy={CASES.pickup} art={<CartArt />} tint="bg-capital-purple" />
        <CaseCard study={measurements} copy={CASES.measurements} art={<MarkerArt />} tint="bg-capital-black" />
      </div>
      <ul className="m-0 mt-4 grid list-none gap-4 p-0 sm:grid-cols-2">
        {MORE_AT_LENSKART.map((m) => (
          <li key={m.id} className="flex flex-col gap-3 rounded-3xl bg-grey-100 p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h4 className={cn("m-0 text-2xl text-capital-black", DISPLAY, "leading-[1.15]")}>{m.title}</h4>
              <span className="shrink-0 text-[13px] leading-none text-grey-500">{m.when}</span>
            </div>
            <p className="m-0 text-[15px] leading-[1.5] text-grey-600">{m.line}</p>
            <p className="m-0 mt-auto w-fit rounded-full bg-white px-3 py-1.5 text-xs font-medium leading-none text-grey-500">Case study soon</p>
          </li>
        ))}
      </ul>

      <Sub note={WORK.conceptsNote}>Concepts</Sub>
      <div id="concepts" className="mt-8 grid scroll-mt-8 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CONCEPTS.map((c) => (
          <ConceptCard key={c.id} c={c} />
        ))}
      </div>
    </section>
  );
}
