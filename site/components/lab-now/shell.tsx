import Link from "next/link";
import type { ReactNode } from "react";

import { Mark } from "@/components/home/ui";
import { Button } from "@/components/portfolio/button";
import { FOCUS, WRAP } from "@/components/portfolio/ui";
import { EMAIL } from "@/lib/career";
import { cn } from "@/lib/utils";

/** The main site's header links to parts of its own page, so these pages carry the same header with full addresses. */
const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/lab", label: "Lab" },
  { href: "/now", label: "Now" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

type Current = "/lab" | "/now";

function Header({ current }: { current: Current }) {
  return (
    <header className={cn(WRAP, "flex h-[72px] items-center justify-between gap-4")}>
      <Link href="/" className={cn("flex items-center gap-2.5 rounded text-capital-black no-underline", FOCUS)}>
        <Mark className="size-6 text-capital-purple" />
        <span className="whitespace-nowrap text-lg font-medium leading-none tracking-[-0.01em]">Suhas Paunikar</span>
      </Link>
      <nav aria-label="Primary" className="flex items-center gap-8 max-md:hidden">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            aria-current={n.href === current ? "page" : undefined}
            className={cn("rounded py-2 text-[15px] leading-none text-grey-600 no-underline transition-colors hover:text-capital-black aria-[current=page]:font-medium aria-[current=page]:text-capital-purple", FOCUS)}
          >
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <Button href="/resume" tone="soft" className="max-sm:hidden">
          Résumé
        </Button>
        <Button href={`mailto:${EMAIL}`} tone="purple" arrow>
          Email me
        </Button>
      </div>
    </header>
  );
}

/** The small print only: the main site's footer loads the live garden, which would make these pages heavy. */
function Footer({ current }: { current: Current }) {
  const links = [{ href: "/", label: "Home" }, ...NAV, { href: "/resume", label: "Résumé" }];
  return (
    <footer className="bg-capital-black text-grey-400">
      <div className={cn(WRAP, "flex flex-col gap-6 py-10 text-[13px] leading-[1.5] lg:flex-row lg:items-center lg:justify-between")}>
        <nav aria-label="Footer" className="-my-2 flex flex-wrap gap-x-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.href === current ? "page" : undefined}
              className="rounded py-3 text-[15px] font-medium text-white/75 no-underline outline-offset-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white aria-[current=page]:text-brand-300"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="m-0">© 2026 Suhas Paunikar · designed and built with Claude Code</p>
      </div>
    </footer>
  );
}

/** The frame around /lab and /now, in the main site's SAHI brand. */
export function Shell({ current, children }: { current: Current; children: ReactNode }) {
  return (
    <div className="sahi flex min-h-dvh flex-col bg-white font-sahi-sans text-capital-black [color-scheme:light]">
      <a href="#main" className="sr-only rounded-full bg-capital-purple px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer current={current} />
    </div>
  );
}
