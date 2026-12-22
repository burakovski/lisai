import {
  formatContactKeystrokes,
  formatEmail,
  formatInternationalPhone,
  getNationalDigits,
  matchPhoneDial,
  phoneDigits,
  validateEmail,
  validatePhone,
} from "@/lib/checkout-validation";
import { formatContactPhoneFromDigits } from "@/lib/contact-phone-mask";

export const CONTACT_INPUT_ERROR = "Проверьте введенные данные";

export type ContactInputMode = "empty" | "phone" | "email" | "ambiguous";

export function detectContactInputMode(raw: string): ContactInputMode {
  const v = raw.trim();
  if (!v) return "empty";
  if (v.startsWith("+")) return "phone";
  if (v.includes("@")) return "email";
  if (/[a-zA-Z]/.test(v)) return "email";
  if (/^8\d/.test(v) || /^\d/.test(v)) return "ambiguous";
  return "ambiguous";
}

export function formatContactEmailOrPhoneInput(raw: string): string {
  const mapped = formatContactKeystrokes(raw);
  const trimmed = mapped.trimStart();
  if (!trimmed) return "";

  if (trimmed.startsWith("+")) {
    return formatContactPhoneFromDigits(phoneDigits(mapped));
  }
  if (detectContactInputMode(mapped) === "phone") {
    const dial = matchPhoneDial(`+${phoneDigits(mapped)}`);
    return formatInternationalPhone(dial.code, getNationalDigits(mapped, dial.code));
  }

  if (trimmed.includes("@") || /[a-z@]/.test(trimmed)) {
    return formatEmail(mapped);
  }

  return mapped.replace(/[^\d+@a-z._%+\-]/g, "");
}

function phoneCandidates(value: string): string[] {
  const v = value.trim();
  const out = new Set<string>();
  if (!v) return [];
  out.add(v);
  if (v.startsWith("8") && v.length > 1) {
    out.add(`+7${phoneDigits(v).slice(1)}`);
  }
  const digits = phoneDigits(v);
  if (digits.startsWith("375")) out.add(`+${digits}`);
  if (digits.startsWith("80") && digits.length >= 10) out.add(`+375${digits.slice(2)}`);
  if (!v.startsWith("+") && digits.length >= 7) out.add(`+${digits}`);
  return [...out];
}

export function validateContactEmailOrPhone(
  value: string,
  opts?: { required?: boolean; allowIncomplete?: boolean },
): string | null {
  const required = opts?.required ?? true;
  const v = value.trim();
  if (!v || v === "+") return required ? "Заполните поле" : null;

  if (v.startsWith("+")) {
    return validatePhone(v, undefined, { allowIncomplete: opts?.allowIncomplete });
  }

  if (v.includes("@") || (/[a-zA-Z]/.test(v) && !/^\d+$/.test(v))) {
    const emailErr = validateEmail(v);
    return emailErr === "Заполните поле" ? CONTACT_INPUT_ERROR : emailErr;
  }

  for (const candidate of phoneCandidates(v)) {
    const normalized = candidate.startsWith("+")
      ? candidate
      : `+${phoneDigits(candidate)}`;
    const dial = matchPhoneDial(normalized);
    const national = getNationalDigits(normalized, dial.code);
    if (national.length >= 7) {
      const err = validatePhone(
        formatInternationalPhone(dial.code, national),
        dial.code,
        { allowIncomplete: opts?.allowIncomplete },
      );
      if (!err) return null;
    }
  }

  if (!validateEmail(v)) return null;

  return CONTACT_INPUT_ERROR;
}

export function isContactEmailOrPhoneValid(value: string): boolean {
  return validateContactEmailOrPhone(value, { required: true }) === null;
}