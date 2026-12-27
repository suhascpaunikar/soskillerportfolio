import type { Metadata } from "next";

import { AboutPage } from "@/components/about-resume/about-page";

export const metadata: Metadata = {
  title: "About",
  description: "Suhas Paunikar edited films at OML and started a cloud kitchen before designing products at Ting and Lenskart. What each one taught.",
};

export default function Page() {
  return <AboutPage />;
}
