import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { MONO, WRAP } from "./ui";

/** Static files are not prefixed by Next, so the garden's address needs the Pages base path. */
const BASE = process.env.PAGES_BASE_PATH ?? "";

/** The footer: Silicon Garden, a 3D experiment, then the small print. */
export function Footer() {
  return (
    <footer id="garden" className="scroll-mt-4 bg-[#0b0e0c] text-[#e7eadf]">
      <div className={cn(WRAP, "flex flex-col justify-between gap-5 pt-14 sm:flex-row sm:items-end lg:pt-20")}>
        <div>
          <p className={cn("m-0 text-[#c8f58a]", MONO)}>Silicon Garden · built with AI</p>
          <p className="m-0 mt-4 max-w-[46ch] text-lg leading-[1.45] text-white/70">One last thing I made. Water the wafer four times to grow a tree, then drag to turn it.</p>
        </div>
        <Link href="/lab/silicon-garden" className={cn("flex w-fit shrink-0 items-center gap-1.5 rounded text-white/60 no-underline outline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-[#c8f58a]", MONO)}>
          Open full screen <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
      <div className="mx-auto w-full max-w-[1800px]">
        <iframe src={`${BASE}/experiments/silicon-garden/footer.html`} title="Silicon Garden, an interactive 3D tree on a silicon wafer" loading="lazy" className="block h-[960px] w-full border-0 sm:h-[880px] lg:h-[860px]" />
      </div>
      <div className={cn(WRAP, "flex flex-col gap-4 border-t border-white/10 py-8 text-white/45 sm:flex-row sm:items-center sm:justify-between", MONO, "leading-[1.5]")}>
        <p className="m-0">© 2026 Suhas Paunikar · designed and built with Claude Code</p>
        <Link href="/versions" className="w-fit rounded text-white/45 no-underline outline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-[#c8f58a]">
          Earlier versions of this site
        </Link>
      </div>
    </footer>
  );
}
