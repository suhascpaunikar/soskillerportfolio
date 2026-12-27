import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { CopyEmail } from "@/components/home-v3/copy-email";
import { Button, button } from "@/components/portfolio/button";
import { DISPLAY, FOCUS, LABEL, WRAP } from "@/components/portfolio/ui";
import { EMAIL } from "@/lib/career";
import { INTRO, LOOKING, NOW, UPDATED } from "@/lib/now";
import { cn } from "@/lib/utils";

import { Shell } from "./shell";

const updated = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(UPDATED));

const number = (i: number) => String(i + 1).padStart(2, "0");

const LINK = cn("flex w-fit items-center gap-1.5 rounded py-1.5 text-[15px] font-medium leading-none text-capital-purple no-underline hover:underline hover:underline-offset-4", FOCUS);

/** What Suhas is doing at present. All of its words are in lib/now.ts. */
export function Now() {
  return (
    <Shell current="/now">
      <div className={cn(WRAP, "pb-14 pt-12 lg:pb-20 lg:pt-20")}>
        <p className={cn("m-0 flex items-center gap-2.5", LABEL, "text-sm text-grey-600")}>
          <i aria-hidden="true" className="block size-2 rounded-full bg-market-up" />
          <span>
            Last updated <time dateTime={UPDATED}>{updated}</time>
          </span>
        </p>
        <h1 className={cn("m-0 mt-5 text-[clamp(64px,10vw,136px)] text-capital-black", DISPLAY)}>Now</h1>
        <p className="m-0 mt-5 text-lg leading-[1.5] text-grey-600">{INTRO}</p>
      </div>

      <div className={WRAP}>
        {NOW.map((item, i) => (
          <section key={item.id} aria-labelledby={`now-${item.id}`} className="grid gap-5 border-t border-grey-200 py-10 lg:grid-cols-[1fr_2fr] lg:py-14">
            <p className={cn("m-0 flex gap-3 text-sm", LABEL)}>
              <span className="text-capital-purple">{number(i)}</span>
              {item.label}
            </p>
            <div>
              <h2 id={`now-${item.id}`} className={cn("m-0 max-w-[20ch] text-[clamp(34px,4.4vw,60px)] text-capital-black", DISPLAY, "leading-[1.04]")}>
                {item.title}
              </h2>
              {item.line && <p className="m-0 mt-5 max-w-[46ch] text-lg leading-[1.5] text-grey-600">{item.line}</p>}
              {item.links && (
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {item.links.map((l) =>
                    l.href.startsWith("https://") ? (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={LINK}>
                        {l.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link key={l.href} href={l.href} className={LINK}>
                        {l.label} <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    ),
                  )}
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="now-looking" className={cn(WRAP, "pb-24 pt-4 lg:pb-32")}>
        <div className="rounded-[32px] bg-capital-purple p-6 text-white sm:p-10 lg:p-14">
          <p className={cn("m-0 flex gap-3 text-sm", LABEL, "text-white/75")}>
            <span className="text-brand-300">{number(NOW.length)}</span>
            {LOOKING.label}
          </p>
          <h2 id="now-looking" className={cn("m-0 mt-8 max-w-[16ch] text-[clamp(38px,6vw,84px)]", DISPLAY)}>
            {LOOKING.title}
          </h2>
          <p className="m-0 mt-6 max-w-[40ch] text-lg leading-[1.5] text-white/80">{LOOKING.line}</p>
          <div className="mt-10 flex flex-wrap gap-2">
            <Button href={`mailto:${EMAIL}`} tone="white" arrow>
              Email me
            </Button>
            <CopyEmail className={button("line-white")} />
            <Button href="/resume" tone="line-white">
              Résumé
            </Button>
          </div>
        </div>
      </section>
    </Shell>
  );
}
