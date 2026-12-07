import { cn } from "@/lib/utils";

import { SHIPPED } from "./data";
import { Experiments } from "./experiments";
import { Footer } from "./footer";
import { Header } from "./header";
import { Hero } from "./hero";
import { Shipped } from "./shipped";
import { Divider, SectionHead, WRAP } from "./ui";

/**
 * Version 9: the home page from the Figma "Wireframe - 5", built with the taste in taste/agentmail.
 * Warm near-black, regular-weight sans with mono capitals, one orange paper object, paper buttons.
 * Mono nav, a hero with Suhas's intro, Shipped (four folders and their outcomes), Experiments
 * (a sideways row of builds and concepts), and contact over a giant faint name.
 */
export function HomeV9() {
  return (
    <div className="v9 min-h-dvh bg-(--taste-ground) font-figtree text-white antialiased [color-scheme:dark]">
      <a href="#main" className="sr-only rounded-[6px] bg-(--taste-paper) px-3 py-2 text-(--taste-ground) focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <section id="shipped" aria-labelledby="shipped-title" className={cn(WRAP, "scroll-mt-6 pt-20")}>
          <SectionHead id="shipped-title" title={SHIPPED.title} intro={SHIPPED.intro} />
          <Shipped className="mt-16" />
          <Divider className="mt-20" />
        </section>
        <Experiments />
      </main>
      <Footer />
    </div>
  );
}
