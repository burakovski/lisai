"use client";

import { Minus, Plus } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Spec = { label: string; text: string };

export function ProductSpecs({ specs }: { specs: readonly Spec[] }) {
  const rootRef = useRef<HTMLDListElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [collapse, setCollapse] = useState(false);
  const [open, setOpen] = useState(-1);
  const baseId = useId();

  useEffect(() => {
    const root = rootRef.current;
    const measure = measureRef.current;
    if (!root || !measure) return;

    const check = () => {
      const aside = root.closest("aside");
      const slot = root.parentElement;
      const desktop = window.matchMedia("(min-width: 640px)").matches;

      // Accordion only in sticky desktop column when full copy won't fit.
      if (!aside || !slot || !desktop) {
        setCollapse(false);
        return;
      }

      const available = slot.clientHeight;
      if (available <= 0) {
        setCollapse(false);
        return;
      }

      const next = measure.scrollHeight > available + 1;
      setCollapse((prev) => {
        if (next && !prev) setOpen(-1);
        return next;
      });
    };

    check();
    const ro = new ResizeObserver(check);
    ro.observe(measure);
    if (root.parentElement) ro.observe(root.parentElement);
    const aside = root.closest("aside");
    if (aside) {
      ro.observe(aside);
      const header = aside.querySelector(":scope > .shrink-0");
      if (header) ro.observe(header);
    }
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
        "relative mt-8 border-y border-[color:var(--line)] text-[0.95rem] leading-relaxed md:text-[1.05rem] sm:mt-0",
        collapse
          ? "max-h-full min-h-0 w-full overflow-hidden py-1"
          : "space-y-5 pt-6 pb-10 sm:mt-auto sm:pb-12",
      )}
    >
      <div
        ref={measureRef}
        className="pointer-events-none invisible absolute top-0 left-0 -z-10 w-full space-y-5 pt-6 pb-10 sm:pb-12"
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
