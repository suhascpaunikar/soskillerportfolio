import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** The page's 1200px column, as on the wireframe (120px side margins at 1440). */
export const WRAP = "mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-5";
/** Mono capitals: nav, labels, numbers. */
export const MONO = "font-mono uppercase tracking-[-0.01em]";
export const FOCUS = "outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--taste-ink-strong)";

/** Suhas's mark, a clapper slate in three strokes (as in components/home/ui), on a 32-unit grid. */
export const MARK = ["M3 9.2 26.6 3l1.3 4.8L4.3 14z", "M4 15h24v3.4H4z", "M4 20.2h24V26a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"];

/** The mark as an icon, in the current text colour. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
      {MARK.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** Paper button: #eaeae6 fill, ground ink, 14/18 at 500, radius 6, 32 tall, label then →. */
export const PAPER_BTN =
  "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[6px] bg-(--taste-paper) px-2.5 text-sm font-medium leading-[18px] tracking-[-0.01em] text-(--taste-ground) no-underline transition-colors duration-150 hover:bg-white";
/** Ghost button on the dark ground. */
export const GHOST_BTN =
  "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[6px] border-0 bg-white/12 px-2.5 text-sm font-medium leading-[18px] text-(--taste-ink-soft) transition-colors duration-150 hover:bg-white/18 hover:text-white disabled:cursor-default disabled:opacity-40 disabled:hover:bg-white/12";

/** Five hairlines fading from grey into the ground: the wireframe's section divider. */
export function Divider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex flex-col gap-[3.5px]", className)}>
      {["#535353", "#404040", "#272727", "#1a1a1a", "#0f0f0f"].map((c) => (
        <i key={c} className="block h-[0.5px]" style={{ background: c }} />
      ))}
    </div>
  );
}

/** A section's title on the left and its intro on the right, as on the wireframe. */
export function SectionHead({ id, title, intro, children }: { id: string; title: string; intro: string; children?: ReactNode }) {
  return (
    <div className="grid gap-5 md:grid-cols-[minmax(0,694fr)_minmax(0,486fr)]">
      <h2 id={id} className="m-0 text-[clamp(32px,3.4vw,40px)] font-normal leading-[1.1] tracking-[-0.01em] text-white">
        {title}
      </h2>
      <div>
        <p className="m-0 text-lg leading-[1.32] tracking-[-0.01em] text-(--taste-ink-strong)">{intro}</p>
        {children}
      </div>
    </div>
  );
}
