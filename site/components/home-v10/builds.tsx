import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { BuildArt } from "@/components/home-v9/build-art";
import { BUILDS } from "@/components/home-v9/data";
import { FOCUS } from "@/components/home-v9/ui";
import { cn } from "@/lib/utils";

import { BUILDS_HEAD } from "./data";
import { SectionTop } from "./section-top";

/** The six builds in two columns, numbered on from the shipped work (05 to 10). */
export function Builds({ start }: { start: number }) {
  return (
    <section id="builds" aria-labelledby="v10-builds-title" className="scroll-mt-6 pt-24 sm:pt-28">
      <SectionTop id="v10-builds-title" label={BUILDS_HEAD.label} count={BUILDS.length} intro={BUILDS_HEAD.intro} />
      <ul className="m-0 mt-12 grid list-none gap-x-6 gap-y-12 p-0 sm:grid-cols-2">
        {BUILDS.map((b, i) => {
          const inner = (
            <>
              <div className="relative flex h-[300px] items-center justify-center overflow-hidden border border-white/8 bg-[radial-gradient(120%_90%_at_50%_0%,#171b26_0%,#111010_70%)] transition-colors duration-150 group-hover:border-white/16 sm:h-[340px]">
                <i aria-hidden="true" className="absolute inset-0 block bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[24px_24px]" />
                <i aria-hidden="true" className="absolute inset-0 block bg-[radial-gradient(120%_90%_at_50%_0%,rgba(20,84,237,0.3)_0%,transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <div className={b.id === "garden" ? "absolute inset-0" : "relative"}>
                  <BuildArt id={b.id} />
                </div>
              </div>
              <div className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-baseline gap-x-3 pt-4 sm:grid-cols-[40px_minmax(0,1fr)_auto]">
                <span className="font-mono text-sm leading-none tracking-[-0.01em] text-(--taste-ink-faint)">{String(start + i).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <h3 className="m-0 text-xl font-normal leading-6 tracking-[-0.01em] text-white">{b.title}</h3>
                  <p className="m-0 mt-1.5 text-sm leading-[18px] text-(--taste-ink-soft)">{b.line}</p>
                </span>
                {b.external ? (
                  <ArrowUpRight className="size-4 self-start text-white/50" aria-hidden="true" />
                ) : (
                  <ArrowRight className="size-4 self-start text-white/50 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
                )}
              </div>
            </>
          );
          const card = cn("group block rounded-[2px] no-underline", FOCUS);
          return (
            <li key={b.id}>
              {b.external ? (
                <a href={b.href} target="_blank" rel="noreferrer" className={card}>
                  {inner}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <Link href={b.href} className={card}>
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
