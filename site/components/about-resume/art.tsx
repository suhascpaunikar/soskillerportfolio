/** Two drawings for /about, in the manner of the case study art on the main page. Decorative. */

/** An edit timeline: the campaign clips from OML, a cut, and the playhead on it. */
export function FilmArt() {
  const clip = "flex h-11 items-center overflow-hidden whitespace-nowrap rounded-lg px-3 text-[13px] font-medium leading-none";
  return (
    <div className="relative w-full max-w-[400px] rounded-2xl border border-white/[0.16] bg-white/[0.04] p-4">
      <div className="flex justify-between border-b border-white/[0.14] pb-3">
        {Array.from({ length: 13 }, (_, i) => (
          <i key={i} className={i % 4 ? "block h-1.5 w-px bg-white/30" : "block h-3 w-px bg-white/60"} />
        ))}
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <div className="flex gap-1">
          <span className={`${clip} flex-[5] bg-white/[0.14] text-white`}>Netflix</span>
          <span className={`${clip} flex-[4] bg-white/[0.14] text-white`}>Prime</span>
        </div>
        <div className="flex gap-1">
          <span className={`${clip} flex-[3] bg-white/[0.14] text-white`}>Tinder</span>
          <span className={`${clip} flex-[2] border border-dashed border-white/30 text-white/60`}>Cut</span>
          <span className={`${clip} flex-[4] bg-white/[0.14] text-white`}>HDFC Life</span>
        </div>
        <svg viewBox="0 0 360 32" className="mt-1 block w-full" fill="none">
          {Array.from({ length: 60 }, (_, i) => {
            const h = 4 + Math.round(12 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.23)));
            return <path key={i} d={`M${i * 6 + 3} ${16 - h}v${h * 2}`} stroke="rgba(255,255,255,.35)" strokeWidth="2" strokeLinecap="round" />;
          })}
        </svg>
      </div>
      <i className="absolute bottom-3 left-[calc(55.56%-2px)] top-3 block w-0.5 rounded-full bg-brand-300" />
      <i className="absolute left-[calc(55.56%-2px)] top-2.5 block size-3 -translate-x-[5px] rounded-full bg-brand-300" />
    </div>
  );
}

/** An order ticket on the kitchen rail. The items are bars: there is no menu to quote yet. */
export function KitchenArt() {
  return (
    <div className="relative w-full max-w-[260px] pt-5">
      <i className="absolute inset-x-[-28px] top-0 block h-7 rounded-full bg-capital-purple" />
      <div className="rounded-b-2xl bg-white px-5 pb-6 pt-8 shadow-[0_16px_40px_rgb(102_3_60/0.16)]">
        <p className="m-0 text-xs font-medium leading-none text-grey-600">Order ticket</p>
        <p className="m-0 mt-2.5 font-sahi-display text-[28px] leading-none tracking-[-0.02em] text-capital-black">Saoji Spice</p>
        <div className="mt-5 flex flex-col gap-3.5 border-y border-dashed border-grey-300 py-5">
          {["w-[62%]", "w-[78%]", "w-[48%]"].map((w) => (
            <div key={w} className="flex items-center gap-3">
              <i className="block size-3.5 shrink-0 rounded border-[1.5px] border-capital-purple" />
              <i className={`block h-2 rounded-full bg-grey-200 ${w}`} />
            </div>
          ))}
        </div>
        <div className="mt-5 flex h-9 items-center justify-center rounded-full bg-capital-purple text-[13px] font-medium text-white">Ready for pickup</div>
      </div>
    </div>
  );
}
