import type { Metadata } from "next";

import { HomeV11 } from "@/components/home-v11/home-v11";
import { NOINDEX } from "@/lib/site";

export const metadata: Metadata = { title: "Home, version 11", robots: NOINDEX };

export default function Page() {
  return <HomeV11 />;
}
