import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { DISPLAY, FOCUS, LABEL, WRAP } from "@/components/portfolio/ui";
import { cn } from "@/lib/utils";

import { FidlePreview } from "./fidle-preview";
import { ConceptArt } from "./lab-art";
import { CONCEPTS, FIDLE, GARDEN, INDEX, LAB } from "./lab-copy";
import { Shell } from "./shell";

/** Static files are not prefixed by Next, so pictures need the Pages base path. */
const BASE = process.env.PAGES_BASE_PATH ?? "";

const CARD = "scroll-mt-4 overflow-hidden rounded-3xl";
const PILL = "rounded-full px-3 py-1.5 text-xs font-medium leading-none";
const ACTION = "mt-auto flex w-fit items-center gap-1.5 pt-2 text-[15px] font-medium leading-none text-white";

function Group({ id, title, note, children }: { id: string; title: string; note: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className={cn(WRAP, "pt-16 lg:pt-24")}>
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-grey-200 pb-4">
        <h2 id={id} className={cn("m-0 text-[28px] text-capital-black lg:text-[32px]", DISPLAY, "leading-none")}>
          {title}
        </h2>
        <p className={cn("m-0 text-sm", LABEL)}>{note}</p>
      </div>
      {children}
    </section>
  );
}

function BuildCard({ item, media, action }: { item: typeof FIDLE; media: ReactNode; action: ReactNode }) {
  return (
    <article id={item.id} className={cn(CARD, "flex flex-col bg-capital-purple text-white")}>
      <div className="relative h-[300px] lg:h-[400px]">{media}</div>
      <div className="flex flex-1 flex-col gap-4 p-6 lg:p-8">
        <p className="m-0 flex items-center justify-between gap-3">
          <span className={cn(PILL, "bg-brand-200 text-capital-purple")}>Built with AI</span>
          <span className="text-[13px] leading-none text-white/70">{item.when}</span>
        </p>
        <h3 className={cn("m-0 text-[28px] lg:text-[34px]", DISPLAY, "leading-[1.08]")}>{item.title}</h3>
        <p className="m-0 max-w-[46ch] text-[15px] leading-[1.5] text-white/80">{item.line}</p>
        {action}
      </div>
    </article>
  );
}

const ACTION_LINK = "rounded py-1.5 text-inherit no-underline outline-offset-4 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-white";

/** The Lab: the two things built with AI, then the four concepts. */
export function Lab() {
  return (
    <Shell current="/lab">
      <div className={cn(WRAP, "grid gap-10 pt-12 lg:grid-cols-2 lg:items-end lg:gap-14 lg:pt-20")}>
        <div>
          <p className={cn("m-0", LABEL, "text-sm text-grey-600")}>Lab</p>
          <h1 className={cn("m-0 mt-5 max-w-[12ch] text-[clamp(44px,6vw,84px)] text-capital-black", DISPLAY)}>{LAB.title}</h1>
          <p className="m-0 mt-5 text-lg leading-[1.5] text-grey-600">{LAB.line}</p>
        </div>
        <nav aria-label="In the Lab">
          <ul className="m-0 list-none border-t border-grey-200 p-0">
            {INDEX.map((item) => (
              <li key={item.id} className="border-b border-grey-200">
                <a href={`#${item.id}`} className={cn("group grid grid-cols-[1fr_auto_16px] items-center gap-4 rounded py-3.5 leading-none text-capital-black no-underline transition-colors hover:text-capital-purple sm:grid-cols-[1fr_110px_72px_16px]", FOCUS)}>
                  <span className="text-[17px] font-medium tracking-[-0.01em]">{item.title}</span>
                  <span className="text-[13px] text-grey-500 max-sm:hidden">{item.kind}</span>
                  <span className="text-[13px] text-grey-500">{item.when}</span>
                  <ArrowDown className="size-4 text-grey-500 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <Group id="built" title="Built with AI" note={LAB.builtNote}>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <BuildCard
            item={FIDLE}
            media={<FidlePreview />}
            action={
              <a href={FIDLE.href} target="_blank" rel="noreferrer" className={cn(ACTION, ACTION_LINK)}>
                Open fidle.app <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            }
          />
          <BuildCard
            item={GARDEN}
            media={
              // eslint-disable-next-line @next/next/no-img-element -- a static export: next/image would need a loader
              <img src={`${BASE}/home-v9/silicon-garden.webp`} alt="A tree of silver light growing from a silicon wafer" loading="lazy" className="absolute inset-0 size-full bg-[#111010] object-contain" />
            }
            action={
              <Link href={GARDEN.href} className={cn(ACTION, ACTION_LINK)}>
                Grow a tree <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
        </div>
      </Group>

      <Group id="concepts" title="Concepts" note={LAB.conceptsNote}>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {CONCEPTS.map((c) => (
            <article key={c.id} id={c.id} className={cn(CARD, "flex flex-col bg-grey-100")}>
              <div className="flex h-[320px] items-center justify-center bg-warm-200 p-6">
                <ConceptArt id={c.id} />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6 lg:p-8">
                <p className="m-0 flex items-center justify-between gap-3">
                  <span className={cn(PILL, "bg-white text-grey-600")}>{c.kind}</span>
                  <span className="text-[13px] leading-none text-grey-600">{c.when}</span>
                </p>
                <h3 className={cn("m-0 text-[28px] text-capital-black", DISPLAY, "leading-[1.1]")}>{c.title}</h3>
                <p className="m-0 max-w-[46ch] text-[15px] leading-[1.5] text-grey-600">{c.line}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="m-0 mt-6 max-w-[64ch] pb-24 text-[13px] leading-[1.5] text-grey-500 lg:pb-32">{LAB.conceptsLine}</p>
      </Group>
    </Shell>
  );
}
