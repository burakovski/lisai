"use client";

import { Minus, Plus } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Spec = { label: string; text: string };

export function ProductSpecs({ specs }: { specs: readonly Spec[] }) {
  const rootRef = useRef<HTMLDListElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [collapse, setCollapse] = useState(false);
  const [open, setOpen] = useState(0);
  const baseId = useId();

  useEffect(() => {
    const root = rootRef.current;
    const measure = measureRef.current;
    if (!root || !measure) return;

    const check = () => {
      // Sticky top-28 ≈ 7rem; leftover viewport for specs while pinned.
      const stickyOffset = 7 * 16;
      const aside = root.closest("aside");
      const headerH = aside
        ? Math.max(0, root.offsetTop - (aside as HTMLElement).offsetTop)
        : 0;
      const available = window.innerHeight - stickyOffset - headerH - 16;
      if (available <= 0) {
        setCollapse(false);
        return;
      }
      setCollapse(measure.scrollHeight > available + 1);
    };

    check();
    const ro = new ResizeObserver(check);
    ro.observe(measure);
    if (root.closest("aside")) ro.observe(root.closest("aside")!);
    window.addEventListener("resize", check);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", check);
    };
  }, [specs]);

  return (
    <dl
      ref={rootRef}
      className={cn(
        "relative mt-8 border-y border-[color:var(--line)] text-[0.95rem] leading-relaxed md:text-[1.05rem]",
        collapse ? "py-1" : "space-y-5 pt-6 pb-6",
      )}
    >
      <div
        ref={measureRef}
        className="pointer-events-none invisible absolute top-0 left-0 -z-10 w-full space-y-5 pt-6 pb-6"
        aria-hidden
      >
        {specs.map((spec) => (
          <div key={`m-${spec.label}`}>
            <dt className="type-eyebrow !leading-[1.25]">{spec.label}</dt>
            <dd className="mt-2">{spec.text}</dd>
          </div>
        ))}
      </div>

      {specs.map((spec, i) => {
        const isOpen = !collapse || open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-btn-${i}`;

        if (!collapse) {
          return (
            <div key={spec.label}>
              <dt className="type-eyebrow !leading-[1.25] text-[color:var(--muted)]">
                {spec.label}
              </dt>
              <dd className="mt-2 text-[color:var(--ink-soft)]">{spec.text}</dd>
            </div>
          );
        }

        return (
          <div
            key={spec.label}
            className="border-b border-[color:var(--line)] last:border-b-0"
          >
            <dt>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 py-4 text-left transition hover:opacity-70"
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="type-eyebrow !leading-[1.25] text-[color:var(--muted)]">
                  {spec.label}
                </span>
                {isOpen ? (
                  <Minus
                    className="size-5 shrink-0 text-[color:var(--ink)]"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                ) : (
                  <Plus
                    className="size-5 shrink-0 text-[color:var(--ink)]"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                )}
              </button>
            </dt>
            <dd>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-out",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <p className="pb-4 text-[color:var(--ink-soft)]">{spec.text}</p>
                </div>
              </div>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
