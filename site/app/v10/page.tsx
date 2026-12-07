import type { Metadata } from "next";

import { HomeV10 } from "@/components/home-v10/home-v10";

export const metadata: Metadata = { title: "Home, version 10" };

export default function Page() {
  return <HomeV10 />;
}
