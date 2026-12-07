import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { MONO } from "@/components/home-v9/ui";
import { EMAIL } from "@/lib/career";
import { cn } from "@/lib/utils";

import { BAND } from "./data";

/* On orange, focus rings and buttons are drawn in the ground colour. */
const RING = "outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#111010]";
const BTN = "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[6px] px-2.5 text-sm font-medium leading-[18px] tracking-[-0.01em] no-underline transition-colors duration-150";
const LINK = cn(MONO, "flex items-center gap-1.5 rounded text-[13px] leading-4 text-(--taste-ink-soft) no-underline transition-colors duration-150 hover:text-white outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--taste-ink-strong)");

/**
 * The page's one full band of orange, after the taste: contact, set on the same two columns as
 * the page above it, then a line of small print.
 */
export function Band() {
  return (
    <footer id="contact" aria-labelledby="v10-contact-title">
      <div className="v9-grain bg-(--taste-accent) text-[#111010]">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-0 lg:px-0 lg:py-24 xl:grid-cols-[440px_minmax(0,1fr)]">
          <p className={cn(MONO, "m-0 text-[13px] leading-4 lg:px-10")}>Contact</p>
          <div className="lg:px-12 xl:px-16">
            <h2 id="v10-contact-title" className="m-0 text-[clamp(40px,5vw,64px)] font-normal leading-[1.02] tracking-[-0.02em] [text-wrap:balance]">
              {BAND.title}
            </h2>
            <p className="m-0 mt-5 text-lg leading-[1.32] tracking-[-0.01em] text-[#111010]/80">{BAND.line}</p>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <a href={`mailto:${EMAIL}`} className={cn(BTN, "bg-[#111010] text-(--taste-paper) hover:bg-black", RING)}>
                Email me →
              </a>
              <Link href="/resume" className={cn(BTN, "text-[#111010] shadow-[inset_0_0_0_1px_rgba(17,16,16,0.45)] hover:bg-[#111010]/8", RING)}>
                Résumé
              </Link>
            </div>
            <p className="m-0 mt-10 font-mono text-[13px] leading-4 tracking-[-0.01em] [overflow-wrap:anywhere]">{EMAIL}</p>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-7 sm:px-8 lg:px-10">
        <p className={cn(MONO, "m-0 text-xs leading-4 text-(--taste-ink-faint)")}>© 2026 Suhas Paunikar · designed and built with Claude Code</p>
        <nav aria-label="More" className="flex flex-wrap gap-x-6 gap-y-3">
          <Link href="/lab/silicon-garden" className={LINK}>
            Silicon Garden <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Link href="/versions" className={LINK}>
            Earlier versions <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </footer>
  );
}
