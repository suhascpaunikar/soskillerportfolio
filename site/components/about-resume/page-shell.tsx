import Link from "next/link";
import type { ReactNode } from "react";

import { Mark } from "@/components/home/ui";
import { Button } from "@/components/portfolio/button";
import { FOCUS, WRAP } from "@/components/portfolio/ui";
import { EMAIL } from "@/lib/career";
import { cn } from "@/lib/utils";

type PageId = "about" | "resume";

const NAV: { href: string; label: string; id?: PageId }[] = [
  { href: "/#work", label: "Work" },
  { href: "/#concepts", label: "Concepts" },
  { href: "/about", label: "About", id: "about" },
  { href: "/resume", label: "Résumé", id: "resume" },
];

const FOOT = "rounded text-white/70 no-underline outline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white";

/** The main site's header and small print around an inside page. Neither prints. */
export function PageShell({ current, children }: { current: PageId; children: ReactNode }) {
  return (
    <div className="sahi flex min-h-dvh flex-col bg-white font-sahi-sans text-capital-black [color-scheme:light] print:block print:min-h-0">
      <a href="#main" className="sr-only rounded-full bg-capital-purple px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 print:hidden">
        Skip to content
      </a>
      <header className={cn(WRAP, "flex h-[72px] items-center justify-between gap-4 print:hidden")}>
        <Link href="/" className={cn("flex items-center gap-2.5 rounded text-capital-black no-underline", FOCUS)}>
          <Mark className="size-6 text-capital-purple" />
          <span className="whitespace-nowrap text-lg font-medium leading-none tracking-[-0.01em]">Suhas Paunikar</span>
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-8 max-md:hidden">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={n.id === current ? "page" : undefined}
              className={cn("rounded py-2 text-[15px] leading-none text-grey-600 no-underline transition-colors hover:text-capital-black aria-[current]:font-medium aria-[current]:text-capital-purple", FOCUS)}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Button href={`mailto:${EMAIL}`} tone="purple" arrow>
          Email me
        </Button>
      </header>
      <main id="main" className="flex-1">
        {children}
      </main>
      <footer className="bg-capital-black print:hidden">
        <div className={cn(WRAP, "flex flex-col gap-5 py-10 text-[15px] leading-[1.5] sm:flex-row sm:items-center sm:justify-between")}>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={n.id === current ? "page" : undefined} className={cn(FOOT, "py-1.5")}>
                {n.label}
              </Link>
            ))}
          </nav>
          <p className="m-0 text-[13px] text-grey-400">© 2026 Suhas Paunikar</p>
        </div>
      </footer>
    </div>
  );
}
