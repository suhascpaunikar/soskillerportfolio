import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { LABEL, WRAP } from "./ui";

/** Static files are not prefixed by Next, so the garden's address needs the Pages base path. */
const BASE = process.env.PAGES_BASE_PATH ?? "";

const LINK = "flex w-fit items-center gap-1.5 rounded no-underline outline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white";

/** The footer on Capital Black: Silicon Garden, a 3D experiment, then the small print. */
export function Footer() {
  return (
    <footer id="garden" className="scroll-mt-4 bg-capital-black text-white">
      <div className={cn(WRAP, "flex flex-col justify-between gap-5 pt-14 sm:flex-row sm:items-end lg:pt-20")}>
        <div>
          <p className={cn("m-0 text-sm", LABEL, "text-brand-300")}>Silicon Garden · built with AI</p>
          <p className="m-0 mt-4 max-w-[46ch] text-lg leading-[1.5] text-white/70">One last thing I made. Water the wafer four times to grow a tree, then drag to turn it.</p>
        </div>
        <Link href="/lab/silicon-garden" className={cn(LINK, "shrink-0 text-[15px] font-medium text-white/65")}>
          Open full screen <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="mx-auto w-full max-w-[1800px]">
        {/* ?bg= paints the garden's page in Capital Black, so it runs into the footer without a seam. */}
        <iframe src={`${BASE}/experiments/silicon-garden/footer.html?bg=0f0f0f`} title="Silicon Garden, an interactive 3D tree on a silicon wafer" loading="lazy" className="block h-[960px] w-full border-0 sm:h-[880px] lg:h-[860px]" />
      </div>
      <div className={cn(WRAP, "flex flex-col gap-4 border-t border-white/10 py-8 text-[13px] leading-[1.5] text-grey-400 sm:flex-row sm:items-center sm:justify-between")}>
        <p className="m-0">© 2026 Suhas Paunikar · designed and built with Claude Code</p>
        <Link href="/versions" className={cn(LINK, "text-grey-400")}>
          Earlier versions of this site
        </Link>
      </div>
    </footer>
  );
}
