"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Item = { q: string; a: string };

export function FaqAccordion({ items }: { items: readonly Item[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-[color:var(--line)] border-y border-[color:var(--line)]">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-6 py-6 text-left transition hover:opacity-70"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="type-lead max-w-[40rem] text-[clamp(1.1rem,1.6vw,1.35rem)] text-[color:var(--ink)]">
                {item.q}
              </span>
              <Heart
                className={cn(
                  "h-8 w-8 shrink-0 fill-[color:var(--ink)] text-[color:var(--ink)] transition-transform duration-300",
                  isOpen && "scale-110",
                )}
                strokeWidth={1.5}
                aria-hidden
              />
            </button>
            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-[38rem] pb-6 text-base leading-relaxed text-[color:var(--muted)]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
