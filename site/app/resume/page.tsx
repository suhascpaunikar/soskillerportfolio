import type { Metadata } from "next";

import { ResumePage } from "@/components/about-resume/resume-page";

import "./print.css";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Résumé of Suhas Paunikar, product designer: experience at Lenskart and Ting, measured results, skills and contact.",
};

export default function Page() {
  return <ResumePage />;
}
