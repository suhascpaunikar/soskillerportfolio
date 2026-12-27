"use client";

import { Printer } from "lucide-react";

import { button } from "@/components/portfolio/button";

/** Opens the browser's print dialog, where the résumé can also be saved as a PDF. */
export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className={button("purple")}>
      <Printer className="size-4" strokeWidth={1.75} aria-hidden="true" />
      Print or save PDF
    </button>
  );
}
