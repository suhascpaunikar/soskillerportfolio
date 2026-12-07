"use client";

import { Plus } from "lucide-react";
import { useState, type ReactNode } from "react";

import { FOCUS, MONO } from "@/components/home-v9/ui";
import { cn } from "@/lib/utils";

export interface IndexItem {
  id: string;
  title: string;
  /** Company and years, in mono beside the title. */
  meta: string;
  /** What shows when the row is open. Rendered on the server and passed in. */
  body: ReactNode;
}

/**
 * Numbered rows after the taste's feature list. Each row opens on its own, so opening one never
 * moves the row you clicked; the first starts open.
 */
export function WorkIndex({ items }: { items: IndexItem[] }) {
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(items.slice(0, 1).map((it) => it.id)));
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ol className="m-0 list-none border-t border-white/48 p-0">
      {items.map((it, i) => {
        const isOpen = open.has(it.id);
        return (
          <li key={it.id} className="border-b border-white/8">
            <h3 className="m-0 font-normal">
              <button
                type="button"
                id={`v10-row-${it.id}`}
                aria-expanded={isOpen}
                aria-controls={`v10-body-${it.id}`}
                onClick={() => toggle(it.id)}
                className={cn("group grid w-full cursor-pointer grid-cols-[28px_minmax(0,1fr)_auto] items-baseline gap-x-3 border-0 bg-transparent px-0 py-5 text-left sm:grid-cols-[40px_minmax(0,1fr)_auto] sm:py-6", FOCUS)}
              >
                <span className={cn("font-mono text-sm leading-none tracking-[-0.01em] transition-colors duration-150", isOpen ? "text-white" : "text-(--taste-ink-faint) group-hover:text-white")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className={cn("block text-[clamp(24px,2.4vw,32px)] leading-[1.1] tracking-[-0.01em] transition-colors duration-150", isOpen ? "text-white" : "text-(--taste-ink-soft) group-hover:text-white")}>
                    {it.title}
                  </span>
                  <span className={cn(MONO, "mt-2 block text-xs leading-4 text-(--taste-ink-faint) sm:hidden")}>{it.meta}</span>
                </span>
                <span className="flex items-center gap-5 self-center">
                  <span className={cn(MONO, "hidden text-[13px] leading-4 text-(--taste-ink-faint) sm:inline")}>{it.meta}</span>
                  <Plus aria-hidden="true" strokeWidth={1.5} className={cn("size-5 transition-transform duration-300 ease-(--taste-ease)", isOpen ? "rotate-45 text-white" : "text-white/60 group-hover:text-white")} />
                </span>
              </button>
            </h3>
            <div id={`v10-body-${it.id}`} role="region" aria-labelledby={`v10-row-${it.id}`} inert={!isOpen} data-open={isOpen} className="v10-fold">
              {/* Clipped top and bottom only, so the picture can still run off the right edge. */}
              <div className="min-h-0 overflow-x-visible overflow-y-clip">{it.body}</div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
