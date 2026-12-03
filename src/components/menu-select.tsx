"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

export function MenuSelect({
  id,
  name,
  autoComplete,
  value,
  options,
  placeholder = "Выберите",
  onChange,
  className,
  required,
}: {
  id?: string;
  name?: string;
  autoComplete?: string;
  value: string;
  options: readonly Option[] | Option[];
  placeholder?: string;
  onChange: (value: string) => void;
  className?: string;
  required?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      {name ? (
        <select
          name={name}
          autoComplete={autoComplete}
          required={required}
          tabIndex={-1}
          aria-hidden
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 z-0 h-full w-full opacity-0"
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : null}
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-required={required || undefined}
        onClick={() => setOpen((v) => !v)}
        className="relative z-[1] flex w-full items-center justify-between gap-3 border border-[color:var(--line)] bg-white px-4 py-3.5 text-left text-[0.95rem] text-[color:var(--ink)] outline-none transition hover:border-[color:var(--accent)] focus:border-[color:var(--accent)] md:text-[1.05rem]"
      >
        <span className={cn(!selected && "text-[color:var(--muted)]")}>
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-[color:var(--ink-soft)] transition",
            open && "rotate-180",
          )}
          strokeWidth={1.75}
          aria-hidden
        />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-30 mt-1 max-h-60 w-full overflow-auto border border-[color:var(--line)] bg-white py-1 shadow-[0_12px_40px_rgba(26,15,18,0.08)]"
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={active}>
                <button
                  type="button"
                  className={cn(
                    "flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[0.95rem] transition hover:bg-[color:var(--paper-soft)] md:text-[1.05rem]",
                    active && "text-[color:var(--accent)]",
                  )}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                >
                  <span>{opt.label}</span>
                  {active && (
                    <Check className="size-4 shrink-0" strokeWidth={1.75} />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
