import Link from "next/link";

import { Btn, Mark } from "@/components/home/ui";
import { EMAIL } from "@/lib/career";
import { cn } from "@/lib/utils";

import { FOCUS, MONO, WRAP } from "./ui";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#concepts", label: "Concepts" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className={cn(WRAP, "flex h-[72px] items-center justify-between gap-4")}>
      <Link href="/" className={cn("flex items-center gap-2 rounded text-ink no-underline", FOCUS)}>
        <Mark className="size-6 text-flame" />
        <span className="whitespace-nowrap text-xl font-medium leading-none tracking-[-0.02em]">Suhas Paunikar</span>
      </Link>
      <nav aria-label="Primary" className="flex items-center gap-7 max-md:hidden">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className={cn(MONO, "rounded py-2 text-ink/60 no-underline hover:text-ink", FOCUS)}>
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <Btn href="/resume" tone="ghost-ink" className="max-sm:hidden">
          Résumé
        </Btn>
        <Btn href={`mailto:${EMAIL}`} tone="ink" arrow>
          Email me
        </Btn>
      </div>
    </header>
  );
}
