import { ArrowUpRight } from "lucide-react";

import { CopyEmail } from "@/components/home-v3/copy-email";
import { Btn, btn } from "@/components/home/ui";
import { EMAIL } from "@/lib/career";
import { cn } from "@/lib/utils";

import { DISPLAY, FOCUS, MONO, WRAP } from "./ui";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={cn(WRAP, "scroll-mt-4 py-24 lg:py-32")}>
      <div className="grain grain-soft relative rounded-3xl bg-flame p-6 text-ink sm:p-10 lg:p-14">
        <div className="relative z-10">
          <p className={cn("m-0 text-ink/70", MONO)}>03 — Contact</p>
          <h2 id="contact-title" className={cn("m-0 mt-8 max-w-[14ch] text-[clamp(44px,8vw,112px)]", DISPLAY)}>
            Let’s make something simple.
          </h2>
          <p className="m-0 mt-6 max-w-[40ch] text-lg leading-[1.45] text-ink/75">Open to full-time product design roles. Send me the role, the team and the problem, and I’ll reply with a time to talk.</p>
          <div className="mt-10 flex flex-col justify-between gap-8 lg:mt-14 lg:flex-row lg:items-end">
            <a href={`mailto:${EMAIL}`} className={cn("flex w-fit items-center gap-2 rounded text-[22px] leading-[1.1] [overflow-wrap:anywhere] sm:text-2xl tracking-[-0.02em] text-ink underline decoration-ink/40 underline-offset-[6px] hover:decoration-ink lg:text-4xl", FOCUS)}>
              {EMAIL}
              <ArrowUpRight className="size-6 shrink-0 lg:size-8" strokeWidth={1.5} aria-hidden="true" />
            </a>
            <div className="flex flex-wrap gap-2">
              <CopyEmail className={btn("ink", "h-10 border-0 px-4")} />
              <Btn href="/resume" tone="line-ink" className="h-10 px-4">
                Résumé
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
