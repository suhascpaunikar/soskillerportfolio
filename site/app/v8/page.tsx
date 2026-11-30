import type { Metadata } from "next";

import { HomeV8 } from "@/components/home-v8/home-v8";

export const metadata: Metadata = { title: "Home, version 8" };

export default function Page() {
  return <HomeV8 />;
}
