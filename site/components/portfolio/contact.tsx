import { ArrowUpRight } from "lucide-react";

import { CopyEmail } from "@/components/home-v3/copy-email";
import { EMAIL } from "@/lib/career";
import { cn } from "@/lib/utils";

import { Button, button } from "./button";
import { DISPLAY, LABEL, WRAP } from "./ui";

/** Contact, the page's big brand moment: white on Capital Purple. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={cn(WRAP, "scroll-mt-4 py-24 lg:py-32")}>
      <div className="rounded-[32px] bg-capital-purple p-6 text-white sm:p-10 lg:p-14">
        <p className={cn("m-0 flex gap-3 text-sm", LABEL, "text-white/75")}>
          <span className="text-brand-300">03</span>
          Contact
        </p>
        <h2 id="contact-title" className={cn("m-0 mt-8 max-w-[14ch] text-[clamp(44px,8vw,112px)]", DISPLAY)}>
          Let’s make something simple.
        </h2>
        <p className="m-0 mt-6 max-w-[40ch] text-lg leading-[1.5] text-white/80">Open to full-time product design roles. Send me the role, the team and the problem, and I’ll reply with a time to talk.</p>
        <div className="mt-10 flex flex-col justify-between gap-8 lg:mt-14 lg:flex-row lg:items-end">
          <a
            href={`mailto:${EMAIL}`}
            className="flex w-fit items-center gap-2 rounded text-[22px] leading-[1.1] tracking-[-0.01em] text-white underline decoration-brand-300/70 underline-offset-[6px] [overflow-wrap:anywhere] outline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-white sm:text-2xl lg:text-4xl"
          >
            {EMAIL}
            <ArrowUpRight className="size-6 shrink-0 lg:size-8" strokeWidth={1.5} aria-hidden="true" />
          </a>
          <div className="flex flex-wrap gap-2">
            <CopyEmail className={button("white")} />
            <Button href="/resume" tone="line-white">
              Résumé
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
