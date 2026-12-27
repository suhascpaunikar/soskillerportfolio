import type { Metadata } from "next";

import { HomeV8 } from "@/components/home-v8/home-v8";
import { NOINDEX } from "@/lib/site";

export const metadata: Metadata = { title: "Home, version 8", robots: NOINDEX };

export default function Page() {
  return <HomeV8 />;
}
