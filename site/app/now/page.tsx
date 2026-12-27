import type { Metadata } from "next";

import { Now } from "@/components/lab-now/now";

export const metadata: Metadata = {
  title: "Now",
  description: "What Suhas Paunikar, a product designer, is working on, building and looking for at the moment.",
};

export default function Page() {
  return <Now />;
}
