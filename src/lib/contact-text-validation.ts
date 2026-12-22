import { formatPersonName } from "@/lib/checkout-validation";

export const CONTACT_NAME_FORMAT_FIELDS = new Set([
  "name",
  "name_role",
  "organization",
  "city",
]);
export const CONTACT_MESSAGE_FORMAT_FIELDS = new Set(["message"]);

/** Only the first letter of the text (first word) is capitalized. */
export function formatContactSentenceStart(input: string): string {
  if (!input) return input;
  let done = false;
  return [...input]
    .map((ch) => {
      if (!done && /\p{L}/u.test(ch)) {
        done = true;
        return ch.toLocaleUpperCase("ru-RU");
      }
      return ch;
    })
    .join("");
}

export function formatContactTextInput(name: string, value: string): string {
  if (CONTACT_NAME_FORMAT_FIELDS.has(name)) return formatPersonName(value);
  if (CONTACT_MESSAGE_FORMAT_FIELDS.has(name)) return formatContactSentenceStart(value);
  return value;
}

const VOWELS = new Set(
  [..."аеёиоуыэюяaeiouy"].flatMap((c) => [c, c.toLocaleUpperCase("ru-RU")]),
);

function isLetter(ch: string) {
  return /\p{L}/u.test(ch);
}

function isVowel(ch: string) {
  return VOWELS.has(ch.toLocaleLowerCase("ru-RU"));
}

export const CONTACT_TEXT_ERROR = "Проверьте введенные данные";

const SKIP_TEXT_VALIDATION = new Set(["preferred_time", "order_number"]);

export function shouldValidateContactTextField(name: string, type: string) {
  if (type !== "text" && type !== "textarea") return false;
  return !SKIP_TEXT_VALIDATION.has(name);
}

export const CONTACT_MESSAGE_MIN_WORDS = 3;
export const CONTACT_MESSAGE_WORDS_ERROR = "Опишите подробнее";

export function countContactWords(value: string): number {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

/** Вопрос / комментарий (`message`): минимум 3 слова. */
export function validateContactMessage(
  value: string,
  opts?: { required?: boolean },
): string | null {
  const required = opts?.required ?? false;
  const v = value.trim();
  if (!v) return required ? "Заполните поле" : null;
  if (countContactWords(v) < CONTACT_MESSAGE_MIN_WORDS) {
    return CONTACT_MESSAGE_WORDS_ERROR;
  }
  return null;
}

export function validateContactText(
  value: string,
  opts?: { required?: boolean; fieldName?: string },
): string | null {
  if (opts?.fieldName === "message") {
    return validateContactMessage(value, { required: opts?.required });
  }
  const required = opts?.required ?? false;
  const v = value.trim();
  if (!v) return required ? "Заполните поле" : null;
  if (v.length < 2) return CONTACT_TEXT_ERROR;

  const letters = [...v].filter(isLetter);
  if (letters.length > 0 && letters.length < 2) return CONTACT_TEXT_ERROR;

  if (letters.length === 2) {
    const a = letters[0].toLocaleLowerCase("ru-RU");
    const b = letters[1].toLocaleLowerCase("ru-RU");
    if (a === b) return CONTACT_TEXT_ERROR;
    if (isVowel(a) && isVowel(b)) return CONTACT_TEXT_ERROR;
    if (!isVowel(a) && !isVowel(b)) return CONTACT_TEXT_ERROR;
  }

  return null;
}