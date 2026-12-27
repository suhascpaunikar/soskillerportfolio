import type { Metadata } from "next";

import { Home } from "@/components/home/home";
import { NOINDEX } from "@/lib/site";

export const metadata: Metadata = { title: "Home, version 2", robots: NOINDEX };

export default function Page() {
  return <Home />;
}
