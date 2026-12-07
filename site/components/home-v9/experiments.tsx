"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { BuildArt } from "./build-art";
import { BUILDS, EXPERIMENTS } from "./data";
import { Divider, FOCUS, GHOST_BTN, SectionHead, WRAP } from "./ui";

/**
 * Experiments: a row of cards that starts on the page's column and runs off the right edge, as on the
 * wireframe. It scrolls sideways (trackpad, touch, or the arrows); each card snaps to the column.
 */
export function Experiments() {
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    const frame = requestAnimationFrame(update);
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const card = el.querySelector("li");
    const by = card ? card.getBoundingClientRect().width + 20 : 400;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * by, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <section id="experiments" aria-labelledby="experiments-title" className="scroll-mt-6 pt-20">
      <div className={WRAP}>
        <SectionHead id="experiments-title" title={EXPERIMENTS.title} intro={EXPERIMENTS.intro}>
          <div className="mt-6 flex gap-2">
            <button type="button" aria-label="Previous experiments" disabled={edge.start} onClick={() => step(-1)} className={cn(GHOST_BTN, "w-8 px-0", FOCUS)}>
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next experiments" disabled={edge.end} onClick={() => step(1)} className={cn(GHOST_BTN, "w-8 px-0", FOCUS)}>
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </SectionHead>
      </div>

      <ul
        ref={row}
        aria-label="Experiments"
        className="no-scrollbar m-0 mt-[78px] flex list-none snap-x snap-mandatory gap-5 overflow-x-auto p-0 px-5 scroll-px-5 sm:px-8 sm:scroll-px-8 lg:px-[max(1.25rem,calc((100%-1200px)/2))] lg:scroll-px-[max(1.25rem,calc((100%-1200px)/2))]"
      >
        {BUILDS.map((b) => {
          const inner = (
            <>
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[radial-gradient(120%_90%_at_50%_0%,#171b26_0%,#111010_70%)]">
                <i aria-hidden="true" className="absolute inset-0 block bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[24px_24px]" />
                <i aria-hidden="true" className="absolute inset-0 block bg-[radial-gradient(120%_90%_at_50%_0%,rgba(20,84,237,0.3)_0%,transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <div className={b.id === "garden" ? "absolute inset-0" : "relative"}>
                  <BuildArt id={b.id} />
                </div>
              </div>
              <div className="border-t border-white/8 px-5 pb-5 pt-[18px]">
                <h3 className="m-0 flex items-start justify-between gap-3 text-xl font-normal leading-[1.2] tracking-[-0.01em] text-white">
                  {b.title}
                  {b.external ? <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-white/50" aria-hidden="true" /> : <ArrowRight className="mt-0.5 size-4 shrink-0 text-white/50 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
                </h3>
                <p className="m-0 mt-2 text-sm leading-[18px] text-(--taste-ink-soft)">{b.line}</p>
              </div>
            </>
          );
          const card = cn("group flex h-[485px] w-[min(387px,82vw)] flex-col overflow-hidden border border-white/8 bg-(--taste-ground) no-underline transition-colors duration-150 hover:border-white/16", FOCUS);
          return (
            <li key={b.id} className="shrink-0 snap-start">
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

      <div className={WRAP}>
        <Divider className="mt-20" />
      </div>
    </section>
  );
}
