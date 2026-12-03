"use client";

import { Check, ChevronDown } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  PHONE_DIALS,
  dialPrefixLength,
  formatInternationalPhone,
  getNationalDigits,
  matchPhoneDial,
  normalizePhoneInput,
  phoneDigits,
} from "@/lib/checkout-validation";
import { cn } from "@/lib/utils";

export function PhoneInput({
  id,
  name,
  value,
  invalid,
  onChange,
  onBlur,
}: {
  id?: string;
  name?: string;
  value: string;
  invalid?: boolean;
  onChange: (value: string) => void;
  onBlur?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [dialCode, setDialCode] = useState<string>(
    () => matchPhoneDial(value || "+375").code,
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const dial = PHONE_DIALS.find((d) => d.code === dialCode) ?? PHONE_DIALS[0];
  const lockedLen = dialPrefixLength(dial.code);

  useEffect(() => {
    if (!value) return;
    const matched = matchPhoneDial(value);
    if (matched.code !== dialCode) setDialCode(matched.code);
  }, [value, dialCode]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function setDial(code: string) {
    const national = getNationalDigits(value, dialCode);
    const next = formatInternationalPhone(code, national);
    setDialCode(code);
    onChange(next);
    setOpen(false);
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(next.length, next.length);
    });
  }

  function guardCaret() {
    const el = inputRef.current;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    if (start < lockedLen || end < lockedLen) {
      const pos = Math.max(lockedLen, end);
      el.setSelectionRange(pos, pos);
    }
  }

  function caretAfterNationalCount(formatted: string, nationalCount: number) {
    if (nationalCount <= 0) return lockedLen;
    let seen = 0;
    for (let i = 0; i < formatted.length; i++) {
      if (/\d/.test(formatted[i]) && i >= lockedLen) {
        seen += 1;
        if (seen === nationalCount) return i + 1;
      }
    }
    return formatted.length;
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    const el = inputRef.current;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const dialDigitLen = phoneDigits(dialCode).length;
    const national = getNationalDigits(value, dialCode);

    if (
      (e.key === "Backspace" && start <= lockedLen && start === end) ||
      (e.key === "Backspace" && end <= lockedLen) ||
      (e.key === "Delete" && start < lockedLen)
    ) {
      e.preventDefault();
      el.setSelectionRange(lockedLen, lockedLen);
      return;
    }

    // Mask-aware delete: always remove a digit, not "(", ")" or "-"
    if (e.key === "Backspace" && start === end && start > lockedLen) {
      e.preventDefault();
      const digitsBefore = Math.max(
        0,
        phoneDigits(value.slice(0, start)).length - dialDigitLen,
      );
      if (digitsBefore <= 0) {
        el.setSelectionRange(lockedLen, lockedLen);
        return;
      }
      const idx = digitsBefore - 1;
      const nextNational = national.slice(0, idx) + national.slice(idx + 1);
      const next = formatInternationalPhone(dialCode, nextNational);
      onChange(next);
      requestAnimationFrame(() => {
        const pos = caretAfterNationalCount(next, idx);
        inputRef.current?.setSelectionRange(pos, pos);
      });
      return;
    }

    if (e.key === "Backspace" && start !== end && end > lockedLen) {
      e.preventDefault();
      const from = Math.max(lockedLen, start);
      const digitsBefore = Math.max(
        0,
        phoneDigits(value.slice(0, from)).length - dialDigitLen,
      );
      const digitsInSelection = phoneDigits(value.slice(from, end)).length;
      const nextNational =
        national.slice(0, digitsBefore) +
        national.slice(digitsBefore + digitsInSelection);
      const next = formatInternationalPhone(dialCode, nextNational);
      onChange(next);
      requestAnimationFrame(() => {
        const pos = caretAfterNationalCount(next, digitsBefore);
        inputRef.current?.setSelectionRange(pos, pos);
      });
      return;
    }

    if (e.key === "Delete" && start === end && start >= lockedLen) {
      e.preventDefault();
      const digitsBefore = Math.max(
        0,
        phoneDigits(value.slice(0, start)).length - dialDigitLen,
      );
      if (digitsBefore >= national.length) return;
      const nextNational =
        national.slice(0, digitsBefore) + national.slice(digitsBefore + 1);
      const next = formatInternationalPhone(dialCode, nextNational);
      onChange(next);
      requestAnimationFrame(() => {
        const pos = caretAfterNationalCount(next, digitsBefore);
        inputRef.current?.setSelectionRange(pos, pos);
      });
      return;
    }

    if (
      (e.key === "ArrowLeft" || e.key === "Home") &&
      start <= lockedLen
    ) {
      e.preventDefault();
      el.setSelectionRange(lockedLen, lockedLen);
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <div
        className={cn(
          "flex items-stretch border bg-white transition focus-within:border-[color:var(--accent)]",
          invalid
            ? "border-[color:var(--accent)]"
            : "border-[color:var(--line)]",
        )}
      >
        <button
          type="button"
          aria-label="Код страны"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          className="flex shrink-0 items-center gap-1 border-r border-[color:var(--line)] px-3 text-[1.15rem] leading-none transition hover:bg-[color:var(--paper-soft)]"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden>{dial.flag}</span>
          <ChevronDown
            className={cn(
              "size-3.5 text-[color:var(--ink-soft)] transition",
              open && "rotate-180",
            )}
            strokeWidth={1.75}
            aria-hidden
          />
        </button>

        <input
          ref={inputRef}
          id={id}
          name={name}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={dial.code}
          className="min-w-0 flex-1 bg-transparent px-3 py-3.5 text-[0.95rem] text-[color:var(--ink)] outline-none placeholder:text-[color:var(--muted)] md:text-[1.05rem]"
          value={value}
          onFocus={() => {
            // Do not write dial code into the value on focus — Chrome/Google
            // Autofill skips fields that get a programmatic value on focus.
            if (value) requestAnimationFrame(guardCaret);
          }}
          onClick={() => {
            if (value) guardCaret();
          }}
          onKeyDown={(e) => {
            if (!value && e.key.length === 1 && /\d/.test(e.key)) {
              // First typed digit: seed dial, then let onChange normalize.
              onChange(formatInternationalPhone(dialCode, e.key));
              e.preventDefault();
              return;
            }
            if (value) onKeyDown(e);
          }}
          onChange={(e) => {
            const raw = e.target.value;
            const matched = matchPhoneDial(raw || dialCode);
            if (matched.code !== dialCode) setDialCode(matched.code);
            onChange(normalizePhoneInput(raw, matched.code));
          }}
          onBlur={onBlur}
        />
      </div>

      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-30 mt-1 max-h-60 w-full overflow-auto border border-[color:var(--line)] bg-white py-1 shadow-[0_12px_40px_rgba(26,15,18,0.08)]"
        >
          {PHONE_DIALS.map((opt) => {
            const active = opt.code === dial.code;
            return (
              <li key={opt.code} role="option" aria-selected={active}>
                <button
                  type="button"
                  className={cn(
                    "flex w-full items-center gap-3 px-4 py-2.5 text-left text-[0.95rem] transition hover:bg-[color:var(--paper-soft)] md:text-[1.05rem]",
                    active && "text-[color:var(--accent)]",
                  )}
                  onClick={() => setDial(opt.code)}
                >
                  <span className="text-[1.15rem] leading-none" aria-hidden>
                    {opt.flag}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{opt.label}</span>
                  <span className="shrink-0 tabular-nums text-[color:var(--ink-soft)]">
                    {opt.code}
                  </span>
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
