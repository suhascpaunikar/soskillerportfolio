import type { Metadata } from "next";

import { Lab } from "@/components/lab-now/lab";

export const metadata: Metadata = {
  title: "Lab",
  description: "fidle.app and Silicon Garden, both built with AI, and four design concepts by Suhas Paunikar.",
};

export default function Page() {
  return <Lab />;
}
