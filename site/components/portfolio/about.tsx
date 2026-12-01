import { cn } from "@/lib/utils";

import { ABOUT } from "./copy";
import { LABEL, WRAP } from "./ui";
import { SectionHead } from "./work";

/** About, on Spring Wood. Labels here use the darker grey, which keeps its contrast on the warm ground. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-4 bg-spring-wood">
      <div className={cn(WRAP, "py-24 lg:py-32")}>
        <SectionHead index="02" label="About" id="about-title" title={ABOUT.title} tone="warm" />
        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_2fr]">
          <div aria-hidden="true" className="hidden lg:block" />
          <div className="grid gap-12 xl:grid-cols-[1.3fr_1fr]">
            <div className="flex max-w-[56ch] flex-col gap-8 text-lg leading-[1.6] text-grey-700 lg:text-xl lg:leading-[1.55]">
              <p className="m-0">{ABOUT.intro}</p>
              {ABOUT.qa.map((item) => (
                <div key={item.q}>
                  <h3 className={cn("m-0", LABEL, "text-sm text-grey-600")}>{item.q}</h3>
                  <p className="m-0 mt-2">{item.a}</p>
                </div>
              ))}
            </div>
            <dl className="m-0 h-fit border-t border-warm-200">
              {ABOUT.details.map((d) => (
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
