import Link from "next/link";
import type { ReactNode } from "react";

import { CopyEmail } from "@/components/home-v3/copy-email";
import { button } from "@/components/portfolio/button";
import { DISPLAY, FOCUS, LABEL, WRAP } from "@/components/portfolio/ui";
import { EMAIL } from "@/lib/career";
import { RESULTS } from "@/lib/profile";
import { cn } from "@/lib/utils";

import { BUILDS, EARLIER, JOBS, RESUME, SKILLS, TRAINING, type Job } from "./copy";
import { PageShell } from "./page-shell";
import { PrintButton } from "./print-button";

const LINK = cn("rounded text-inherit underline decoration-grey-300 decoration-1 underline-offset-4 transition-colors hover:decoration-capital-purple print:no-underline", FOCUS);
const DATES = "m-0 shrink-0 text-sm leading-[1.4] text-grey-500 tabular-nums print:text-[8.5pt] print:text-grey-600";
const BODY = "m-0 max-w-[62ch] text-base leading-[1.5] text-grey-600 print:max-w-none print:text-[9pt] print:leading-[1.4] print:text-grey-700";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-x-8 gap-y-6 border-t border-grey-200 py-10 lg:grid-cols-[1fr_3fr] lg:py-12 print:grid-cols-[28mm_1fr] print:gap-x-[6mm] print:gap-y-0 print:border-grey-300 print:py-[3.6mm]"
    >
      <h2 id={id} className={cn("m-0 text-[26px]", DISPLAY, "leading-[1.1] print:text-[12pt]")}>
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** A name with its dates at the far edge; on phones the dates drop below. */
function Row({ children, dates }: { children: ReactNode; dates: string }) {
  return (
    <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between print:flex-row print:items-baseline print:justify-between">
      {children}
      <p className={DATES}>{dates}</p>
    </div>
  );
}

function JobEntry({ job }: { job: Job }) {
  return (
    <li>
      <Row dates={job.dates}>
        <h3 className="m-0 text-xl font-medium leading-[1.3] tracking-[-0.01em] print:text-[10.5pt]">
          {job.company} <span className="font-normal text-grey-600">· {job.role}</span>
        </h3>
      </Row>
      {job.line && <p className={cn(BODY, "mt-1.5 print:mt-[0.5mm]")}>{job.line}</p>}
      {job.projects && (
        <ul className="m-0 mt-5 flex list-none flex-col gap-5 border-l-2 border-capital-purple p-0 pl-5 print:mt-[1.6mm] print:gap-[1.6mm] print:pl-[3mm]">
          {job.projects.map((p) => (
            <li key={p.title} className="break-inside-avoid">
              <Row dates={p.when}>
                <h4 className="m-0 text-[17px] font-medium leading-[1.4] print:text-[9.5pt]">
                  {p.href ? (
                    <Link href={p.href} className={LINK}>
                      {p.title}
                    </Link>
                  ) : (
                    p.title
                  )}
                </h4>
              </Row>
              <p className={cn(BODY, "mt-1 print:mt-0")}>{p.line}</p>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

const LIST = "m-0 flex list-none flex-col gap-9 p-0 print:gap-[2.6mm]";
const TIGHT = "m-0 flex list-none flex-col gap-5 p-0 print:gap-[1.4mm]";

/** /resume: one page to skim on screen, and one sheet of paper (print rules in app/resume/print.css). */
export function ResumePage() {
  return (
    <PageShell current="resume">
      <article className={cn(WRAP, "resume pb-12 lg:pb-16 print:max-w-none print:p-0")}>
        <header className="flex flex-col gap-8 pb-10 pt-12 lg:flex-row lg:items-end lg:justify-between lg:pb-14 lg:pt-20 print:block print:p-0 print:pb-[4mm]">
          <div>
            <h1 className={cn("m-0 text-[clamp(44px,7vw,96px)]", DISPLAY, "print:text-[25pt]")}>{RESUME.name}</h1>
            <p className="m-0 mt-4 text-xl font-medium leading-[1.3] text-capital-purple print:mt-[1.5mm] print:text-[11pt]">{RESUME.title}</p>
            <p className="m-0 mt-3 max-w-[48ch] text-lg leading-[1.5] text-grey-600 print:mt-[1mm] print:max-w-none print:text-[9.5pt] print:text-grey-700">{RESUME.line}</p>
            <p className="m-0 mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-base leading-[1.4] print:mt-[1.5mm] print:text-[9.5pt]">
              <a href={`mailto:${EMAIL}`} className={cn(LINK, "[overflow-wrap:anywhere]")}>
                {EMAIL}
              </a>
              <span className="flex items-center gap-2">
                <i aria-hidden="true" className="block size-2 rounded-full bg-market-up print:hidden" />
                {RESUME.status}
              </span>
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2 print:hidden">
            <PrintButton />
            <CopyEmail className={button("soft")} />
          </div>
        </header>

        <Section id="results" title="Results">
          <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-8 p-0 lg:grid-cols-4 print:grid-cols-4 print:gap-[4mm]">
            {RESULTS.map((r) => (
              <li key={r.value}>
                <p className="m-0 text-[28px] font-medium leading-none tracking-[-0.02em] text-capital-purple lg:text-[34px] print:text-[15pt]">
                  {r.value} {r.unit}
                </p>
                <p className="m-0 mt-2.5 max-w-[24ch] text-sm leading-[1.4] text-grey-600 print:mt-[1mm] print:text-[8pt] print:leading-[1.3] print:text-grey-700">{r.label}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <ol className={LIST}>
            {JOBS.map((j) => (
              <JobEntry key={j.id} job={j} />
            ))}
          </ol>
        </Section>

        <Section id="builds" title="Built with AI">
          <ul className={TIGHT}>
            {BUILDS.map((b) => (
              <li key={b.id}>
                <Row dates={b.when}>
                  <h3 className="m-0 text-[17px] font-medium leading-[1.4] print:text-[9.5pt]">
                    <Link href={b.href} className={LINK}>
                      {b.title}
                    </Link>
                  </h3>
                </Row>
                <p className={BODY}>{b.line}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="m-0 grid gap-x-8 gap-y-6 sm:grid-cols-2 print:grid-cols-1 print:gap-[0.8mm]">
            {SKILLS.map((s) => (
              <div key={s.k} className="print:flex print:gap-[3mm]">
                <dt className={cn(LABEL, "text-sm text-capital-purple print:w-[14mm] print:shrink-0 print:text-[9pt] print:leading-[1.4]")}>{s.k}</dt>
                <dd className={cn(BODY, "mt-1.5 text-capital-black print:mt-0")}>{s.v}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="training" title="Training">
          <ul className={TIGHT}>
            {TRAINING.map((j) => (
              <JobEntry key={j.id} job={j} />
            ))}
          </ul>
        </Section>

        <Section id="earlier" title="Before design">
          <ol className={TIGHT}>
            {EARLIER.map((j) => (
              <JobEntry key={j.id} job={j} />
            ))}
          </ol>
        </Section>
      </article>
    </PageShell>
  );
}
