(() => {
  const PHONE_DIALS = [
    { code: "+375", nationalLength: 9 },
    { code: "+7", nationalLength: 10 },
    { code: "+380", nationalLength: 9 },
    { code: "+370", nationalLength: 8 },
    { code: "+371", nationalLength: 8 },
    { code: "+372", nationalLength: 8 },
    { code: "+48", nationalLength: 9 },
    { code: "+49", nationalLength: 11 },
    { code: "+44", nationalLength: 10 },
    { code: "+1", nationalLength: 10 },
  ];

  const INPUT_ERROR = "Проверьте введенные данные";

  const phoneDigits = (value) => value.replace(/\D/g, "");

  const matchPhoneDial = (phone) => {
    const digits = phoneDigits(phone);
    const sorted = [...PHONE_DIALS].sort(
      (a, b) => phoneDigits(b.code).length - phoneDigits(a.code).length,
    );
    return (
      sorted.find((d) => digits.startsWith(phoneDigits(d.code))) ??
      sorted.find((d) => phone.startsWith(d.code)) ??
      PHONE_DIALS[0]
    );
  };

  const getNationalDigits = (value, dialCode) => {
    const all = phoneDigits(value);
    const dial = phoneDigits(dialCode);
    if (all.startsWith(dial)) return all.slice(dial.length);
    return all;
  };

  const formatInternationalPhone = (dialCode, nationalRaw) => {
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

    return n ? `${dial.code} ${n}` : dial.code;
  };

  const normalizePhoneInput = (raw, dialCode) => {
    const dial = PHONE_DIALS.find((d) => d.code === dialCode) ?? PHONE_DIALS[0];
    const national = getNationalDigits(raw, dial.code).slice(0, dial.nationalLength);
    return formatInternationalPhone(dial.code, national);
  };

  const RU_LAYOUT_TO_EN = {
    й: "q", ц: "w", у: "e", к: "r", е: "t", н: "y", г: "u", ш: "i", щ: "o", з: "p",
    х: "[", ъ: "]", ф: "a", ы: "s", в: "d", а: "f", п: "g", р: "h", о: "j", л: "k", д: "l",
    ж: ";", э: "'", я: "z", ч: "x", с: "c", м: "v", и: "b", т: "n", ь: "m", б: ",", ю: ".", ё: "`",
    '"': "@", "«": "@", "»": "@", "№": "#",
  };

  const KEYSTROKE_CHAR = /[a-z0-9@._+\-%\d()\- ]/;

  const formatContactKeystrokes = (input) => {
    let out = "";
    for (const ch of input) {
      if (ch >= "\u0400" && ch <= "\u04FF") {
        const lower = ch.toLocaleLowerCase("ru-RU");
        const mapped = RU_LAYOUT_TO_EN[lower];
        if (mapped && KEYSTROKE_CHAR.test(mapped)) out += mapped.toLowerCase();
        continue;
      }
      const mapped = RU_LAYOUT_TO_EN[ch];
      if (mapped !== undefined) {
        if (KEYSTROKE_CHAR.test(mapped)) out += mapped.toLowerCase();
        continue;
      }
      const lower = ch.toLowerCase();
      if (KEYSTROKE_CHAR.test(lower)) out += lower;
    }
    return out;
  };

  const formatEmailLoose = (input) => {
    const allowed = /[a-z0-9@._+\-%]/;
    let out = "";
    for (const ch of input) {
      if (allowed.test(ch)) out += ch;
    }
    return out;
  };

  const detectMode = (raw) => {
    const v = raw.trim();
    if (!v) return "empty";
    if (v.startsWith("+")) return "phone";
    if (v.includes("@")) return "email";
    if (/[a-z]/.test(v)) return "email";
    return "ambiguous";
  };

  const formatInput = (raw) => {
    const mapped = formatContactKeystrokes(raw);
    const trimmed = mapped.trimStart();
    if (!trimmed) return "";
    if (trimmed.startsWith("+") || detectMode(mapped) === "phone") {
      const dial = matchPhoneDial(trimmed.startsWith("+") ? mapped : `+${phoneDigits(mapped)}`);
      return normalizePhoneInput(mapped, dial.code);
    }
    if (trimmed.includes("@") || /[a-z@]/.test(trimmed)) {
      return formatEmailLoose(mapped);
    }
    return mapped.replace(/[^\d+@a-z._%+\-]/g, "");
  };

  const isEmail = (value) =>
    /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value.trim());

  const validatePhoneValue = (value, allowIncomplete) => {
    const dial = matchPhoneDial(value);
    const national = getNationalDigits(value, dial.code);
    if (!national) return false;
    if (allowIncomplete && national.length > 0) return national.length <= dial.nationalLength;
    return national.length === dial.nationalLength;
  };

  const phoneCandidates = (value) => {
    const v = value.trim();
    const out = new Set();
    if (!v) return [];
    out.add(v);
    if (v.startsWith("8") && v.length > 1) out.add(`+7${phoneDigits(v).slice(1)}`);
    const digits = phoneDigits(v);
    if (digits.startsWith("375")) out.add(`+${digits}`);
    if (!v.startsWith("+") && digits.length >= 7) out.add(`+${digits}`);
    return [...out];
  };

  const validate = (value, { required = true, allowIncomplete = false } = {}) => {
    const v = value.trim();
    if (!v) return required ? "Заполните поле" : null;

    if (v.startsWith("+")) {
      return validatePhoneValue(v, allowIncomplete) ? null : INPUT_ERROR;
    }
    if (v.includes("@") || (/[a-zA-Z]/.test(v) && !/^\d+$/.test(v))) {
      return isEmail(v) ? null : INPUT_ERROR;
    }
    for (const candidate of phoneCandidates(v)) {
      const normalized = candidate.startsWith("+") ? candidate : `+${phoneDigits(candidate)}`;
      if (validatePhoneValue(normalized, allowIncomplete)) return null;
    }
    if (isEmail(v)) return null;
    return INPUT_ERROR;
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

  const onInput = (event) => {
    const input = event.target;
    const start = input.selectionStart ?? input.value.length;
    const before = input.value;
    const next = formatInput(before);
    if (next !== before) {
      input.value = next;
      const delta = next.length - before.length;
      const pos = Math.max(0, start + delta);
      input.setSelectionRange(pos, pos);
    }
    if (detectMode(input.value) !== "empty") {
      showFieldError(input, null);
    }
  };

  const onBlur = (event) => {
    const input = event.target;
    const err = validate(input.value, { required: input.required, allowIncomplete: false });
    showFieldError(input, err);
  };

  window.lisayInitContactEmailOrPhone = (root) => {
    if (!root) return;
    root.querySelectorAll("[data-lisay-email-or-phone]").forEach((input) => {
      if (input.dataset.lisayEmailOrPhoneBound) return;
      input.dataset.lisayEmailOrPhoneBound = "1";
      input.addEventListener("input", onInput);
      input.addEventListener("blur", onBlur);
    });
  };

  window.lisayValidateContactEmailOrPhone = validate;
})();