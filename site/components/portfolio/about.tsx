import { cn } from "@/lib/utils";

import { LABEL, WRAP } from "./ui";
import { SectionHead } from "./work";

const DETAILS = [
  { k: "Focus", v: "Checkout, in-store tools and AI features" },
  { k: "Tools", v: "Figma, Framer and Claude Code" },
  { k: "Way in", v: "10k Designers, cohort 8" },
  { k: "Before design", v: "Film editor at OML, then founder of Saoji Spice, a cloud kitchen" },
];

/** About, on Spring Wood. Labels here use the darker grey, which keeps its contrast on the warm ground. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-4 bg-spring-wood">
      <div className={cn(WRAP, "py-24 lg:py-32")}>
        <SectionHead index="02" label="About" id="about-title" title="A little about me." tone="warm" />
        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_2fr]">
          <div aria-hidden="true" className="hidden lg:block" />
          <div className="grid gap-12 xl:grid-cols-[1.3fr_1fr]">
            <div className="flex max-w-[56ch] flex-col gap-5 text-lg leading-[1.6] text-grey-700 lg:text-xl lg:leading-[1.55]">
              <p className="m-0">
                I like keeping things simple. For four years I’ve designed checkout, in-store and AI products for shoppers and the store staff who serve them. I enjoy taking a flow with too many steps and cutting it down until it just makes sense.
              </p>
              <p className="m-0">I also build. AI is part of how I research, prototype and write, and with Claude Code I ship working tools of my own, like fidle.app and Silicon Garden.</p>
              <p className="m-0 text-grey-600">Before design I edited films and ran a cloud kitchen. Both taught me to cut whatever doesn’t need to be there.</p>
            </div>
            <dl className="m-0 h-fit border-t border-warm-200">
              {DETAILS.map((d) => (
                <div key={d.k} className="border-b border-warm-200 py-4">
                  <dt className={cn(LABEL, "text-grey-600")}>{d.k}</dt>
                  <dd className="m-0 mt-2 text-base leading-[1.45] text-capital-black">{d.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
