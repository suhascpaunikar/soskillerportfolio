import type { Metadata } from "next";

import { CaseStudyPage } from "@/components/case-study/case-study";
import { measurements } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: `/work/${measurements.slug}`,
  ...measurements.meta,
  type: "article",
  preview: { src: "/og/ai-progressive-measurements.png", alt: "Progressive lens measurements any store staff can take: 70% faster, live in every Lenskart store in India." },
});

export default function Page() {
  return <CaseStudyPage study={measurements} />;
}
