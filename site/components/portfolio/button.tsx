import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const BASE =
  "inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border-0 px-4 text-[15px] font-medium leading-none no-underline transition-colors outline-offset-2 focus-visible:outline-2";

const TONES = {
  /** The main action: Capital Purple. */
  purple: "bg-capital-purple text-white hover:bg-brand-800 focus-visible:outline-capital-purple",
  /** A quiet second action on white. */
  soft: "bg-grey-100 text-capital-black hover:bg-grey-200 focus-visible:outline-capital-purple",
  /** On Capital Purple. */
  white: "bg-white text-capital-purple hover:bg-brand-100 focus-visible:outline-white",
  "line-white": "bg-transparent text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.55)] hover:bg-white/10 focus-visible:outline-white",
} as const;

export type ButtonTone = keyof typeof TONES;

export const button = (tone: ButtonTone, className?: string) => cn(BASE, TONES[tone], className);

/** A link styled as a button. `arrow` adds the arrow the main actions carry. */
export function Button({ href, tone, arrow = false, className, children }: { href: string; tone: ButtonTone; arrow?: boolean; className?: string; children: ReactNode }) {
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />}
    </>
  );
  if (/^(mailto:|https?:)/.test(href)) {
    return (
      <a href={href} className={button(tone, className)}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={button(tone, className)}>
      {inner}
    </Link>
  );
}
