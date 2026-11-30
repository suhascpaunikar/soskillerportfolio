import { cn } from "@/lib/utils";

/**
 * The two case study pictures, drawn for the SAHI brand: dark cards on Capital Purple or Capital Black,
 * with brand pink where the earlier versions used orange, and the sans for every label.
 */

const CARD = "w-full max-w-[340px] rounded-2xl border border-white/[0.16] bg-black/30 p-4 shadow-[0_16px_40px_rgb(0_0_0/0.3)]";
const CAPTION = "m-0 mb-3.5 text-xs font-medium leading-none text-white/55";

/** The shipped cart: the whole pickup choice is two lines above the pay button. */
export function CartArt() {
  const row = "flex items-center gap-3 rounded-xl border px-3.5 py-3";
  return (
    <div className={CARD}>
      <p className={CAPTION}>Cart · how do you want it?</p>
      <div className="flex flex-col gap-2">
        <div className={cn(row, "border-white/[0.12] text-white/65")}>
          <i className="block size-3.5 rounded-full border border-white/40" />
          <span className="flex-1 text-sm">Home delivery</span>
          <span className="text-[13px] tabular-nums">₹2,000</span>
        </div>
        <div className={cn(row, "border-brand-300/80 bg-brand-300/[0.1] text-white")}>
          <i className="block size-3.5 rounded-full border-4 border-brand-300 bg-white" />
          <span className="flex-1 text-sm">Collect from store</span>
          <span className="text-[13px] tabular-nums">₹1,950</span>
        </div>
      </div>
      <div className="mt-3.5 flex h-10 items-center justify-center rounded-full bg-white text-sm font-medium text-capital-purple">Pay ₹1,950</div>
    </div>
  );
}

/** Placing a pupil marker with the zoomed-in view, AI and manual values side by side. */
export function MarkerArt() {
  return (
    <div className={CARD}>
      <p className={CAPTION}>iPad · align the pupil marker</p>
      <svg viewBox="0 0 300 150" className="block w-full" fill="none" aria-hidden="true">
        <rect x="18" y="38" width="112" height="74" rx="24" stroke="rgba(255,255,255,.45)" strokeWidth="1.5" />
        <rect x="170" y="38" width="112" height="74" rx="24" stroke="rgba(255,255,255,.45)" strokeWidth="1.5" />
        <path d="M130 66c12-12 28-12 40 0" stroke="rgba(255,255,255,.45)" strokeWidth="1.5" />
        <circle cx="74" cy="75" r="9" stroke="rgba(255,255,255,.35)" />
        <circle cx="226" cy="75" r="9" stroke="rgba(255,255,255,.35)" />
        <path d="M226 58v34M209 75h34" stroke="#fea3e5" strokeWidth="1.5" />
        <circle cx="226" cy="75" r="2.5" fill="#fea3e5" />
        <circle cx="262" cy="30" r="26" fill="#0f0f0f" stroke="#f9f6f1" strokeWidth="1.5" />
        <circle cx="262" cy="30" r="13" stroke="rgba(255,255,255,.35)" />
        <path d="M262 10v40M242 30h40" stroke="#fea3e5" strokeWidth="1.5" />
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {["AI", "Manual"].map((k, i) => (
          <div key={k} className="rounded-xl border border-white/[0.12] px-3 py-2.5">
            <p className="m-0 text-xs font-medium leading-none text-white/55">{k}</p>
            <i className={cn("mt-2 block h-1.5 rounded-full", i ? "w-[88%] bg-white" : "w-[80%] bg-brand-300")} />
          </div>
        ))}
      </div>
    </div>
  );
}
