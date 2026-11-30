"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import { VISUALS, type VisualId } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { FOCUS, MONO } from "./ui";

const KEY = "portfolio:hero-visual";

/**
 * The grey fidle visual beside the introduction, with a switch between the three variations.
 * The choice is remembered per visitor; ?visual=contour (or metal, halftone) in the address picks one directly.
 */
export function HeroVisual() {
  const [id, setId] = useState<VisualId>("metal");

  useEffect(() => {
    let next: string | null = null;
    try {
      next = new URLSearchParams(window.location.search).get("visual") ?? window.localStorage.getItem(KEY);
    } catch {
      next = null;
    }
    const found = VISUALS.find((v) => v.id === next);
    // Reading the saved choice has to wait until after hydration; the server always renders the first visual.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (found) setId(found.id);
  }, []);

  const choose = (next: VisualId) => {
    setId(next);
    try {
      window.localStorage.setItem(KEY, next);
    } catch {
      /* Storage can be blocked; the switch still works for this visit. */
    }
  };

  const visual = VISUALS.find((v) => v.id === id) ?? VISUALS[0];

  return (
    <figure className="m-0 flex h-full flex-col gap-3">
      <div className="relative min-h-[360px] flex-1 overflow-hidden rounded-2xl bg-[#e4e3de] ring-1 ring-ink/10">
        <p aria-hidden="true" className={cn("absolute inset-0 m-0 flex items-center justify-center text-ink/35", MONO)}>
          Loading the visual…
        </p>
        <iframe key={visual.id} src={visual.src} title={`${visual.effect}, a grey visual made in fidle.app`} className="absolute inset-0 size-full border-0" />
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Choose the visual" className="flex rounded-lg bg-ink/[0.07] p-0.5">
          {VISUALS.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={v.id === id}
              onClick={() => choose(v.id)}
              className={cn("h-8 cursor-pointer rounded-md border-0 px-3 text-[13px] font-medium transition-colors", v.id === id ? "bg-ink text-paper" : "bg-transparent text-ink/60 hover:text-ink", FOCUS)}
            >
              {v.label}
            </button>
          ))}
        </div>
        <a href="https://fidle.app" target="_blank" rel="noreferrer" className={cn("flex items-center gap-1 rounded text-ink/55 no-underline hover:text-ink", MONO, FOCUS)}>
          Made in fidle.app, which I built <ArrowUpRight className="size-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}
