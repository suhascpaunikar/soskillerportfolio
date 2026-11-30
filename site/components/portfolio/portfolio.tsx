import { About } from "./about";
import { Contact } from "./contact";
import { Footer } from "./footer";
import { Header } from "./header";
import { Hero } from "./hero";
import { Work } from "./work";

/**
 * The main site at /: who Suhas is, the work at Lenskart and the concepts, a little about him,
 * how to reach him, and Silicon Garden at the very end. Light and paper-toned, after V3.
 * The seven earlier versions of the home page live at /v1 to /v7.
 */
export function Portfolio() {
  return (
    <div className="v2 min-h-dvh bg-paper font-figtree text-ink [color-scheme:light]">
      <a href="#main" className="sr-only rounded-md bg-ink px-3 py-2 text-paper focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
