import Link from "next/link";

import { Mark } from "@/components/home/ui";
import { EMAIL } from "@/lib/career";
import { cn } from "@/lib/utils";

import { Button } from "./button";
import { FOCUS, HIT, WRAP } from "./ui";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#concepts", label: "Concepts" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className={cn(WRAP, "flex h-[72px] items-center justify-between gap-4")}>
      <Link href="/" className={cn("flex items-center gap-2.5 rounded text-capital-black no-underline", HIT, FOCUS)}>
        <Mark className="size-6 text-capital-purple" />
        <span className="whitespace-nowrap text-lg font-medium leading-none tracking-[-0.01em]">Suhas Paunikar</span>
      </Link>
      <nav aria-label="Primary" className="flex items-center gap-8 max-md:hidden">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className={cn("rounded py-2 text-[15px] leading-none text-grey-600 no-underline transition-colors hover:text-capital-black", FOCUS)}>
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
