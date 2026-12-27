import type { Metadata } from "next";

import { CaseStudyPage } from "@/components/case-study/case-study";
import { pickup } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: `/work/${pickup.slug}`,
  ...pickup.meta,
  type: "article",
  preview: { src: "/og/pickup-in-store.png", alt: "Reviving store pickup at Lenskart: 23 in 100 online orders now picked up in store, 2.5× fewer returns, +20 NPS." },
});

export default function Page() {
  return <CaseStudyPage study={pickup} />;
}
