import { ArrowRight } from "lucide-react";

import { Btn } from "@/components/home/ui";
import { TOTAL } from "@/lib/career";
import { FACTS, PLACES } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { HeroVisual } from "./hero-visual";
import { DISPLAY, MONO, WRAP } from "./ui";

/** The product design years as one line: each place as wide as the time spent there. */
function Timeline() {
  const start = PLACES[0].s;
  return (
    <div className="border-t border-ink/15 pb-5 pt-4">
      <p className={cn("m-0 text-ink/55", MONO)}>Where I’ve worked</p>
      <ol className="m-0 mt-3 grid list-none grid-cols-2 gap-x-4 gap-y-5 p-0 sm:flex sm:gap-1.5">
        {PLACES.map((p) => (
          <li key={p.id} style={{ flexGrow: Math.min(p.e, TOTAL) - Math.max(p.s, start) }} className="min-w-0 sm:basis-0">
            <i aria-hidden="true" className={cn("block h-1.5 rounded-full", p.focus ? "bg-flame" : p.id === "freelance" ? "bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_6px,transparent_6px_10px)] opacity-40" : "bg-ink/25")} />
            <p className="m-0 mt-3 truncate text-lg font-medium leading-none tracking-[-0.02em] text-ink">{p.name}</p>
            <p className="m-0 mt-1.5 truncate text-sm leading-[1.3] text-ink/60">{p.role}</p>
            <p className={cn("m-0 mt-1.5 truncate text-ink/45", MONO, "text-[11px]")}>{p.dates}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Hero() {
  return (
    <section className={cn(WRAP, "flex min-h-[calc(100svh-72px)] flex-col")}>
      <div className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-14 lg:py-6">
        <div>
          <p className={cn("m-0 flex items-center gap-2.5 text-ink/60", MONO)}>
            <i aria-hidden="true" className="block size-2 rounded-full bg-flame" />
            Product designer · AI builder
          </p>
          <h1 className={cn("m-0 mt-6 max-w-[21ch] text-[clamp(34px,3.4vw,50px)] text-ink", DISPLAY, "leading-[1.04]")}>
            Hi, I’m Suhas. <span className="text-ink/45">A product designer with 4 years of experience, most recently at Lenskart.</span>
          </h1>
          <p className="m-0 mt-5 max-w-[46ch] text-lg leading-[1.45] text-ink/75">
            I’m also an AI builder. I design with AI at every step, and I ship tools of my own, like fidle.app, the shader editor that made the visual on this page.
          </p>
          <dl className="m-0 mt-7 grid max-w-[540px] grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/15 pt-5">
            {FACTS.map((f) => (
              <div key={f.k}>
                <dt className={cn("text-ink/50", MONO, "text-[11px]")}>{f.k}</dt>
                <dd className="m-0 mt-1.5 text-[15px] leading-[1.35] text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap gap-2">
            <Btn href="#work" tone="ink" className="h-10 px-4">
              See the work <ArrowRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Btn>
            <Btn href="/resume" tone="ghost-ink" className="h-10 px-4">
              Résumé
            </Btn>
          </div>
        </div>
        <div className="h-[min(600px,calc(100svh-260px))] min-h-[420px] lg:h-[min(580px,calc(100svh-330px))] lg:min-h-[400px]">
          <HeroVisual />
        </div>
      </div>
      <Timeline />
    </section>
  );
}
