import type { CSSProperties } from "react";

import { TOTAL } from "@/lib/career";
import { FACTS, PLACES } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { Button } from "./button";
import { HeroVisual } from "./hero-visual";
import { DISPLAY, LABEL, WRAP } from "./ui";

/**
 * The product design years as one line: each place as wide as the time spent there.
 * On wider screens each place sits a step above the one before, after the steps in the SAHI mark.
 */
function Timeline() {
  const start = PLACES[0].s;
  return (
    <div className="border-t border-grey-200 pb-5 pt-4">
      <p className={cn("m-0", LABEL)}>Where I’ve worked</p>
      <ol className="m-0 mt-3 grid list-none grid-cols-2 gap-x-4 gap-y-5 p-0 sm:flex sm:gap-1.5">
        {PLACES.map((p, i) => (
          <li key={p.id} style={{ flexGrow: Math.min(p.e, TOTAL) - Math.max(p.s, start) }} className="min-w-0 sm:basis-0">
            <div aria-hidden="true" className="flex h-1.5 flex-col justify-end sm:h-[21px]">
              <i
                style={{ "--rise": `${i * 5}px` } as CSSProperties}
                className={cn(
                  "block h-1.5 rounded-full sm:mb-[var(--rise)]",
                  p.focus ? "bg-capital-purple" : p.id === "freelance" ? "bg-[repeating-linear-gradient(90deg,var(--color-grey-400)_0_6px,transparent_6px_10px)]" : "bg-grey-300",
                )}
              />
            </div>
            <p className="m-0 mt-3 truncate text-[17px] font-medium leading-none tracking-[-0.01em] text-capital-black">{p.name}</p>
            <p className="m-0 mt-1.5 truncate text-sm leading-[1.3] text-grey-600">{p.role}</p>
            <p className="m-0 mt-1 truncate text-[13px] leading-[1.3] text-grey-500">{p.dates}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Hero() {
  return (
    <section className={cn(WRAP, "flex min-h-[calc(100svh-72px)] flex-col")}>
      <div className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-14 lg:py-4">
        <div>
          <p className={cn("m-0 flex items-center gap-2.5", LABEL, "text-sm text-grey-600")}>
            <i aria-hidden="true" className="block size-2 rounded-full bg-brand-600" />
            Product designer · AI builder
          </p>
          <h1 className={cn("m-0 mt-5 max-w-[21ch] text-[clamp(32px,min(3.4vw,5.6svh),50px)] text-capital-black", DISPLAY, "leading-[1.06]")}>
            Hi, I’m Suhas. <span className="text-grey-500">A product designer with 4 years of experience, most recently at Lenskart.</span>
          </h1>
          <p className="m-0 mt-5 max-w-[46ch] text-lg leading-[1.5] text-grey-600 [@media(max-height:800px)]:mt-4">
            I’m also an AI builder. I design with AI at every step, and I ship tools of my own, like fidle.app, the shader editor that made the visual on this page.
          </p>
          <dl className="m-0 mt-6 grid max-w-[540px] grid-cols-2 gap-x-6 gap-y-4 border-t border-grey-200 pt-5 [@media(max-height:800px)]:mt-5 [@media(max-height:800px)]:pt-4">
            {FACTS.map((f) => (
              <div key={f.k}>
                <dt className={LABEL}>{f.k}</dt>
                <dd className="m-0 mt-1.5 flex items-center gap-2 text-[15px] leading-[1.35] text-capital-black">
                  {f.k === "Status" && <i aria-hidden="true" className="block size-2 shrink-0 rounded-full bg-market-up" />}
                  {f.v}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-2 [@media(max-height:800px)]:mt-5">
            <Button href="#work" tone="purple" arrow>
              See the work
            </Button>
            <Button href="/resume" tone="soft">
              Résumé
            </Button>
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
