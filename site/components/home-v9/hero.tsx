import { cn } from "@/lib/utils";

import { HERO } from "./data";
import { Divider, WRAP } from "./ui";

/** Suhas's mark, a clapper slate in three strokes (as in components/home/ui), on a 32-unit grid. */
const MARK = ["M3 9.2 26.6 3l1.3 4.8L4.3 14z", "M4 15h24v3.4H4z", "M4 20.2h24V26a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"];

/**
 * The signature, after taste/agentmail: one orange paper object under the headline, on a wireframe
 * globe with mono coordinates. Here the object is a portfolio folder, and the coordinates are the
 * places on the career timeline. Drawn on a 1200 × 468 grid; on narrow screens it crops at the sides.
 */
function HeroArt() {
  return (
    <svg
      viewBox="0 0 1200 468"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="An orange paper folder stamped Designed and shipped, with a code tab and two sheets under it, on a wireframe globe marked with the years Suhas worked at Ting, 10k Designers and Lenskart"
      className="block size-full"
    >
      <defs>
        <pattern id="v9-glyphs" width="140" height="70" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#1d1c1a" strokeWidth="2" strokeLinejoin="round">
            <path d="M18 30h26v14a2 2 0 0 1-2 2H20a2 2 0 0 1-2-2z" />
            <path d="M18 29.5l24.5-6 1.2 4.4-24.5 6z" />
            <path d="M94 18l13 32 4-13 13-4z" />
          </g>
        </pattern>
        <linearGradient id="v9-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="v9-glyph-mask">
          <rect width="1200" height="260" fill="url(#v9-fade)" />
        </mask>
        <linearGradient id="v9-hfade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".1" stopColor="#fff" stopOpacity="1" />
          <stop offset=".9" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="v9-edges">
          <rect width="1200" height="468" fill="url(#v9-hfade)" />
        </mask>
        <linearGradient id="v9-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ce5604" />
          <stop offset="1" stopColor="#bd4e04" />
        </linearGradient>
        <linearGradient id="v9-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#782800" stopOpacity=".45" />
          <stop offset="1" stopColor="#782800" stopOpacity="0" />
        </linearGradient>
        <filter id="v9-noise" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 .2  0 0 0 0 .08  0 0 0 0 0  0 0 0 .22 0" />
        </filter>
        <clipPath id="v9-body">
          <rect x="380" y="142" width="440" height="200" rx="6" />
        </clipPath>
      </defs>

      <rect width="1200" height="468" fill="#111010" />
      <g mask="url(#v9-edges)">
        <rect width="1200" height="260" fill="url(#v9-glyphs)" mask="url(#v9-glyph-mask)" />
      </g>

      <g fill="none" stroke="#3a3431" strokeWidth="1.3" mask="url(#v9-edges)">
        <ellipse cx="600" cy="900" rx="1250" ry="760" />
        <ellipse cx="600" cy="900" rx="1020" ry="760" />
        <ellipse cx="600" cy="900" rx="760" ry="760" />
        <ellipse cx="600" cy="900" rx="480" ry="760" />
        <ellipse cx="600" cy="900" rx="220" ry="760" />
        <line x1="600" y1="140" x2="600" y2="468" />
        <ellipse cx="600" cy="180" rx="400" ry="36" />
        <ellipse cx="600" cy="240" rx="620" ry="56" />
        <ellipse cx="600" cy="310" rx="788" ry="74" />
        <ellipse cx="600" cy="390" rx="927" ry="92" />
        <ellipse cx="600" cy="480" rx="1041" ry="110" />
      </g>

      <g className="font-mono" fontSize="12">
        <circle cx="248" cy="318" r="4.5" fill="#f06000" />
        <text x="262" y="332" fill="#ffffff">{"{2022, Ting}"}</text>
        <circle cx="232" cy="392" r="4.5" fill="#f06000" />
        <text x="246" y="406" fill="#6b6866">{"{2023, 10k Designers}"}</text>
        <circle cx="898" cy="268" r="4.5" fill="#f06000" />
        <text x="912" y="282" fill="#ffffff">{"{2024, Lenskart}"}</text>
        <circle cx="930" cy="380" r="4.5" fill="#f06000" />
        <text x="944" y="394" fill="#6b6866">{"{2026, now}"}</text>
      </g>

      {/* The folder: back panel with its tab, a code chip tucked in, the front, and two sheets under it. */}
      <path d="M398 100V84a8 8 0 0 1 8-8h142a8 8 0 0 1 7 4.2L566 100z" fill="url(#v9-back)" />
      <rect x="386" y="96" width="428" height="60" rx="10" fill="url(#v9-back)" />
      <path d="M404 100h374l18 18v28H404z" fill="#eaeae6" />
      <text x="422" y="127" className="font-mono" fontSize="14" fill="#a3a29f">
        await <tspan fill="#111010">suhas.ship</tspan>(idea)
      </text>
      <g fill="none" stroke="#7d7c79" strokeWidth="1.5">
        <circle cx="736" cy="122" r="6.5" />
        <circle cx="756" cy="122" r="6.5" />
      </g>
      <circle cx="776" cy="122" r="6.5" fill="#3a3937" />

      <rect x="380" y="142" width="440" height="200" rx="6" fill="#ff6600" />
      <g clipPath="url(#v9-body)">
        <rect x="380" y="142" width="440" height="200" filter="url(#v9-noise)" />
        <rect x="380" y="142" width="440" height="16" fill="url(#v9-shade)" />
      </g>
      <g transform="translate(562 204) scale(2.4)">
        {MARK.map((d) => (
          <path key={`h${d}`} d={d} fill="#ffb98a" opacity=".4" transform="translate(-.45 -.45)" />
        ))}
        {MARK.map((d) => (
          <path key={`s${d}`} d={d} fill="#9a3f00" opacity=".45" transform="translate(.45 .45)" />
        ))}
        {MARK.map((d) => (
          <path key={d} d={d} fill="#f56200" />
        ))}
      </g>
      <text x="806" y="330" textAnchor="end" className="font-mono" fontSize="13" letterSpacing=".26" fill="#b84a05">
        DESIGNED &amp; SHIPPED
      </text>
      <path d="M388 342h424v26a6 6 0 0 1-6 6H394a6 6 0 0 1-6-6z" fill="#cab4a0" />
      <text x="798" y="366" textAnchor="end" className="font-mono" fontSize="12" letterSpacing=".24" fill="#8f7d6e">
        PRODUCT DESIGN
      </text>
      <path d="M400 374h400v20a6 6 0 0 1-6 6H406a6 6 0 0 1-6-6z" fill="#accae2" />
      <text x="786" y="393" textAnchor="end" className="font-mono" fontSize="12" letterSpacing=".24" fill="#6f8aa3">
        AI BUILDS
      </text>
    </svg>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className={WRAP}>
      <div className="h-[300px] overflow-hidden md:aspect-[1200/468] md:h-auto">
        <HeroArt />
      </div>
      <div id="about" className="mt-10 grid scroll-mt-6 gap-5 md:grid-cols-2">
        <h1 id="hero-title" className="m-0 text-[clamp(36px,4vw,48px)] font-normal leading-[1.04] tracking-[-0.01em] text-white">
          {HERO.title}
        </h1>
        <p className="m-0 text-lg leading-[1.32] tracking-[-0.01em] text-(--taste-ink-strong)">{HERO.line}</p>
      </div>
      <Divider className={cn("mt-16")} />
    </section>
  );
}
