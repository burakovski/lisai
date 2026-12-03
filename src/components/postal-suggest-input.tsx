"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type PostalSuggest = {
  zip: string;
  city: string;
  region: string;
};

export function PostalSuggestInput({
  id,
  name,
  autoComplete,
  value,
  placeholder,
  invalid,
  mode,
  items,
  className,
  onChange,
  onBlur,
  onPick,
}: {
  id?: string;
  name?: string;
  autoComplete?: string;
  value: string;
  placeholder?: string;
  invalid?: boolean;
  mode: "postal" | "city";
  /** Local list for postal prefix search; city mode uses /api/by-places */
  items?: PostalSuggest[];
  className?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  onPick: (item: PostalSuggest) => void;
}) {
  const [open, setOpen] = useState(false);
  const [remote, setRemote] = useState<PostalSuggest[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (mode !== "city") return;
    const q = value.trim();
    if (q.length < 2) {
      setRemote([]);
      return;
    }
    const ctrl = new AbortController();
    const t = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/by-places?q=${encodeURIComponent(q)}`, {
          signal: ctrl.signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as PostalSuggest[];
        setRemote(data);
      } catch {
        /* aborted / network */
      }
    }, 180);
    return () => {
      ctrl.abort();
      window.clearTimeout(t);
    };
  }, [mode, value]);

  const suggestions = useMemo(() => {
    const q = value.trim().toLocaleLowerCase("ru-RU");
    if (mode === "city") return remote;
    if (!items || q.length < 2) return [];
    return items.filter((i) => i.zip.startsWith(q)).slice(0, 8);
  }, [items, mode, remote, value]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <input
        id={id}
        name={name}
        autoComplete={
          autoComplete ??
          (mode === "postal" ? "postal-code" : "address-level2")
        }
        inputMode={mode === "postal" ? "numeric" : "text"}
        placeholder={placeholder}
        className={cn(className)}
        value={value}
        aria-controls={listId}
        aria-expanded={open && suggestions.length > 0}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
        }}
        onInput={(e) => {
          onChange((e.target as HTMLInputElement).value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          window.setTimeout(() => {
            setOpen(false);
            onBlur?.();
          }, 120);
        }}
      />

      {open && suggestions.length > 0 && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-30 mt-1 max-h-60 w-full overflow-auto border border-[color:var(--line)] bg-white py-1 shadow-[0_12px_40px_rgba(26,15,18,0.08)]"
        >
          {suggestions.map((item) => (
            <li key={`${item.zip}-${item.city}-${item.region}`} role="option">
              <button
                type="button"
                className={cn(
                  "flex w-full flex-col gap-0.5 px-4 py-2.5 text-left transition hover:bg-[color:var(--paper-soft)]",
                  invalid && "text-[color:var(--ink)]",
                )}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onPick(item);
                  setOpen(false);
                }}
              >
                <span className="text-[0.95rem] text-[color:var(--ink)] md:text-[1.05rem]">
                  {mode === "postal"
                    ? `${item.zip} — ${item.city}`
                    : `${item.city} · ${item.zip}`}
                </span>
                <span className="text-sm text-[color:var(--ink-soft)]">
                  {item.region}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
