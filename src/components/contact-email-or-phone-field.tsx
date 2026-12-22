"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import {
  formatContactEmailOrPhoneInput,
  validateContactEmailOrPhone,
} from "@/lib/contact-email-or-phone";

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
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);
  const internalError =
    touched || externalError
      ? validateContactEmailOrPhone(value, { required: required ?? true })
      : null;
  const error = externalError ?? internalError;

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[color:var(--ink)]" htmlFor={inputId}>
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      <input
        id={inputId}
        name={name}
        type="text"
        required={required}
        autoComplete={autoComplete}
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        value={value}
        onChange={(event) => {
          setValue(formatContactEmailOrPhoneInput(event.target.value));
          setTouched(true);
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