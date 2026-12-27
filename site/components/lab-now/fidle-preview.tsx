"use client";

import { Play, Square } from "lucide-react";
import { useState } from "react";

import { button } from "@/components/portfolio/button";
import { VISUALS } from "@/lib/portfolio";

/** A still in fidle's grey metal until the visitor asks for the real thing, so the page loads no live embed by itself. */
export function FidlePreview() {
  const [live, setLive] = useState(false);
  const visual = VISUALS[0];
  return (
    <div className="absolute inset-0 overflow-hidden bg-grey-300">
      {live ? (
        <iframe src={visual.src} title={`${visual.effect}, a live visual made in fidle.app`} className="absolute inset-0 size-full border-0" />
      ) : (
        <div
          aria-hidden="true"
          className="absolute -inset-16 bg-[repeating-conic-gradient(from_20deg_at_30%_120%,#ecebe6_0deg,#8e8d88_7deg,#dcdbd6_11deg,#55544f_15deg,#c9c8c3_19deg,#ecebe6_26deg)] blur-[14px]"
        />
      )}
      <button type="button" onClick={() => setLive(!live)} className={button("white", "absolute bottom-4 left-4 focus-visible:outline-capital-purple")}>
        {live ? <Square className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
        {live ? "Stop" : "Play it live"}
      </button>
    </div>
  );
}
