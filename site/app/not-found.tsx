import type { Metadata } from "next";
import Link from "next/link";

import { Mark } from "@/components/home/ui";
import { Button } from "@/components/portfolio/button";
import { DISPLAY, FOCUS, LABEL, WRAP } from "@/components/portfolio/ui";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
  description: "There is no page at this address.",
};

/** The 404 page, in the main site's look. The static export writes it to 404.html, which GitHub Pages serves for any missing address. */
export default function NotFound() {
  return (
    <div className="sahi flex min-h-dvh flex-col bg-white font-sahi-sans text-capital-black [color-scheme:light]">
      <header className={cn(WRAP, "flex h-[72px] shrink-0 items-center")}>
        <Link href="/" className={cn("flex items-center gap-2.5 rounded text-capital-black no-underline", FOCUS)}>
          <Mark className="size-6 text-capital-purple" />
          <span className="whitespace-nowrap text-lg font-medium leading-none tracking-[-0.01em]">Suhas Paunikar</span>
        </Link>
      </header>
      <main className={cn(WRAP, "flex flex-1 flex-col justify-center pb-[72px] pt-8")}>
        <p className={cn("m-0 flex items-center gap-2.5", LABEL, "text-sm text-grey-600")}>
          <i aria-hidden="true" className="block size-2 rounded-full bg-brand-600" />
          404
        </p>
        <h1 className={cn("m-0 mt-5 max-w-[14ch] text-[clamp(44px,8vw,96px)]", DISPLAY)}>This page isn’t here.</h1>
        <p className="m-0 mt-6 max-w-[40ch] text-lg leading-[1.5] text-grey-600">The link may be old, or the address mistyped.</p>
        <div className="mt-8 flex flex-wrap gap-2">
          <Button href="/" tone="purple" arrow>
            Go to the home page
          </Button>
          <Button href="/#work" tone="soft">
            See the work
          </Button>
        </div>
      </main>
    </div>
  );
}
