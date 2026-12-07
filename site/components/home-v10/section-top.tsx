import { MONO } from "@/components/home-v9/ui";
import { cn } from "@/lib/utils";

/** A section's mono label and count on the left, its intro on the right. */
export function SectionTop({ id, label, count, intro }: { id: string; label: string; count: number; intro: string }) {
  return (
    <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] sm:gap-10">
      <h2 id={id} className={cn(MONO, "m-0 flex items-baseline gap-3 text-[13px] font-normal leading-4 text-white")}>
        {label}
        <span className="text-(--taste-ink-faint)">{String(count).padStart(2, "0")}</span>
      </h2>
      <p className="m-0 max-w-[44ch] text-lg leading-[1.32] tracking-[-0.01em] text-(--taste-ink-strong)">{intro}</p>
    </div>
  );
}
