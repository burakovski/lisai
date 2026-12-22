const VOWELS = new Set(
  [..."аеёиоуыэюяaeiouy"].flatMap((c) => [
    c,
    c.toLocaleUpperCase("ru-RU"),
  ]),
);

function isLetter(ch: string) {
  return /\p{L}/u.test(ch);
}

function isVowel(ch: string) {
  return VOWELS.has(ch.toLocaleLowerCase("ru-RU"));
}

/** Letters, spaces, hyphens only; Title Case with capitals after space/hyphen. */
export function formatPersonName(input: string): string {
  const cleaned = input.replace(/[^\p{L}\s-]/gu, "");
  return cleaned
    .split(/([-\s])/)
    .map((part) => {
      if (part === "-" || part === " " || part === "") return part;
      const lower = part.toLocaleLowerCase("ru-RU");
      return (
        lower.charAt(0).toLocaleUpperCase("ru-RU") + lower.slice(1)
      );
    })
    .join("");
}

export function validatePersonName(
  value: string,
  field: "firstName" | "lastName" = "firstName",
): string | null {
  const v = value.trim();
  const checkHint =
    field === "lastName"
      ? "Проверьте введённую фамилию"
      : "Проверьте введённое имя";

  if (!v) return "Заполните поле";
  if (v.length < 2) return checkHint;
  if (/[^\p{L}\s-]/u.test(v)) return checkHint;

  const letters = [...v].filter(isLetter);
  if (letters.length < 2) return checkHint;

  if (letters.length === 2) {
    const a = letters[0].toLocaleLowerCase("ru-RU");
    const b = letters[1].toLocaleLowerCase("ru-RU");
    if (a === b) return checkHint;
    if (isVowel(a) && isVowel(b)) return checkHint;
    if (!isVowel(a) && !isVowel(b)) return checkHint;
  }

  return null;
}

/**
 * Physical ЙЦУКЕН → QWERTY (not phonetic translit),
 * so email typed on a Russian layout becomes Latin for the whole field.
 */
const RU_LAYOUT_TO_EN: Record<string, string> = {
  й: "q",
  ц: "w",
  у: "e",
  к: "r",
  е: "t",
  н: "y",
  г: "u",
  ш: "i",
  щ: "o",
  з: "p",
  х: "[",
  ъ: "]",
  ф: "a",
  ы: "s",
  в: "d",
  а: "f",
  п: "g",
  р: "h",
  о: "j",
  л: "k",
  д: "l",
  ж: ";",
  э: "'",
  я: "z",
  ч: "x",
  с: "c",
  м: "v",
  и: "b",
  т: "n",
  ь: "m",
  б: ",",
  ю: ".",
  ё: "`",
  // Shift / specials on RU layout → Latin email symbols
  '"': "@",
  "«": "@",
  "»": "@",
  "№": "#",
};

const EMAIL_CHAR = /[a-z0-9@._+\-%]/;
const CONTACT_KEYSTROKE_CHAR = /[a-z0-9@._+\-%\d()\- ]/;

/** RU ЙЦУКЕН → Latin lowercase; keeps digits and phone/email punctuation. */
export function formatContactKeystrokes(input: string): string {
  let out = "";
  for (const ch of input) {
    if (ch >= "\u0400" && ch <= "\u04FF") {
      const lower = ch.toLocaleLowerCase("ru-RU");
      const mapped = RU_LAYOUT_TO_EN[lower];
      if (mapped && CONTACT_KEYSTROKE_CHAR.test(mapped)) out += mapped.toLowerCase();
      continue;
    }

    const mapped = RU_LAYOUT_TO_EN[ch];
    if (mapped !== undefined) {
      if (CONTACT_KEYSTROKE_CHAR.test(mapped)) out += mapped.toLowerCase();
      continue;
    }

    const lower = ch.toLowerCase();
    if (CONTACT_KEYSTROKE_CHAR.test(lower)) out += lower;
  }
  return out;
}

/** Remap RU keyboard → Latin; emit only email-safe chars (always lowercase). */
export function formatEmail(input: string): string {
  let out = "";
  for (const ch of input) {
    // Ignore punycode artifacts from type=email browsers
    if (ch >= "\u0400" && ch <= "\u04FF") {
      const lower = ch.toLocaleLowerCase("ru-RU");
      const mapped = RU_LAYOUT_TO_EN[lower];
      if (mapped && EMAIL_CHAR.test(mapped)) out += mapped;
      continue;
    }

    const mapped = RU_LAYOUT_TO_EN[ch];
    if (mapped !== undefined) {
      if (EMAIL_CHAR.test(mapped)) out += mapped.toLowerCase();
      continue;
    }

    const lower = ch.toLowerCase();
    if (EMAIL_CHAR.test(lower)) out += lower;
  }
  return out;
}

export function validateEmail(value: string): string | null {
  const v = value.trim();
  if (!v) return "Заполните поле";
  if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(v)) {
    return "Проверьте введённый e-mail";
  }
  return null;
}

export function phoneDigits(value: string) {
  return value.replace(/\D/g, "");
}

export function getNationalDigits(value: string, dialCode: string): string {
  const all = phoneDigits(value);
  const dial = phoneDigits(dialCode);
  if (all.startsWith(dial)) return all.slice(dial.length);
  return all;
}

/** Display mask, e.g. +375 (33) 333-33-33 */
export function formatInternationalPhone(
  dialCode: string,
  nationalRaw: string,
): string {
  const dial = PHONE_DIALS.find((d) => d.code === dialCode) ?? PHONE_DIALS[0];
  const n = phoneDigits(nationalRaw).slice(0, dial.nationalLength);

  if (dial.code === "+375") {
    const a = n.slice(0, 2);
    const b = n.slice(2, 5);
    const c = n.slice(5, 7);
    const d = n.slice(7, 9);
    let out = "+375";
    if (a) out += ` (${a}`;
    if (a.length === 2) out += ")";
    if (b) out += ` ${b}`;
    if (c) out += `-${c}`;
    if (d) out += `-${d}`;
    return out;
  }

  if (dial.code === "+7" || dial.code === "+1") {
    const a = n.slice(0, 3);
    const b = n.slice(3, 6);
    const c = n.slice(6, 8);
    const d = n.slice(8, 10);
    let out = dial.code;
    if (a) out += ` (${a}`;
    if (a.length === 3) out += ")";
    if (b) out += ` ${b}`;
    if (c) out += `-${c}`;
    if (d) out += `-${d}`;
    return out;
  }

  if (dial.code === "+380") {
    const a = n.slice(0, 2);
    const b = n.slice(2, 5);
    const c = n.slice(5, 7);
    const d = n.slice(7, 9);
    let out = "+380";
    if (a) out += ` (${a}`;
    if (a.length === 2) out += ")";
    if (b) out += ` ${b}`;
    if (c) out += `-${c}`;
    if (d) out += `-${d}`;
    return out;
  }

  return n ? `${dial.code} ${n}` : dial.code;
}

/** Clamp to dial + max national digits; never drop country code. */
export function normalizePhoneInput(raw: string, dialCode: string): string {
  const dial = PHONE_DIALS.find((d) => d.code === dialCode) ?? PHONE_DIALS[0];
  const national = getNationalDigits(raw, dial.code).slice(
    0,
    dial.nationalLength,
  );
  return formatInternationalPhone(dial.code, national);
}

export function validatePhone(
  value: string,
  dialCode?: string,
  opts?: { allowIncomplete?: boolean },
): string | null {
  const dial = dialCode
    ? (PHONE_DIALS.find((d) => d.code === dialCode) ?? matchPhoneDial(value))
    : matchPhoneDial(value);
  const national = getNationalDigits(value, dial.code);
  if (!national) return "Заполните поле";
  if (national.length < dial.nationalLength) {
    return opts?.allowIncomplete ? null : "Проверьте введённый телефон";
  }
  if (national.length > dial.nationalLength) {
    return "Проверьте введённый телефон";
  }
  return null;
}

export function formatPostalCode(input: string, country: string): string {
  const digits = input.replace(/\D/g, "");
  if (country === "BY") return digits.slice(0, 6);
  return digits.slice(0, 12);
}

/** Населённый пункт / регион (не улица): как контактное «город» — Title Case, ≥2, правило двух букв. */
export function validatePlaceName(value: string): string | null {
  const v = value.trim();
  if (!v) return "Заполните поле";
  if (v.length < 2) return "Проверьте введенные данные";
  if (/[^\p{L}\s-]/u.test(v)) return "Проверьте введенные данные";

  const letters = [...v].filter(isLetter);
  if (letters.length > 0 && letters.length < 2) return "Проверьте введенные данные";
  if (letters.length === 2) {
    const a = letters[0].toLocaleLowerCase("ru-RU");
    const b = letters[1].toLocaleLowerCase("ru-RU");
    if (a === b) return "Проверьте введенные данные";
    if (isVowel(a) && isVowel(b)) return "Проверьте введенные данные";
    if (!isVowel(a) && !isVowel(b)) return "Проверьте введенные данные";
  }
  return null;
}

export function formatCheckoutCity(input: string, country: string): string {
  if (country === "BY") return input;
  return formatPersonName(input);
}

/** BY: подсказки Belpost (г., цифры в названии); иначе — validatePlaceName. */
export function validateCheckoutCity(value: string, country: string): string | null {
  const v = value.trim();
  if (!v) return "Заполните поле";
  if (country === "BY") {
    if (v.length < 2) return "Проверьте введенные данные";
    if (!/^[\p{L}\d\s.'\-]+$/u.test(v)) return "Проверьте введенные данные";
    return null;
  }
  return validatePlaceName(v);
}

export function validateCheckoutRegion(
  value: string,
  country: string,
): string | null {
  const v = value.trim();
  if (!v) return "Заполните поле";
  if (country === "BY") {
    return BY_REGIONS.includes(v as (typeof BY_REGIONS)[number])
      ? null
      : "Выберите область из списка";
  }
  return validatePlaceName(v);
}

export function formatCheckoutRegion(input: string, country: string): string {
  if (country === "BY") return input;
  return formatPersonName(input);
}

/** Улица, дом: цифры и знаки допустимы; без Title Case. */
export function validateStreetAddress(value: string): string | null {
  const v = value.trim();
  if (!v) return "Заполните поле";
  if (v.length < 3) return "Проверьте введенные данные";
  return null;
}

export function validatePostalCode(
  value: string,
  country: string,
): string | null {
  if (!value.trim()) return "Заполните поле";
  if (country === "BY") {
    if (!/^2\d{5}$/.test(value)) return "Проверьте введённый индекс";
    return null;
  }
  if (value.length < 3) return "Проверьте введённый индекс";
  return null;
}

export const BY_REGIONS = [
  "г. Минск",
  "Брестская область",
  "Витебская область",
  "Гомельская область",
  "Гродненская область",
  "Минская область",
  "Могилёвская область",
] as const;

export const COUNTRIES = [
  { value: "BY", label: "Беларусь" },
  { value: "RU", label: "Россия" },
  { value: "OTHER", label: "Другая страна" },
] as const;

export const PHONE_DIALS = [
  { code: "+375", label: "Беларусь", flag: "🇧🇾", short: "BY", nationalLength: 9 },
  { code: "+7", label: "Россия", flag: "🇷🇺", short: "RU", nationalLength: 10 },
  { code: "+380", label: "Украина", flag: "🇺🇦", short: "UA", nationalLength: 9 },
  { code: "+370", label: "Литва", flag: "🇱🇹", short: "LT", nationalLength: 8 },
  { code: "+371", label: "Латвия", flag: "🇱🇻", short: "LV", nationalLength: 8 },
  { code: "+372", label: "Эстония", flag: "🇪🇪", short: "EE", nationalLength: 8 },
  { code: "+48", label: "Польша", flag: "🇵🇱", short: "PL", nationalLength: 9 },
  { code: "+49", label: "Германия", flag: "🇩🇪", short: "DE", nationalLength: 11 },
  { code: "+44", label: "Великобритания", flag: "🇬🇧", short: "UK", nationalLength: 10 },
  { code: "+1", label: "США / Канада", flag: "🇺🇸", short: "US", nationalLength: 10 },
] as const;

/** Longest matching dial from known list (or default BY). */
export function matchPhoneDial(phone: string) {
  const digits = phoneDigits(phone);
  const sorted = [...PHONE_DIALS].sort(
    (a, b) => phoneDigits(b.code).length - phoneDigits(a.code).length,
  );
  return (
    sorted.find((d) => digits.startsWith(phoneDigits(d.code))) ??
    sorted.find((d) => phone.startsWith(d.code)) ??
    PHONE_DIALS[0]
  );
}

/** Character length of the locked dial prefix in the masked value. */
export function dialPrefixLength(dialCode: string) {
  return dialCode.length;
}
