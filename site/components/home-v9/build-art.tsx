import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import type { BuildId } from "./data";

/** Static files are not prefixed by Next, so pictures need the Pages base path. */
const BASE = process.env.PAGES_BASE_PATH ?? "";

/** Drawn mocks for the Experiments cards: original content, no logos, in the taste's colours. */

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-[300px] w-[196px] rounded-[26px] border border-white/10 bg-[#0b0b0b] p-[7px]">
      <div className="flex size-full flex-col overflow-hidden rounded-[20px] bg-[#151414] text-white">{children}</div>
    </div>
  );
}

const TINY = "m-0 text-[8px] leading-[10px]";
const CHIP = "flex h-[18px] shrink-0 items-center gap-1 rounded-full bg-white/10 px-1.5 text-[7.5px] leading-none text-white";

function MapsArt() {
  return (
    <Phone>
      <div className="relative h-[104px] shrink-0 bg-[linear-gradient(160deg,#4f1a14,#a8361f_45%,#e3a04d)]">
        <i className="absolute inset-x-6 top-5 block h-2.5 rounded-sm bg-[#2a0d09]/80" />
        <i className="absolute bottom-0 left-9 top-7 block w-2 bg-[#2a0d09]/80" />
        <i className="absolute bottom-0 right-9 top-7 block w-2 bg-[#2a0d09]/80" />
        <i className="absolute inset-x-0 bottom-0 block h-6 bg-[linear-gradient(transparent,rgba(0,0,0,0.45))]" />
        <i className="absolute bottom-1 left-2 block h-0.5 w-[38%] rounded-full bg-[#ff3b30]" />
      </div>
      <div className="px-2.5 pt-2">
        <p className="m-0 text-[10.5px] leading-[13px]">Kyoto in four days</p>
        <p className={cn(TINY, "mt-0.5 text-white/50")}>120K views · 1 year ago</p>
      </div>
      <div className="mt-2 flex items-center gap-1.5 px-2.5">
        <i className="block size-4 rounded-full bg-[#ffb000]" />
        <span className="text-[8.5px]">Wander Notes</span>
        <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-[7.5px] text-black">Subscribe</span>
      </div>
      <div className="mt-2 flex gap-1 overflow-hidden px-2.5">
        <span className={CHIP}>Share</span>
        <span className={CHIP}>Clip</span>
        <span className={cn(CHIP, "bg-transparent shadow-[inset_0_0_0_1px_#fff]")}>
          <svg viewBox="0 0 10 10" className="size-2" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M5 9s3-2.7 3-5a3 3 0 0 0-6 0c0 2.3 3 5 3 5z" />
          </svg>
          Locations
        </span>
        <span className={CHIP}>Save</span>
      </div>
      <div className="mx-2.5 mt-2 rounded-lg bg-white/8 p-2">
        <p className={cn(TINY, "text-white")}>
          Comments <span className="text-white/45">1,412</span>
        </p>
        <p className={cn(TINY, "mt-1 text-white/70")}>Where is the ramen place at 4:12?</p>
      </div>
    </Phone>
  );
}

function FidleArt() {
  return (
    <div className="w-[300px] overflow-hidden rounded-[10px] border border-white/10 bg-[#161515]">
      <div className="flex gap-1 px-2.5 py-2">
        {[0, 1, 2].map((i) => (
          <i key={i} className="block size-1.5 rounded-full bg-white/20" />
        ))}
      </div>
      <div className="grid grid-cols-[1fr_96px] border-t border-white/8">
        <div className="relative h-[170px] overflow-hidden bg-[#0d0d0d]">
          <i className="absolute -left-6 top-4 block size-[150px] rounded-full bg-[conic-gradient(from_120deg,#eaeae6,#8e8d88,#2b2a28,#c9c8c3,#eaeae6)] blur-[14px]" />
          <i className="absolute -right-4 bottom-2 block size-[110px] rounded-full bg-[conic-gradient(from_40deg,#ff6600,#3a1600,#ff9a52,#ff6600)] blur-[16px] opacity-80" />
        </div>
        <ul className="m-0 list-none border-l border-white/8 p-2 font-mono text-[7.5px] uppercase leading-none text-white/70">
          {["Liquid metal", "Halftone", "Contour"].map((l, i) => (
            <li key={l} className={cn("mb-1.5 flex items-center justify-between rounded px-1.5 py-1.5", i === 0 && "bg-white/10 text-white")}>
              {l}
              <i className="block size-1.5 rounded-full bg-current" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function NoonArt() {
  return (
    <Phone>
      <div className="px-3 pt-4">
        <p className={cn(TINY, "text-white/50")}>Ask for a list</p>
        <div className="mt-1.5 rounded-lg bg-white/10 px-2.5 py-2 text-[9px] leading-[11px]">Breakfast for four, this week</div>
      </div>
      <ul className="m-0 mt-3 list-none px-3 text-[9px] leading-none">
        {["Eggs, 12", "Brown bread", "Oat milk, 2 l", "Bananas, 6"].map((r) => (
          <li key={r} className="flex items-center gap-2 border-b border-white/8 py-2">
            <i className="block size-2.5 rounded-[3px] bg-[#ff6600]" />
            {r}
          </li>
        ))}
      </ul>
      <div className="mx-3 mt-auto mb-3 flex h-7 items-center justify-center rounded-md bg-[#eaeae6] text-[9px] font-medium text-[#111010]">Add all to cart</div>
    </Phone>
  );
}

function CredArt() {
  return (
    <Phone>
      <p className={cn(TINY, "px-3 pt-4 text-white/50")}>Milestones</p>
      <div className="mt-2 flex flex-col gap-2 px-3">
        {[
          ["Card ending 4021", "3 of 5", "w-[60%]"],
          ["Card ending 7730", "1 of 4", "w-[25%]"],
          ["Card ending 1188", "4 of 4", "w-full"],
        ].map(([name, step, w]) => (
          <div key={name} className="rounded-lg bg-white/8 p-2.5">
            <div className="flex justify-between text-[8.5px] leading-none">
              {name}
              <span className="text-white/50">{step}</span>
            </div>
            <i className="mt-2 block h-1 rounded-full bg-white/10">
              <i className={cn("block h-1 rounded-full bg-[#ff6600]", w)} />
            </i>
          </div>
        ))}
      </div>
      <div className="mx-3 mt-auto mb-3 flex h-7 items-center justify-center rounded-md bg-[#eaeae6] text-[9px] font-medium text-[#111010]">Redeem the finished one</div>
    </Phone>
  );
}

function SwiggyArt() {
  return (
    <Phone>
      <div className="relative grid h-[118px] shrink-0 place-items-center bg-[linear-gradient(150deg,#2a1a10,#5a2a10)]">
        <span className="grid size-8 place-items-center rounded-full bg-white/20">
          <svg viewBox="0 0 10 10" className="size-3" fill="#fff">
            <path d="M3 2v6l5-3z" />
          </svg>
        </span>
        <span className="absolute right-2 top-2 rounded bg-black/50 px-1.5 py-0.5 text-[7px]">Ad · 0:12</span>
      </div>
      <div className="px-3 pt-3">
        <p className="m-0 text-[10px] leading-[13px]">Which is crispier?</p>
        <div className="mt-2 grid grid-cols-2 gap-1.5 text-[8.5px]">
          <span className="rounded-md bg-white/10 px-2 py-2 text-center">Fries</span>
          <span className="rounded-md bg-white/10 px-2 py-2 text-center shadow-[inset_0_0_0_1px_#ff6600]">Onion rings</span>
        </div>
      </div>
      <div className="mx-3 mt-auto mb-3 flex h-7 items-center justify-center rounded-md bg-[#ff6600] text-[9px] font-medium text-[#111010]">Answer to unlock a discount</div>
    </Phone>
  );
}

function GardenArt() {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a static export: next/image would need a loader
    <img src={`${BASE}/home-v9/silicon-garden.webp`} alt="A tree of silver light growing from a silicon wafer" loading="lazy" className="absolute inset-0 size-full object-cover" />
  );
}

export function BuildArt({ id }: { id: BuildId }) {
  switch (id) {
    case "maps":
      return <MapsArt />;
    case "fidle":
      return <FidleArt />;
    case "garden":
      return <GardenArt />;
    case "noon":
      return <NoonArt />;
    case "cred":
      return <CredArt />;
    default:
      return <SwiggyArt />;
  }
}
