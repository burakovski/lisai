"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ContactEmailOrPhoneField } from "@/components/contact-email-or-phone-field";
import {
  contactFormSuccess,
  contactFormVariants,
  type ContactField,
  type ContactVariantId,
} from "@/lib/contact-form";
import { validateContactEmailOrPhone } from "@/lib/contact-email-or-phone";
import {
  formatContactTextInput,
  shouldValidateContactTextField,
  validateContactText,
} from "@/lib/contact-text-validation";
import { cn } from "@/lib/utils";

type Props = {
  variant: ContactVariantId | null;
  onClose: () => void;
};

function Field({
  field,
  error,
}: {
  field: ContactField;
  error?: string;
}) {
  const id = useId();
  const inputId = `${id}-${field.name}`;
  const [localError, setLocalError] = useState<string | null>(null);
  const textValidate = shouldValidateContactTextField(field.name, field.type);
  const inputClass = cn(
    "w-full border bg-white px-4 py-3.5 type-input text-[color:var(--ink)] outline-none transition placeholder:text-[color:var(--muted)] focus:border-[color:var(--accent)]",
    error || localError ? "border-[color:var(--accent)]" : "border-[color:var(--line)]",
  );
  const applyTextFormat = (element: HTMLInputElement | HTMLTextAreaElement) => {
    const before = element.value;
    const next = formatContactTextInput(field.name, before);
    if (next === before) return;
    const start = element.selectionStart ?? before.length;
    element.value = next;
    const pos = Math.max(0, Math.min(start + (next.length - before.length), next.length));
    element.setSelectionRange(pos, pos);
  };
  const onTextBlur = (value: string) => {
    if (!textValidate) return;
    setLocalError(
      validateContactText(value, { required: field.required, fieldName: field.name }),
    );
  };
  const shownError = error ?? localError;

  if (field.type === "email_or_phone") {
    return (
      <ContactEmailOrPhoneField
        name={field.name}
        label={field.label}
        required={field.required}
        error={error}
        autoComplete={field.autocomplete}
      />
    );
  }

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[color:var(--ink)]" htmlFor={inputId}>
        {field.label}
        {field.required ? <span aria-hidden> *</span> : null}
      </label>
      {field.type === "textarea" ? (
        <textarea
          id={inputId}
          name={field.name}
          rows={4}
          required={field.required}
          placeholder={field.placeholder}
          className={cn("resize-y", inputClass)}
          onInput={(event) => applyTextFormat(event.currentTarget)}
          onBlur={(event) => {
            applyTextFormat(event.currentTarget);
            onTextBlur(event.currentTarget.value);
          }}
        />
      ) : (
        <input
          id={inputId}
          name={field.name}
          type={field.type}
          required={field.required}
          placeholder={field.placeholder}
          autoComplete={field.autocomplete}
          className={inputClass}
          onInput={(event) => applyTextFormat(event.currentTarget)}
          onBlur={(event) => {
            applyTextFormat(event.currentTarget);
            onTextBlur(event.currentTarget.value);
          }}
        />
      )}
      {shownError ? (
        <p className="mt-1.5 text-sm text-[color:var(--accent)]" role="alert">
          {shownError}
        </p>
      ) : null}
    </div>
  );
}

export function ContactFeedbackModal({ variant, onClose }: Props) {
  const config = variant ? contactFormVariants[variant] : null;
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  const close = useCallback(() => {
    setErrors({});
    setFormError(null);
    setSuccess(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!config) return;

    const scrollY = window.scrollY;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const body = document.body;
    const prev = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    if (scrollbar > 0) {
      body.style.paddingRight = `${scrollbar}px`;
      document.documentElement.style.setProperty(
        "--scroll-lock-pad",
        `${scrollbar}px`,
      );
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);

    const focusId = requestAnimationFrame(() => {
      const first = formRef.current?.querySelector<HTMLElement>("input, textarea");
      first?.focus({ preventScroll: true });
    });

    return () => {
      cancelAnimationFrame(focusId);
      window.removeEventListener("keydown", onKey);
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.left = prev.left;
      body.style.right = prev.right;
      body.style.width = prev.width;
      body.style.overflow = prev.overflow;
      body.style.paddingRight = prev.paddingRight;
      document.documentElement.style.setProperty("--scroll-lock-pad", "0px");
      window.scrollTo({ top: scrollY, left: 0, behavior: "auto" });
    };
  }, [config, close]);

  if (!config || !variant) return null;

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setFormError(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    const fields: Record<string, string> = {};
    data.forEach((value, key) => {
      if (typeof value === "string") fields[key] = value;
    });

    const clientErrors: Record<string, string> = {};
    if (fields.consent !== "1") {
      clientErrors.consent = "Нужно согласие на обработку данных";
    }

    for (const field of config.fields) {
      const value = fields[field.name] ?? "";
      if (field.type === "email_or_phone") {
        const hint = validateContactEmailOrPhone(value, {
          required: field.required,
        });
        if (hint) clientErrors[field.name] = hint;
      }
      if (shouldValidateContactTextField(field.name, field.type)) {
        const hint = validateContactText(value, {
          required: field.required,
          fieldName: field.name,
        });
        if (hint) clientErrors[field.name] = hint;
      }
    }
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ variant, fields, company: fields.company ?? "" }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        errors?: Record<string, string>;
        message?: string;
      };

      if (res.ok && json.ok) {
        setSuccess(true);
        return;
      }

      if (json.errors) {
        setErrors(json.errors);
      } else if (json.message === "rate_limit") {
        setFormError("Слишком много отправок. Подождите немного и попробуйте снова.");
      } else {
        setFormError(
          "Не удалось отправить. Попробуйте позже или напишите на hello@marharytalisai.org.",
        );
      }
    } catch {
      setFormError(
        "Не удалось отправить. Попробуйте позже или напишите на hello@marharytalisai.org.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const dialog = (
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal
      aria-labelledby="contact-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-[color:var(--ink)]/55"
        aria-label="Закрыть"
        onClick={close}
      />
      <div className="relative z-[1] max-h-[92svh] w-full max-w-lg overflow-y-auto border border-[color:var(--line)] bg-white px-6 py-8 sm:rounded-md sm:px-8 sm:py-10">
        {!success ? (
          <button
            type="button"
            className="absolute right-3 top-3 grid h-11 w-11 place-items-center text-2xl leading-none text-[color:var(--ink)]"
            aria-label="Закрыть"
            onClick={close}
          >
            ×
          </button>
        ) : null}

        {success ? (
          <div className="text-center">
            <Image
              src="/icons/order-success.svg"
              alt=""
              width={120}
              height={225}
              className="mx-auto h-36 w-auto md:h-44"
            />
            <h2
              id="contact-modal-title"
              className="type-title mt-8 text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-[color:var(--ink)]"
            >
              {contactFormSuccess.title}
            </h2>
            <p className="mt-4 type-body text-[color:var(--ink-soft)]">
              {contactFormSuccess.text}
            </p>
            <Link
              href="/"
              className="ripple-rect type-nav mt-10 inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)] sm:w-auto"
              onClick={close}
            >
              <span className="relative z-[1] whitespace-nowrap">
                {contactFormSuccess.homeLabel}
              </span>
            </Link>
          </div>
        ) : (
          <form
            ref={formRef}
            key={variant}
            className="mt-2"
            onSubmit={onSubmit}
            noValidate
          >
            <p
              id="contact-modal-title"
              className="text-[clamp(1.5rem,3vw,1.85rem)] font-semibold uppercase tracking-tight text-[color:var(--ink)]"
              style={{ fontFamily: "var(--font-display), Arial, sans-serif" }}
            >
              {config.modalTitle}
            </p>
            <p className="mt-3 type-body text-[color:var(--ink-soft)]">
              {config.modalDescription}
            </p>
            <div className="mt-6 flex flex-col gap-5">
              {config.fields.map((field) => (
                <Field key={field.name} field={field} error={errors[field.name]} />
              ))}
            </div>
            <div
              className={cn("mt-6", errors.consent && "lisay-contact-consent is-invalid")}
              data-lisay-contact-consent
            >
              <label className="lisay-contact-consent-label flex gap-3 text-sm leading-relaxed text-[color:var(--ink-soft)]">
                <input
                  type="checkbox"
                  name="consent"
                  value="1"
                  required
                  aria-invalid={errors.consent ? true : undefined}
                  className={cn(
                    "mt-1 h-4 w-4 shrink-0",
                    errors.consent
                      ? "outline outline-2 outline-offset-2 outline-[color:var(--accent)] accent-[color:var(--accent)]"
                      : "accent-[color:var(--accent)]",
                  )}
                  onChange={() => {
                    if (errors.consent) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.consent;
                        return next;
                      });
                    }
                  }}
                />
                <span>
                  Я согласен(на) на{" "}
                  <a
                    href="/consent"
                    className="text-[color:var(--ink)] underline-offset-2 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    обработку персональных данных
                  </a>{" "}
                  и ознакомлен(а) с{" "}
                  <a
                    href="/privacy"
                    className="text-[color:var(--ink)] underline-offset-2 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    политикой конфиденциальности
                  </a>
                  .
                </span>
              </label>
              {errors.consent ? (
                <p className="mt-1.5 text-sm text-[color:var(--accent)]" role="alert">
                  {errors.consent}
                </p>
              ) : null}
            </div>
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              className="sr-only"
              aria-hidden
            />
            {formError ? (
              <p className="mt-4 text-sm text-[color:var(--accent)]" role="alert">
                {formError}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={submitting}
              className="ripple-rect ripple-rect--outline-paper type-nav mt-6 inline-flex w-full items-center justify-center border border-[color:var(--line)] bg-[color:var(--ink)] px-6 py-3.5 text-white sm:w-auto disabled:opacity-60"
            >
              <span className="relative z-[1]">{config.submitLabel}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );

  return portalReady ? createPortal(dialog, document.body) : null;
}