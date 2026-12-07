import { MARK } from "@/components/home-v9/ui";

/**
 * The pinned message's picture, after the taste's signature: one orange paper object on a
 * wireframe globe with mono coordinates. V9 drew a folder; the inbox draws an envelope, opened,
 * with a letter rising out of it and two more envelopes under it. Drawn on a 760 × 340 grid; on
 * phones it crops at the sides.
 */
export function EnvelopeArt() {
  const pocket = "M228 108 L380 196 L532 108 V284 a6 6 0 0 1 -6 6 H234 a6 6 0 0 1 -6 -6 Z";
  return (
    <svg
      viewBox="0 0 760 340"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="An open orange envelope with a letter rising out of it that reads await suhas.ship(idea), stamped Designed and shipped, on two more envelopes marked Product design and AI builds, over a wireframe globe marked with the years Suhas worked at Ting, 10k Designers and Lenskart"
      className="block size-full"
    >
      <defs>
        <linearGradient id="v11-hfade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".14" stopColor="#fff" stopOpacity="1" />
          <stop offset=".86" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="v11-edges">
          <rect width="760" height="340" fill="url(#v11-hfade)" />
        </mask>
        <linearGradient id="v11-inside" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a3d03" />
          <stop offset="1" stopColor="#b84a05" />
        </linearGradient>
        <linearGradient id="v11-flap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d35a07" />
          <stop offset="1" stopColor="#b04704" />
        </linearGradient>
        <filter id="v11-noise" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 .2  0 0 0 0 .08  0 0 0 0 0  0 0 0 .22 0" />
        </filter>
        <clipPath id="v11-pocket">
          <path d={pocket} />
        </clipPath>
      </defs>

      <rect width="760" height="340" fill="#111010" />

      {/* The globe, fading out at the sides. */}
      <g fill="none" stroke="#3a3431" strokeWidth="1.2" mask="url(#v11-edges)">
        <ellipse cx="380" cy="760" rx="1000" ry="600" />
        <ellipse cx="380" cy="760" rx="760" ry="600" />
        <ellipse cx="380" cy="760" rx="520" ry="600" />
        <ellipse cx="380" cy="760" rx="260" ry="600" />
        <line x1="380" y1="160" x2="380" y2="340" />
        <ellipse cx="380" cy="205" rx="330" ry="26" />
        <ellipse cx="380" cy="262" rx="520" ry="44" />
        <ellipse cx="380" cy="330" rx="680" ry="60" />
      </g>

      {/* Places on the timeline, as coordinates. Phones crop the sides, so they go there. */}
      <g className="font-mono max-sm:hidden" fontSize="12">
        <circle cx="84" cy="226" r="4.5" fill="#f06000" />
        <text x="98" y="240" fill="#ffffff">{"{2022, Ting}"}</text>
        <circle cx="52" cy="290" r="4.5" fill="#f06000" />
        <text x="66" y="304" fill="#6b6866">{"{2023, 10k Designers}"}</text>
        <circle cx="590" cy="198" r="4.5" fill="#f06000" />
        <text x="604" y="212" fill="#ffffff">{"{2024, Lenskart}"}</text>
        <circle cx="616" cy="268" r="4.5" fill="#f06000" />
        <text x="630" y="282" fill="#6b6866">{"{2026, now}"}</text>
      </g>

      {/* Two envelopes underneath, sky then sand, showing only their bottom edges. */}
      <path d="M252 130h256v188a6 6 0 0 1-6 6H258a6 6 0 0 1-6-6z" fill="#accae2" />
      <text x="494" y="319" textAnchor="end" className="font-mono" fontSize="11" letterSpacing=".22" fill="#6f8aa3">
        AI BUILDS
      </text>
      <path d="M240 120h280v182a6 6 0 0 1-6 6H246a6 6 0 0 1-6-6z" fill="#cab4a0" />
      <text x="506" y="302.5" textAnchor="end" className="font-mono" fontSize="11" letterSpacing=".22" fill="#8f7d6e">
        PRODUCT DESIGN
      </text>

      {/* The orange envelope: its open flap, the inside, the letter, then the front pocket. */}
      <path d="M232 106 L372 33 Q380 29 388 33 L528 106 Z" fill="url(#v11-flap)" />
      <rect x="228" y="104" width="304" height="186" rx="6" fill="url(#v11-inside)" />
      <path d="M252 46 H490 L508 64 V250 H252 Z" fill="#eaeae6" />
      <text x="272" y="82" className="font-mono" fontSize="13" fill="#a3a29f">
        await <tspan fill="#111010">suhas.ship</tspan>(idea)
      </text>
      <rect x="272" y="96" width="196" height="5" rx="2.5" fill="#111010" opacity=".12" />
      <rect x="272" y="110" width="150" height="5" rx="2.5" fill="#111010" opacity=".12" />

      <path d={pocket} fill="#ff6600" />
      <g clipPath="url(#v11-pocket)">
        <rect x="228" y="104" width="304" height="186" filter="url(#v11-noise)" />
      </g>
      <path d="M228.5 108.5 L380 196 L531.5 108.5" fill="none" stroke="#ffb98a" strokeOpacity=".6" strokeWidth="1.2" strokeLinejoin="round" />

      {/* A postage stamp carrying the mark. */}
      <rect x="246" y="160" width="40" height="48" fill="#eaeae6" />
      <g fill="#ff6600">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <circle key={`t${i}`} cx={248 + i * 6} cy="160" r="1.6" />
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <circle key={`b${i}`} cx={248 + i * 6} cy="208" r="1.6" />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <circle key={`l${i}`} cx="246" cy={162 + i * 6} r="1.6" />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <circle key={`r${i}`} cx="286" cy={162 + i * 6} r="1.6" />
        ))}
      </g>
      <rect x="250.5" y="164.5" width="31" height="39" fill="none" stroke="#ff6600" strokeWidth="1" />
      <g transform="translate(254 172) scale(.75)" fill="#ff6600">
        {MARK.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      <text x="518" y="278" textAnchor="end" className="font-mono" fontSize="13" letterSpacing=".26" fill="#b84a05">
        DESIGNED &amp; SHIPPED
      </text>
    </svg>
  );
}
