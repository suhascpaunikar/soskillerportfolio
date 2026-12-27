import { Check, MapPin, Play } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Small sketches for the four concepts, in the SAHI brand. They only show what each concept's one line says:
 * no logos, prices or results.
 */

const ROW = "flex items-center gap-2.5 rounded-xl border border-grey-200 px-3 py-2.5 text-[13px] leading-none";
const DONE = "flex h-10 items-center justify-center rounded-full bg-capital-purple text-[13px] font-medium leading-none text-white";

function Card({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden="true" className="flex w-full max-w-[280px] flex-col gap-2.5 rounded-2xl bg-white p-4 text-capital-black shadow-[0_12px_32px_rgb(15_15_15/0.08)]">
      {children}
    </div>
  );
}

function Tick({ on = true }: { on?: boolean }) {
  return <i className={cn("grid size-4 shrink-0 place-items-center rounded-full", on ? "bg-capital-purple text-white" : "border border-grey-300")}>{on && <Check className="size-2.5" strokeWidth={3} />}</i>;
}

function Noon() {
  return (
    <Card>
      <p className="m-0 rounded-xl bg-grey-100 px-3 py-3 text-[13px] leading-none">Breakfast for the week</p>
      {["Eggs", "Bread", "Milk", "Bananas"].map((item) => (
        <div key={item} className={ROW}>
          <Tick />
          {item}
        </div>
      ))}
    </Card>
  );
}

function Maps() {
  return (
    <Card>
      <div className="relative grid h-[116px] place-items-center rounded-xl bg-capital-black">
        <span className="grid size-10 place-items-center rounded-full bg-white/15 text-white">
          <Play className="size-4 fill-current" />
        </span>
        <i className="absolute inset-x-3 bottom-3 block h-1 rounded-full bg-white/20">
          <i className="block h-1 w-2/5 rounded-full bg-brand-300" />
        </i>
      </div>
      <div className={ROW}>
        <MapPin className="size-4 shrink-0 text-capital-purple" />
        A place in this video
      </div>
      <div className={DONE}>Save to Google Maps</div>
    </Card>
  );
}

function Cred() {
  return (
    <Card>
      {[
        ["First card", "w-full"],
        ["Second card", "w-3/5"],
        ["Third card", "w-1/4"],
      ].map(([name, width]) => (
        <div key={name} className="rounded-xl border border-grey-200 p-3">
          <p className="m-0 flex items-center justify-between text-[13px] leading-none">
            {name}
            <Tick on={width === "w-full"} />
          </p>
          <i className="mt-3 block h-1.5 rounded-full bg-grey-200">
            <i className={cn("block h-1.5 rounded-full bg-capital-purple", width)} />
          </i>
        </div>
      ))}
      <div className={DONE}>Redeem</div>
    </Card>
  );
}

function Swiggy() {
  return (
    <Card>
      <div className="relative grid h-[84px] place-items-center rounded-xl bg-capital-black text-white">
        <Play className="size-5 fill-current" />
        <span className="absolute left-3 top-3 text-[11px] leading-none text-white/70">Ad</span>
      </div>
      <p className="m-0 pt-1 text-[13px] font-medium leading-none">What was the ad for?</p>
      <div className="grid grid-cols-2 gap-2">
        <div className={cn(ROW, "border-capital-purple bg-brand-50")}>
          <Tick /> Pizza
        </div>
        <div className={ROW}>
          <Tick on={false} /> Biryani
        </div>
      </div>
      <div className={DONE}>Discount unlocked</div>
    </Card>
  );
}

const ART: Record<string, () => ReactNode> = { noon: Noon, yt: Maps, cred: Cred, swiggy: Swiggy };

export function ConceptArt({ id }: { id: string }) {
  const Art = ART[id];
  return Art ? <Art /> : null;
}
