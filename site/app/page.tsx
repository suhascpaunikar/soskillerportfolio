import type { Metadata } from "next";

import { Portfolio } from "@/components/portfolio/portfolio";
import { pageMetadata, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ path: "/", title: SITE_TITLE, description: SITE_DESCRIPTION });

export default function Page() {
  return <Portfolio />;
}
