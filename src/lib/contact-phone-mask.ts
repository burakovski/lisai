import {
  PHONE_DIALS,
  formatInternationalPhone,
  phoneDigits,
} from "@/lib/checkout-validation";

/** Masked display from digit buffer only — never invents 375 / 7 before user typed them. */
export function formatContactPhoneFromDigits(digits: string): string {
  const d = phoneDigits(digits);
  if (!d) return "+";

  const sorted = [...PHONE_DIALS].sort(
    (a, b) => phoneDigits(b.code).length - phoneDigits(a.code).length,
  );

  for (const dial of sorted) {
    const dc = phoneDigits(dial.code);
    if (d === dc || d.startsWith(dc)) {
      return formatInternationalPhone(dial.code, d.slice(dc.length));
    }
    if (dc.startsWith(d) && d.length < dc.length) {
      return `+${d}`;
    }
  }

  return `+${d}`;
}

export function contactPhoneResolvedDialDigitLength(digits: string): number {
  const d = phoneDigits(digits);
  if (!d) return 0;
  const sorted = [...PHONE_DIALS].sort(
    (a, b) => phoneDigits(b.code).length - phoneDigits(a.code).length,
  );
  for (const dial of sorted) {
    const dc = phoneDigits(dial.code);
    if (d === dc || d.startsWith(dc)) return dc.length;
    if (dc.startsWith(d)) return d.length;
  }
  return 1;
}

export function maxContactPhoneDigitLength(digits: string): number {
  const d = phoneDigits(digits);
  const sorted = [...PHONE_DIALS].sort(
    (a, b) => phoneDigits(b.code).length - phoneDigits(a.code).length,
  );
  for (const dial of sorted) {
    const dc = phoneDigits(dial.code);
    if (d.startsWith(dc)) return dc.length + dial.nationalLength;
  }
  return 15;
}

export function caretAfterContactPhoneDigits(
  formatted: string,
  digitCount: number,
): number {
  const s = formatted;
  const total = phoneDigits(s).length;
  if (digitCount >= total) return s.length;
  if (digitCount <= 0) return s.startsWith("+") ? 1 : 0;
  let seen = 0;
  for (let i = 0; i < s.length; i++) {
    if (/\d/.test(s[i])) {
      seen += 1;
      if (seen >= digitCount) return i + 1;
    }
  }
  return s.length;
}

export type ContactPhoneEditResult =
  | { kind: "phone"; digits: string; caretDigits: number }
  | { kind: "plus_only" }
  | { kind: "clear" };

/** Mask-aware backspace/delete/digit — edits digit buffer, not literal ")". */
export function editContactPhoneDigits(
  buffer: string,
  key: "Backspace" | "Delete" | `digit:${string}`,
  selection: { start: number; end: number },
  formattedValue: string,
): ContactPhoneEditResult {
  const all = phoneDigits(buffer);
  const { start, end } = selection;
  const leftDigits = phoneDigits(formattedValue.slice(0, start));
  const rightDigits = phoneDigits(formattedValue.slice(end));
  const dialLen = contactPhoneResolvedDialDigitLength(all);

  if (key === "Backspace" || key === "Delete") {
    if (
      all.length === 0 ||
      (start === 0 && end >= formattedValue.length) ||
      (key === "Backspace" && start === end && leftDigits.length === 0)
    ) {
      return all.length === 0 ? { kind: "clear" } : { kind: "plus_only" };
    }

    if (
      key === "Backspace" &&
      start === end &&
      leftDigits.length <= dialLen &&
      all.length <= dialLen
    ) {
      const removeAt = leftDigits.length - 1;
      if (removeAt < 0) return { kind: "plus_only" };
      const next = all.slice(0, removeAt) + all.slice(removeAt + 1);
      if (!phoneDigits(next)) return { kind: "plus_only" };
      return { kind: "phone", digits: next, caretDigits: phoneDigits(next).length };
    }

    let next: string;
    let caretDigits: number;
    if (start !== end) {
      next = leftDigits + rightDigits;
      caretDigits = leftDigits.length;
    } else if (key === "Backspace") {
      const removeAt = leftDigits.length - 1;
      if (removeAt < 0) return { kind: "plus_only" };
      next = all.slice(0, removeAt) + all.slice(removeAt + 1);
      caretDigits = removeAt;
    } else {
      if (leftDigits.length >= all.length) {
        return { kind: "phone", digits: all, caretDigits: leftDigits.length };
      }
      const removeAt = leftDigits.length;
      next = all.slice(0, removeAt) + all.slice(removeAt + 1);
      caretDigits = leftDigits.length;
    }

    if (!phoneDigits(next)) return { kind: "plus_only" };
    return { kind: "phone", digits: next, caretDigits };
  }

  const digit = key.slice("digit:".length);
  const maxLen = maxContactPhoneDigitLength(all || digit);
  let next = leftDigits + digit + rightDigits;
  next = phoneDigits(next).slice(0, maxLen);
  return {
    kind: "phone",
    digits: next,
    caretDigits: Math.min(leftDigits.length + 1, next.length),
  };
}