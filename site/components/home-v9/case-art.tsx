import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import type { CaseId } from "./data";

/**
 * The picture under each Shipped panel: a drawn mock of the product on a ruled ground, in the taste's
 * paper, orange and near-black. The panel bleeds it off its right and bottom edges, as on the wireframe.
 */

const LABEL = "m-0 font-mono text-[10px] uppercase leading-[12px] tracking-[-0.01em]";
/* No soft drop shadows on the dark ground (the taste avoids them); a hairline lift at most. */
const LIFT = "shadow-[0.6px_1.8px_1.2px_rgba(0,0,0,0.75)]";
const PAPER = `rounded-[14px] bg-[#eaeae6] text-[#111010] ${LIFT}`;
const DEVICE = "rounded-[18px] border border-white/12 bg-[#1c1b1a]";

function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-[308px] overflow-hidden bg-[#191817] bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px)] bg-size-[100%_28px]">
      {children}
    </div>
  );
}

function PickupArt() {
  const row = "flex items-center gap-2.5 rounded-lg px-3 py-2.5";
  return (
    <Stage>
      <div className={cn(PAPER, "absolute left-[7%] top-8 w-[260px] p-4")}>
        <p className={cn(LABEL, "text-black/50")}>Cart · how do you want it?</p>
        <div className="mt-3 flex flex-col gap-2 text-[13px] leading-none">
          <div className={cn(row, "border border-black/15 text-black/60")}>
            <i className="block size-3 rounded-full border border-black/40" />
            <span className="flex-1">Home delivery</span>
            <span className="font-mono text-xs">₹2,000</span>
          </div>
          <div className={cn(row, "border-[1.5px] border-[#ff6600] bg-[#ff6600]/8")}>
            <i className="block size-3 rounded-full border-[3.5px] border-[#ff6600] bg-white" />
            <span className="flex-1">Collect from store</span>
            <span className="font-mono text-xs">₹1,950</span>
          </div>
        </div>
        <div className="mt-3 flex h-9 items-center justify-center rounded-md bg-[#111010] text-[13px] font-medium text-[#eaeae6]">Pay ₹1,950</div>
      </div>
      <div className={cn("v9-grain absolute right-[9%] top-12 hidden w-[220px] -rotate-3 rounded-[4px] bg-[#ff6600] p-4 text-[#111010] sm:block", LIFT)}>
        <p className={cn(LABEL, "text-[#8f3a03]")}>Pickup slip</p>
        <p className="m-0 mt-7 text-[26px] leading-[1.05] tracking-[-0.01em]">Ready to collect</p>
        <p className={cn(LABEL, "mt-6 text-[#8f3a03]")}>Show this at the counter</p>
      </div>
    </Stage>
  );
}

function CashbackArt() {
  return (
    <Stage>
      <div className={cn(PAPER, "absolute left-[7%] top-8 w-[260px] p-4")}>
        <p className={cn(LABEL, "text-black/50")}>Wallet</p>
        <p className="m-0 mt-3 text-[22px] leading-[1.1] tracking-[-0.01em]">Cashback ready</p>
        <p className="m-0 mt-1 text-xs leading-[1.4] text-black/55">Use it online, or at any store.</p>
        <div className="mt-4 grid grid-cols-2 rounded-md bg-black/8 p-0.5 text-xs">
          <span className="rounded px-2 py-1.5 text-center text-black/55">Online</span>
          <span className="rounded bg-[#111010] px-2 py-1.5 text-center text-[#eaeae6]">In store</span>
        </div>
        <div className="mt-3 flex h-9 items-center justify-center rounded-md bg-[#111010] text-[13px] font-medium text-[#eaeae6]">Claim cashback →</div>
      </div>
      <div className="absolute right-[13%] top-16 hidden flex-col items-center sm:flex">
        {[0, 1, 2].map((i) => (
          <span key={i} className="v9-grain -mt-5 block h-[40px] w-[160px] rounded-[50%] border-b-[7px] border-[#bd4e04] bg-[#ff6600] first:mt-0" />
        ))}
        <p className={cn(LABEL, "mt-5 text-white/55")}>Redeemed in store</p>
      </div>
    </Stage>
  );
}

function MeasureArt() {
  return (
    <Stage>
      <div className={cn(DEVICE, "absolute left-[5%] top-6 w-[400px] max-w-[86%] p-3.5")}>
        <p className={cn(LABEL, "text-white/55")}>iPad · align the pupil marker</p>
        <svg viewBox="0 0 300 150" className="mt-2 block w-full" fill="none" aria-hidden="true">
          <rect x="18" y="38" width="112" height="74" rx="24" stroke="rgba(255,255,255,.45)" strokeWidth="1.5" />
          <rect x="170" y="38" width="112" height="74" rx="24" stroke="rgba(255,255,255,.45)" strokeWidth="1.5" />
          <path d="M130 66c12-12 28-12 40 0" stroke="rgba(255,255,255,.45)" strokeWidth="1.5" />
          <circle cx="74" cy="75" r="9" stroke="rgba(255,255,255,.35)" />
          <circle cx="226" cy="75" r="9" stroke="rgba(255,255,255,.35)" />
          <path d="M226 58v34M209 75h34" stroke="#ff6600" strokeWidth="1.5" />
          <circle cx="226" cy="75" r="2.5" fill="#ff6600" />
          <circle cx="262" cy="30" r="26" fill="#111010" stroke="#eaeae6" strokeWidth="1.5" />
          <circle cx="262" cy="30" r="13" stroke="rgba(255,255,255,.35)" />
          <path d="M262 10v40M242 30h40" stroke="#ff6600" strokeWidth="1.5" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[
            ["AI", "w-[80%] bg-[#ff6600]"],
            ["Manual", "w-[88%] bg-[#eaeae6]"],
          ].map(([k, bar]) => (
            <div key={k} className="rounded-[10px] border border-white/12 px-3 py-2.5">
              <p className={cn(LABEL, "text-white/55")}>{k}</p>
              <i className={cn("mt-2 block h-1.5 rounded-full", bar)} />
            </div>
          ))}
        </div>
      </div>
      <div className={cn("absolute right-[9%] top-10 hidden rotate-2 rounded-[4px] bg-[#eaeae6] px-4 py-3.5 text-[#111010] md:block", LIFT)}>
        <p className={cn(LABEL, "text-black/50")}>Per measurement</p>
        <p className="m-0 mt-3 text-[34px] leading-none tracking-[-0.02em]">3–5 min</p>
        <p className={cn(LABEL, "mt-3 text-black/50")}>Down from 15–20</p>
      </div>
    </Stage>
  );
}

/** A receipt's torn bottom edge, as a clip-path. */
const TORN = `polygon(0 0, 100% 0, ${Array.from({ length: 13 }, (_, i) => `${100 - (i * 100) / 12}% ${i % 2 ? "calc(100% - 7px)" : "100%"}`).join(", ")})`;

function PosArt() {
  return (
    <Stage>
      <div className={cn(DEVICE, "absolute left-[12%] top-5 w-[180px] -rotate-3 rounded-[26px] p-2.5")}>
        <div className="rounded-[18px] bg-[#eaeae6] p-3 text-[#111010]">
          <p className={cn(LABEL, "text-black/50")}>Bill · counter 2</p>
          <ul className="m-0 mt-3 list-none p-0 text-xs">
            {["Frame", "Lenses", "Fitting"].map((r) => (
              <li key={r} className="flex items-center justify-between border-b border-black/10 py-2 last:border-0">
                {r}
                <span className="font-mono text-[10px] text-black/50">× 1</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex h-8 items-center justify-center rounded-md bg-[#ff6600] text-xs font-medium">Charge</div>
        </div>
        <i className="mx-auto mt-2 block h-1 w-10 rounded-full bg-white/20" />
      </div>
      <div className="absolute left-[44%] top-14 hidden w-[190px] rotate-2 bg-[#eaeae6] px-4 pb-7 pt-4 sm:block" style={{ clipPath: TORN }}>
        <p className={cn(LABEL, "text-black/50")}>Receipt</p>
        <div className="mt-3 flex flex-col gap-2">
          {["w-[90%]", "w-[70%]", "w-[80%]", "w-[50%]"].map((w) => (
            <i key={w} className={cn("block h-1.5 rounded-full bg-black/15", w)} />
          ))}
        </div>
        <p className={cn(LABEL, "mt-4 text-black/60")}>Paid · thank you</p>
      </div>
    </Stage>
  );
}

export function CaseArt({ id }: { id: CaseId }) {
  if (id === "pickup") return <PickupArt />;
  if (id === "cashback") return <CashbackArt />;
  if (id === "measure") return <MeasureArt />;
  return <PosArt />;
}
