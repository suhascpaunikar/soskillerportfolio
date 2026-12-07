import type { Metadata } from "next";

import { HomeV9 } from "@/components/home-v9/home-v9";

export const metadata: Metadata = { title: "Home, version 9" };

export default function Page() {
  return <HomeV9 />;
}
