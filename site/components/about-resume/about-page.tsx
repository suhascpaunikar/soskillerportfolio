import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { CopyEmail } from "@/components/home-v3/copy-email";
import { CartArt } from "@/components/portfolio/art";
import { Button, button } from "@/components/portfolio/button";
import { DISPLAY, FOCUS, LABEL, WRAP } from "@/components/portfolio/ui";
import { cn } from "@/lib/utils";

import { FilmArt, KitchenArt } from "./art";
import { ABOUT_PAGE, ACTS, CLOSING, LESSONS, type Act, type ActId } from "./copy";
import { PageShell } from "./page-shell";

const LOOK: Record<ActId, { bar: string; panel: string; art: ReactNode }> = {
  films: { bar: "bg-capital-black", panel: "bg-capital-black", art: <FilmArt /> },
  food: { bar: "bg-brand-300", panel: "bg-brand-200", art: <KitchenArt /> },
  design: { bar: "bg-capital-purple", panel: "bg-capital-purple", art: <CartArt /> },
};

/** The three careers as one line, each as wide as its time, each a step above the last. */
function Path() {
  return (
    <ol className="m-0 flex list-none gap-1.5 p-0">
      {ACTS.map((a, i) => (
        <li key={a.id} style={{ flexGrow: a.e - a.s }} className="min-w-0 basis-0">
          <a href={`#${a.id}`} className={cn("block rounded text-capital-black no-underline", FOCUS)}>
            <span aria-hidden="true" className="flex h-[42px] flex-col justify-end">
              <i style={{ "--rise": `${i * 14}px` } as CSSProperties} className={cn("mb-[var(--rise)] block h-3.5 rounded-full", LOOK[a.id].bar)} />
            </span>
            <span className="mt-3 block whitespace-nowrap text-[15px] font-medium leading-none tracking-[-0.01em] sm:text-[17px]">{a.short}</span>
            <span className="mt-1.5 block text-[13px] leading-[1.3] text-grey-500 max-sm:hidden">{a.dates}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function ActCard({ act }: { act: Act }) {
  const look = LOOK[act.id];
  return (
    <li id={act.id} className="grid scroll-mt-4 overflow-hidden rounded-3xl bg-grey-100 lg:grid-cols-2">
      <div aria-hidden="true" className={cn("flex min-h-[280px] items-center justify-center p-6 lg:min-h-[440px]", look.panel)}>
        {look.art}
      </div>
      <div className="flex flex-col p-6 sm:p-8 lg:p-12">
        <p className={cn("m-0 text-grey-600", LABEL, "text-sm text-grey-600")}>{act.dates}</p>
        <h2 className={cn("m-0 mt-4 text-[34px] lg:text-[48px]", DISPLAY, "leading-[1.05]")}>{act.title}</h2>
        <p className="m-0 mt-3 text-[15px] font-medium leading-[1.4]">{act.role}</p>
        <p className="m-0 mt-3 max-w-[46ch] text-[17px] leading-[1.5] text-grey-600">{act.line}</p>
        <div className="mt-8 border-t border-grey-300 pt-5 lg:mt-auto">
          <h3 className={cn("m-0", LABEL, "text-capital-purple")}>What it taught me</h3>
          <p className="m-0 mt-2 max-w-[34ch] text-xl leading-[1.35] tracking-[-0.01em] lg:text-2xl lg:leading-[1.3]">{act.taught}</p>
        </div>
      </div>
    </li>
  );
}

function Lessons() {
  return (
    <section aria-labelledby="lessons-title" className="bg-spring-wood">
      <div className={cn(WRAP, "grid gap-10 py-20 lg:grid-cols-[1fr_2fr] lg:py-28")}>
        <div>
          <p className={cn("m-0", LABEL, "text-sm text-grey-600")}>{LESSONS.label}</p>
          <h2 id="lessons-title" className={cn("m-0 mt-4 max-w-[12ch] text-[clamp(34px,3.6vw,48px)]", DISPLAY, "leading-[1.05]")}>
            {LESSONS.title}
          </h2>
        </div>
        <ul className="m-0 list-none border-t border-warm-200 p-0">
          {LESSONS.items.map((l) => (
            <li key={l.title} className="grid gap-x-8 gap-y-4 border-b border-warm-200 py-7 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <h3 className="m-0 text-[22px] font-medium leading-[1.25] tracking-[-0.015em]">{l.title}</h3>
                <p className="m-0 mt-2 text-[17px] leading-[1.5] text-grey-600">{l.body}</p>
              </div>
              <Link href={l.href} className={cn("group flex w-fit items-center gap-1.5 rounded py-1 text-[15px] font-medium leading-none text-capital-purple no-underline", FOCUS)}>
                {l.from} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** /about: three careers on one line, what each taught, and a way to get in touch. */
export function AboutPage() {
  return (
    <PageShell current="about">
      <section className={cn(WRAP, "pb-12 pt-12 lg:pb-16 lg:pt-20")}>
        <p className={cn("m-0", LABEL, "text-sm text-grey-600")}>{ABOUT_PAGE.label}</p>
        <h1 className={cn("m-0 mt-5 max-w-[15ch] text-[clamp(44px,7vw,96px)]", DISPLAY)}>{ABOUT_PAGE.title}</h1>
        <p className="m-0 mt-6 max-w-[42ch] text-lg leading-[1.5] text-grey-600 lg:text-xl">{ABOUT_PAGE.line}</p>
        <div className="mt-10 lg:mt-16">
          <Path />
        </div>
      </section>
      <ol className={cn(WRAP, "m-0 mx-auto flex list-none flex-col gap-4 pb-20 lg:pb-28")}>
        {ACTS.map((a) => (
          <ActCard key={a.id} act={a} />
        ))}
      </ol>
      <Lessons />
      <section aria-labelledby="closing-title" className={cn(WRAP, "py-16 lg:py-24")}>
        <div className="flex flex-col gap-8 rounded-[32px] bg-capital-purple p-6 text-white sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-14">
          <div>
            <h2 id="closing-title" className={cn("m-0 max-w-[14ch] text-[clamp(38px,5vw,72px)]", DISPLAY)}>
              {CLOSING.title}
            </h2>
            <p className="m-0 mt-5 text-lg leading-[1.5] text-white/80">{CLOSING.line}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <CopyEmail className={button("white")} />
            <Button href="/resume" tone="line-white" arrow>
              Résumé
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
