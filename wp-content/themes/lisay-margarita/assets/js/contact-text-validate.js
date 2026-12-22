(() => {
  const VOWELS = new Set(
    "аеёиоуыэюяaeiouy".split("").flatMap((c) => [c, c.toUpperCase()]),
  );
  const INPUT_ERROR = "Проверьте введенные данные";
  const SKIP = new Set(["preferred_time", "order_number"]);

  const isLetter = (ch) => /\p{L}/u.test(ch);
  const isVowel = (ch) => VOWELS.has(ch.toLocaleLowerCase());

  const wordCount = (value) => value.trim().split(/\s+/).filter(Boolean).length;

  const validateMessage = (value, { required = false } = {}) => {
    const v = value.trim();
    if (!v) return required ? "Заполните поле" : null;
    if (wordCount(v) < 3) return "Опишите подробнее";
    return null;
  };

  const validateText = (value, { required = false, fieldName = "" } = {}) => {
    if (fieldName === "message") return validateMessage(value, { required });
    const v = value.trim();
    if (!v) return required ? "Заполните поле" : null;
    if (v.length < 2) return INPUT_ERROR;
    const letters = [...v].filter(isLetter);
    if (letters.length > 0 && letters.length < 2) return INPUT_ERROR;
    if (letters.length === 2) {
      const a = letters[0].toLocaleLowerCase();
      const b = letters[1].toLocaleLowerCase();
      if (a === b) return INPUT_ERROR;
      if (isVowel(a) && isVowel(b)) return INPUT_ERROR;
      if (!isVowel(a) && !isVowel(b)) return INPUT_ERROR;
    }
    return null;
  };

  const showFieldError = (input, message) => {
    const name = input.getAttribute("name");
    if (!name) return;
    const form = input.closest("form");
    const node = form?.querySelector(`[data-error-for="${name}"]`);
    if (!node) return;
    if (message) {
      node.textContent = message;
      node.hidden = false;
    } else {
      node.textContent = "";
      node.hidden = true;
    }
    input.classList.toggle("lisay-contact-input--invalid", Boolean(message));
  };

  const formatPersonName = (input) => {
    const cleaned = input.replace(/[^\p{L}\s-]/gu, "");
    return cleaned
      .split(/([-\s])/)
      .map((part) => {
        if (part === "-" || part === " " || part === "") return part;
        const lower = part.toLocaleLowerCase("ru-RU");
        return lower.charAt(0).toLocaleUpperCase("ru-RU") + lower.slice(1);
      })
      .join("");
  };

  const formatSentenceStart = (input) => {
    if (!input) return input;
    let done = false;
    return [...input]
      .map((ch) => {
        if (!done && isLetter(ch)) {
          done = true;
          return ch.toLocaleUpperCase("ru-RU");
        }
        return ch;
      })
      .join("");
  };

  const formatByMode = (mode, value) => {
    if (mode === "name_words") return formatPersonName(value);
    if (mode === "sentence_start") return formatSentenceStart(value);
    return value;
  };

  const onInput = (event) => {
    const input = event.target;
    const mode = input.dataset.lisayTextFormat;
    if (!mode) return;
    const start = input.selectionStart ?? input.value.length;
    const before = input.value;
    const next = formatByMode(mode, before);
    if (next === before) return;
    input.value = next;
    const delta = next.length - before.length;
    const pos = Math.max(0, Math.min(start + delta, next.length));
    input.setSelectionRange(pos, pos);
  };

  const onBlur = (event) => {
    const input = event.target;
    const mode = input.dataset.lisayTextFormat;
    if (mode) {
      const next = formatByMode(mode, input.value);
      if (next !== input.value) input.value = next;
    }
    const err = validateText(input.value, {
      required: input.required,
      fieldName: input.getAttribute("name") || "",
    });
    showFieldError(input, err);
  };

  window.lisayInitContactTextFields = (root) => {
    if (!root) return;
    root.querySelectorAll("[data-lisay-contact-text]").forEach((input) => {
      if (input.dataset.lisayContactTextBound) return;
      input.dataset.lisayContactTextBound = "1";
      if (input.dataset.lisayTextFormat) input.addEventListener("input", onInput);
      input.addEventListener("blur", onBlur);
    });
  };

  window.lisayValidateContactText = validateText;
})();