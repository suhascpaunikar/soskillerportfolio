import type { Metadata } from "next";

import { HomeV11 } from "@/components/home-v11/home-v11";

export const metadata: Metadata = { title: "Home, version 11" };

export default function Page() {
  return <HomeV11 />;
}
