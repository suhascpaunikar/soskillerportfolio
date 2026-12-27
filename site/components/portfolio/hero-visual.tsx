"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import { VISUALS, type VisualId } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { FOCUS, HIT, LABEL } from "./ui";

const KEY = "portfolio:hero-visual";

/**
 * The grey fidle visual beside the introduction, with a switch between the three variations.
 * The visuals stay grey for now, as placeholders, while the rest of the page follows the SAHI brand.
 * The choice is remembered per visitor; ?visual=contour (or metal, halftone) in the address picks one directly.
 */
export function HeroVisual() {
  const [id, setId] = useState<VisualId>("metal");
  const [ready, setReady] = useState(false);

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

    // The embed runs its own shader code, so it starts once the page itself has loaded,
    // and only the chosen visual is ever fetched.
    const start = () => setReady(true);
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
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
      <div className="relative min-h-[360px] flex-1 overflow-hidden rounded-3xl bg-grey-100">
        <p aria-hidden="true" className={cn("absolute inset-0 m-0 flex items-center justify-center", LABEL, "text-grey-400")}>
          Loading the visual…
        </p>
        {ready && <iframe key={visual.id} src={visual.src} title={`${visual.effect}, a grey visual made in fidle.app`} className="absolute inset-0 size-full border-0" />}
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Choose the visual" className="flex rounded-full bg-grey-100 p-1">
          {VISUALS.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={v.id === id}
              onClick={() => choose(v.id)}
              className={cn(
                "relative h-8 cursor-pointer rounded-full border-0 px-3.5 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:-inset-y-1.5",
                v.id === id ? "bg-white text-capital-black shadow-[0_1px_3px_rgb(15_15_15/0.12)]" : "bg-transparent text-grey-500 hover:text-capital-black",
                FOCUS,
                "outline-offset-2",
              )}
            >
              {v.label}
            </button>
          ))}
        </div>
        <a href="https://fidle.app" target="_blank" rel="noreferrer" className={cn("flex items-center gap-1 rounded no-underline hover:text-capital-purple", HIT, LABEL, FOCUS)}>
          Made in fidle.app, which I built <ArrowUpRight className="size-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}
