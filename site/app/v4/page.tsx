import type { Metadata } from "next";

import { HomeV4 } from "@/components/home-v4/home-v4";
import { NOINDEX } from "@/lib/site";

export const metadata: Metadata = { title: "Home, version 4", robots: NOINDEX };

export default function Page() {
  return <HomeV4 />;
}
