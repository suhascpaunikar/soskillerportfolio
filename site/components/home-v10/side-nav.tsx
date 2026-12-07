"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { FOCUS, MONO } from "@/components/home-v9/ui";
import { cn } from "@/lib/utils";

import { NAV } from "./data";

/** Mono links. The one for the section in the middle of the screen turns white. */
export function SideNav({ className }: { className?: string }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const sections = NAV.filter((n) => n.href.startsWith("#"))
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Primary" className={cn("flex flex-wrap gap-x-5 gap-y-2", className)}>
      {NAV.map((n) => {
        const on = n.href === `#${current}`;
        return (
          <Link
            key={n.href}
            href={n.href}
            aria-current={on ? "location" : undefined}
            className={cn(MONO, "rounded py-1 text-[13px] leading-4 no-underline transition-colors duration-150", on ? "text-white" : "text-(--taste-ink-soft) hover:text-white", FOCUS)}
          >
            {n.label}
          </Link>
        );
      })}
    </nav>
  );
}
