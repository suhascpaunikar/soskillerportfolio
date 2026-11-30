import type { Metadata } from "next";

import { EditSuite } from "@/components/edit-suite/edit-suite";

export const metadata: Metadata = { title: "Version 1, the edit suite" };

/** The first home page: the career as an edit suite's timeline. */
export default function Page() {
  return <EditSuite />;
}
