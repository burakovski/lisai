"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import {
  formatContactEmailOrPhoneInput,
  validateContactEmailOrPhone,
} from "@/lib/contact-email-or-phone";
import {
  caretAfterContactPhoneDigits,
  editContactPhoneDigits,
  formatContactPhoneFromDigits,
  maxContactPhoneDigitLength,
} from "@/lib/contact-phone-mask";
import { phoneDigits } from "@/lib/checkout-validation";

const CYR_TO_LAT: Record<string, string> = {
  й: "q", ц: "w", у: "e", к: "r", е: "t", н: "y", г: "u", ш: "i", щ: "o", з: "p",
  х: "[", ъ: "]", ф: "a", ы: "s", в: "d", а: "f", п: "g", р: "h", о: "j", л: "k", д: "l",
  ж: ";", э: "'", я: "z", ч: "x", с: "c", м: "v", и: "b", т: "n", ь: "m", б: ",", ю: ".", ё: "`",
  '"': "@", "«": "@", "»": "@", "№": "#",
};

type Props = {
  name: string;
  label: string;
  required?: boolean;
  error?: string;
  autoComplete?: string;
};

export function ContactEmailOrPhoneField({
  name,
  label,
  required,
  error: externalError,
  autoComplete,
}: Props) {
  const id = useId();
  const inputId = `${id}-${name}`;
  const inputRef = useRef<HTMLInputElement>(null);
  const phoneDigitsRef = useRef("");
  const phoneModeRef = useRef(false);
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);
  const internalError =
    touched || externalError
      ? validateContactEmailOrPhone(value, { required: required ?? true })
      : null;
  const error = externalError ?? internalError;

  function applyPhoneDisplay(digits: string, caretDigits: number | null) {
    phoneDigitsRef.current = phoneDigits(digits);
    const formatted = formatContactPhoneFromDigits(phoneDigitsRef.current);
    phoneModeRef.current = true;
    setValue(formatted);
    const want =
      caretDigits == null
        ? phoneDigitsRef.current.length
        : Math.max(0, Math.min(caretDigits, phoneDigitsRef.current.length));
    const pos = caretAfterContactPhoneDigits(formatted, want);
    requestAnimationFrame(() => {
      inputRef.current?.setSelectionRange(pos, pos);
    });
  }

  function leavePhoneMode(clearValue = true) {
    phoneModeRef.current = false;
    phoneDigitsRef.current = "";
    if (clearValue) setValue("");
  }

  function syncPhoneFromRaw(raw: string, caret: number | null) {
    const d = phoneDigits(raw);
    if (!d && raw.includes("+")) {
      setValue("+");
      phoneModeRef.current = true;
      phoneDigitsRef.current = "";
      requestAnimationFrame(() => inputRef.current?.setSelectionRange(1, 1));
      return;
    }
    if (!d) {
      leavePhoneMode(true);
      return;
    }
    const trimmed = d.slice(0, maxContactPhoneDigitLength(d));
    const caretDigits =
      caret == null
        ? trimmed.length
        : Math.min(trimmed.length, phoneDigits(raw.slice(0, caret)).length);
    applyPhoneDisplay(trimmed, caretDigits);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    const input = inputRef.current;
    if (!input || e.nativeEvent.isComposing) return;

    if (
      !phoneModeRef.current &&
      !value.startsWith("+") &&
      (e.key === "+" || (e.code === "Equal" && e.shiftKey))
    ) {
      e.preventDefault();
      setTouched(true);
      setValue("+");
      phoneModeRef.current = true;
      phoneDigitsRef.current = "";
      requestAnimationFrame(() => input.setSelectionRange(1, 1));
      return;
    }

    if (phoneModeRef.current || value.startsWith("+")) {
      if (e.key === "Backspace" || e.key === "Delete") {
        e.preventDefault();
        setTouched(true);
        const result = editContactPhoneDigits(
          phoneDigitsRef.current,
          e.key,
          { start: input.selectionStart ?? 0, end: input.selectionEnd ?? 0 },
          value,
        );
        if (result.kind === "clear") {
          leavePhoneMode(true);
          return;
        }
        if (result.kind === "plus_only") {
          phoneDigitsRef.current = "";
          setValue("+");
          requestAnimationFrame(() => input.setSelectionRange(1, 1));
          return;
        }
        applyPhoneDisplay(result.digits, result.caretDigits);
        return;
      }
      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        setTouched(true);
        const result = editContactPhoneDigits(
          phoneDigitsRef.current,
          `digit:${e.key}`,
          { start: input.selectionStart ?? 0, end: input.selectionEnd ?? 0 },
          value,
        );
        if (result.kind === "phone") {
          applyPhoneDisplay(result.digits, result.caretDigits);
        }
        return;
      }
      return;
    }

    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length !== 1) return;
    const mapped = CYR_TO_LAT[e.key] ?? CYR_TO_LAT[e.key.toLowerCase()];
    if (!mapped || mapped.length !== 1) return;
    e.preventDefault();
    const start = input.selectionStart ?? value.length;
    const end = input.selectionEnd ?? value.length;
    const next = formatContactEmailOrPhoneInput(
      value.slice(0, start) + mapped.toLowerCase() + value.slice(end),
    );
    setValue(next);
    setTouched(true);
    requestAnimationFrame(() => {
      const pos = Math.min(start + 1, next.length);
      input.setSelectionRange(pos, pos);
    });
  }

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[color:var(--ink)]" htmlFor={inputId}>
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      <input
        ref={inputRef}
        id={inputId}
        name={name}
        type="text"
        required={required}
        autoComplete={autoComplete}
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        value={value}
        onKeyDown={onKeyDown}
        onChange={(event) => {
          const raw = event.target.value;
          setTouched(true);
          if (phoneModeRef.current || raw.startsWith("+")) {
            syncPhoneFromRaw(raw, event.target.selectionStart);
            return;
          }
          setValue(formatContactEmailOrPhoneInput(raw));
        }}
        onPaste={(event) => {
          const text = event.clipboardData.getData("text");
          if (!text.startsWith("+") && !phoneModeRef.current) return;
          event.preventDefault();
          setTouched(true);
          syncPhoneFromRaw(text, null);
        }}
        onBlur={() => setTouched(true)}
        className={cn(
          "w-full border bg-white px-4 py-3.5 text-[0.95rem] text-[color:var(--ink)] outline-none transition placeholder:text-[color:var(--muted)] focus:border-[color:var(--accent)] md:text-[1.05rem]",
          error ? "border-[color:var(--accent)]" : "border-[color:var(--line)]",
        )}
      />
      {error ? (
        <p className="mt-1.5 text-sm text-[color:var(--accent)]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}