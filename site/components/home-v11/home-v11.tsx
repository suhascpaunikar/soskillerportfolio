import { measurements, pickup } from "@/lib/case-studies";

import { Inbox } from "./inbox";

/**
 * Version 11: the inbox. The same words as V9 in another layout, still in the agentmail taste,
 * and a nod to what agentmail makes: the home page is a mail app, and every project is a message.
 * The two written case studies lend their ledes here, on the server, so their full text stays out
 * of the page's JavaScript.
 */
export function HomeV11() {
  return (
    <div className="v11 min-h-dvh bg-(--taste-ground) font-figtree text-white antialiased [color-scheme:dark]">
      <Inbox ledes={{ pickup: pickup.lede, measure: measurements.lede }} />
    </div>
  );
}
