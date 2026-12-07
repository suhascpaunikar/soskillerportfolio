import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { EMAIL } from "@/lib/career";
import { cn } from "@/lib/utils";

import { FOCUS, MONO, WRAP } from "./ui";

const LINK = cn(MONO, "flex w-fit items-center gap-1.5 rounded text-sm leading-[1.4] text-(--taste-ink-soft) no-underline transition-colors duration-150 hover:text-white", FOCUS);

/** Contact, then the name set huge and nearly the colour of the ground, as the wireframe ends. */
export function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="scroll-mt-6 overflow-hidden pt-20">
      <div className={cn(WRAP, "grid gap-10 md:grid-cols-[minmax(0,694fr)_minmax(0,486fr)] md:gap-5")}>
        <div>
          <h2 id="contact-title" className={cn(MONO, "m-0 text-sm font-normal leading-[1.4] text-(--taste-ink-soft)")}>
            Contact
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className={cn("mt-4 flex w-fit items-center gap-2 rounded text-[clamp(22px,2.8vw,40px)] leading-[1.1] tracking-[-0.01em] text-white underline decoration-white/20 underline-offset-[6px] [overflow-wrap:anywhere] hover:decoration-white", FOCUS)}
          >
            {EMAIL}
            <ArrowUpRight className="size-6 shrink-0 text-white/50" strokeWidth={1.5} aria-hidden="true" />
          </a>
          <p className="m-0 mt-4 max-w-[40ch] text-lg leading-[1.32] tracking-[-0.01em] text-(--taste-ink-strong)">Open to full-time product design roles.</p>
        </div>
        <nav aria-label="More" className="flex flex-col gap-3 md:pt-9">
          <Link href="/resume" className={LINK}>
            Résumé <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Link href="/lab/silicon-garden" className={LINK}>
            Silicon Garden <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Link href="/versions" className={LINK}>
            Earlier versions of this site <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </nav>
      </div>
      <p className={cn(WRAP, MONO, "mb-0 mt-16 text-xs leading-[1.4] text-(--taste-ink-faint)")}>© 2026 Suhas Paunikar · designed and built with Claude Code</p>
      <p aria-hidden="true" className="m-0 mt-24 select-none whitespace-nowrap text-center font-serif text-[clamp(64px,14vw,200px)] leading-[1.32] tracking-[-0.01em] text-[#171717]">
        Suhas Paunikar
      </p>
    </footer>
  );
}
