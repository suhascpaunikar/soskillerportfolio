import { EMAIL } from "@/lib/career";
import { measurements, pickup } from "@/lib/case-studies";
import type { CaseStudy } from "@/lib/case-studies";
import { PUBLIC_PAGES } from "@/lib/pages";
import { EXPERIENCE } from "@/lib/profile";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

// The static export needs this and the normal build refuses it, so this file is only part of the Pages build (see pageExtensions in next.config.ts).
export const dynamic = "force-static";

const results = (study: CaseStudy) => study.stats.map((s) => `  - ${s.value}: ${s.label}`).join("\n");
const role = (study: CaseStudy) => study.facts.find((f) => f.label === "Role")?.value;

/** /llms.txt: a short summary of the site for AI tools. Every fact comes from the site's own content files. */
export function GET() {
  const text = `# ${SITE_NAME}

> Product designer with 4 years of experience, most recently at Lenskart, and an AI builder. Open to full-time roles.

## Pages

${PUBLIC_PAGES.map((p) => `- [${p.title}](${absoluteUrl(p.path)}): ${p.description}`).join("\n")}

## Results at Lenskart

${[pickup, measurements].map((s) => `- ${s.name}. Role: ${role(s)}.\n${results(s)}`).join("\n")}

## Experience

${EXPERIENCE.map((e) => `- ${e.company}, ${e.role}, ${e.dates}.`).join("\n")}
- Before design: film editor at OML, and founder of a cloud kitchen.

## Built with AI

- [fidle.app](https://fidle.app): a shader editor for images, video and 3D.
- [Silicon Garden](${absoluteUrl("/lab/silicon-garden")}): an interactive 3D tree of light.

## Contact

- Email: ${EMAIL}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
