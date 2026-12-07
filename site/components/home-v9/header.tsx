import Link from "next/link";

import { cn } from "@/lib/utils";

import { NAV } from "./data";
import { FOCUS, MONO } from "./ui";

/** A centred row of mono links over a hairline, as on the wireframe. */
export function Header() {
  return (
    <header className="border-b-[0.5px] border-white/10">
      <nav aria-label="Primary" className="no-scrollbar mx-auto flex h-16 max-w-[1240px] items-center justify-center gap-4 overflow-x-auto px-5 sm:gap-6">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={cn(MONO, "shrink-0 rounded py-2 text-sm leading-[1.4] text-(--taste-ink-soft) no-underline transition-colors duration-150 hover:text-white", FOCUS)}
          >
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
