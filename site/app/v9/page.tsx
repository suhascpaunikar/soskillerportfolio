import type { Metadata } from "next";

import { HomeV9 } from "@/components/home-v9/home-v9";
import { NOINDEX } from "@/lib/site";

export const metadata: Metadata = { title: "Home, version 9", robots: NOINDEX };

export default function Page() {
  return <HomeV9 />;
}
