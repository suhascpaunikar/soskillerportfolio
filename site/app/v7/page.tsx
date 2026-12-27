import type { Metadata } from "next";

import { HomeV7 } from "@/components/home-v7/home-v7";
import { NOINDEX } from "@/lib/site";

export const metadata: Metadata = { title: "Home, version 7", robots: NOINDEX };

export default function Page() {
  return <HomeV7 />;
}
