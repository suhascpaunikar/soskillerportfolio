import type { Metadata } from "next";

import { HomeV3 } from "@/components/home-v3/home-v3";
import { NOINDEX } from "@/lib/site";

export const metadata: Metadata = { title: "Home, version 3", robots: NOINDEX };

export default function Page() {
  return <HomeV3 />;
}
