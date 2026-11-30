import { About } from "./about";
import { Contact } from "./contact";
import { Footer } from "./footer";
import { Header } from "./header";
import { Hero } from "./hero";
import { Work } from "./work";

/**
 * The main site at /, in the SAHI brand: who Suhas is, the work at Lenskart and the concepts,
 * a little about him, how to reach him, and Silicon Garden at the very end.
 * White, Capital Black and Capital Purple, with a display serif for headlines and a sans for the rest.
 * The eight earlier versions of the home page live at /v1 to /v8; /v8 is this layout before the SAHI restyle.
 */
export function Portfolio() {
  return (
    <div className="sahi min-h-dvh bg-white font-sahi-sans text-capital-black [color-scheme:light]">
      <a href="#main" className="sr-only rounded-full bg-capital-purple px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">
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
