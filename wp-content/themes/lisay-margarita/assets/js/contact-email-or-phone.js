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

  const formatContactPhoneFromDigits = (digits) => {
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
      if (dc.startsWith(d) && d.length < dc.length) return `+${d}`;
    }
    return `+${d}`;
  };

  const contactPhoneResolvedDialDigitLength = (digits) => {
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
  };

  const maxContactPhoneDigitLength = (digits) => {
    const d = phoneDigits(digits);
    const sorted = [...PHONE_DIALS].sort(
      (a, b) => phoneDigits(b.code).length - phoneDigits(a.code).length,
    );
    for (const dial of sorted) {
      const dc = phoneDigits(dial.code);
      if (d.startsWith(dc)) return dc.length + dial.nationalLength;
    }
    return 15;
  };

  const caretAfterContactPhoneDigits = (formatted, digitCount) => {
    const s = String(formatted || "");
    const total = phoneDigits(s).length;
    if (digitCount >= total) return s.length;
    if (digitCount <= 0) return s.startsWith("+") ? 1 : 0;
    let seen = 0;
    for (let i = 0; i < s.length; i += 1) {
      if (/\d/.test(s[i])) {
        seen += 1;
        if (seen >= digitCount) return i + 1;
      }
    }
    return s.length;
  };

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

  const formatEmailInput = (raw) => {
    const mapped = formatContactKeystrokes(raw);
    const trimmed = mapped.trimStart();
    if (!trimmed) return "";
    if (trimmed.includes("@") || /[a-z@]/.test(trimmed)) {
      return formatEmailLoose(mapped);
    }
    return mapped.replace(/[^\d+@a-z._%+\-]/g, "");
  };

  const isEmail = (value) =>
    /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value.trim());

  const getNationalDigits = (value, dialCode) => {
    const all = phoneDigits(value);
    const dial = phoneDigits(dialCode);
    if (all.startsWith(dial)) return all.slice(dial.length);
    return all;
  };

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
    if (!v || v === "+") return required ? "Заполните поле" : null;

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

  const bindInput = (input) => {
    let phoneMode = false;
    let phoneDigitBuf = "";

    const renderPhone = (digits, caretDigits) => {
      phoneDigitBuf = phoneDigits(digits);
      phoneMode = true;
      const formatted = formatContactPhoneFromDigits(phoneDigitBuf);
      input.value = formatted;
      input.setAttribute("inputmode", "tel");
      const want =
        caretDigits == null
          ? phoneDigitBuf.length
          : Math.max(0, Math.min(caretDigits, phoneDigitBuf.length));
      const pos = caretAfterContactPhoneDigits(formatted, want);
      try {
        input.setSelectionRange(pos, pos);
      } catch {
        /* ignore */
      }
    };

    const clearToEmail = () => {
      phoneMode = false;
      phoneDigitBuf = "";
      input.value = "";
      input.setAttribute("inputmode", "email");
      showFieldError(input, null);
    };

    const toPlusOnly = () => {
      phoneDigitBuf = "";
      phoneMode = true;
      input.value = "+";
      try {
        input.setSelectionRange(1, 1);
      } catch {
        /* ignore */
      }
    };

    const syncPhoneFromRaw = (raw, caret) => {
      const d = phoneDigits(raw);
      if (!d && String(raw).includes("+")) {
        toPlusOnly();
        return;
      }
      if (!d) {
        clearToEmail();
        return;
      }
      const trimmed = d.slice(0, maxContactPhoneDigitLength(d));
      const caretDigits =
        caret == null ? trimmed.length : Math.min(trimmed.length, phoneDigits(String(raw).slice(0, caret)).length);
      renderPhone(trimmed, caretDigits);
    };

    const phoneEdit = (e) => {
      const v = input.value;
      const start = input.selectionStart ?? 0;
      const end = input.selectionEnd ?? 0;
      const all = phoneDigitBuf || phoneDigits(v);
      const leftDigits = phoneDigits(v.slice(0, start));
      const rightDigits = phoneDigits(v.slice(end));
      const dialLen = contactPhoneResolvedDialDigitLength(all);

      if (e.key === "Backspace" || e.key === "Delete") {
        e.preventDefault();
        if (
          all.length === 0 ||
          (start === 0 && end >= v.length) ||
          (e.key === "Backspace" && start === end && leftDigits.length === 0)
        ) {
          clearToEmail();
          return;
        }
        if (
          e.key === "Backspace" &&
          start === end &&
          leftDigits.length <= dialLen &&
          all.length <= dialLen
        ) {
          const removeAt = leftDigits.length - 1;
          if (removeAt < 0) {
            toPlusOnly();
            return;
          }
          const next = all.slice(0, removeAt) + all.slice(removeAt + 1);
          if (!phoneDigits(next)) {
            toPlusOnly();
            return;
          }
          renderPhone(next, phoneDigits(next).length);
          return;
        }

        let next;
        let caretDigits;
        if (start !== end) {
          next = leftDigits + rightDigits;
          caretDigits = leftDigits.length;
        } else if (e.key === "Backspace") {
          const removeAt = leftDigits.length - 1;
          if (removeAt < 0) {
            toPlusOnly();
            return;
          }
          next = all.slice(0, removeAt) + all.slice(removeAt + 1);
          caretDigits = removeAt;
        } else {
          if (leftDigits.length >= all.length) return;
          const removeAt = leftDigits.length;
          next = all.slice(0, removeAt) + all.slice(removeAt + 1);
          caretDigits = leftDigits.length;
        }
        if (!phoneDigits(next)) {
          toPlusOnly();
          return;
        }
        renderPhone(next, caretDigits);
        return;
      }

      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        const maxLen = maxContactPhoneDigitLength(all || e.key);
        let next = leftDigits + e.key + rightDigits;
        next = phoneDigits(next).slice(0, maxLen);
        renderPhone(next, leftDigits.length + 1);
      }
    };

    input.addEventListener("keydown", (e) => {
      if (e.isComposing) return;

      if (!phoneMode && !input.value.startsWith("+") && (e.key === "+" || (e.code === "Equal" && e.shiftKey))) {
        e.preventDefault();
        toPlusOnly();
        showFieldError(input, null);
        return;
      }

      if (phoneMode || input.value.startsWith("+")) {
        if (e.key === "Backspace" || e.key === "Delete" || (e.key >= "0" && e.key <= "9")) {
          phoneEdit(e);
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.length !== 1) return;
      const mapped = RU_LAYOUT_TO_EN[e.key] ?? RU_LAYOUT_TO_EN[e.key.toLowerCase()];
      if (!mapped || mapped.length !== 1) return;
      e.preventDefault();
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      const next = formatEmailInput(
        input.value.slice(0, start) + mapped.toLowerCase() + input.value.slice(end),
      );
      input.value = next;
      try {
        input.setSelectionRange(Math.min(start + 1, next.length), Math.min(start + 1, next.length));
      } catch {
        /* ignore */
      }
    });

    input.addEventListener("input", () => {
      if (phoneMode || input.value.startsWith("+")) {
        syncPhoneFromRaw(input.value, input.selectionStart);
        return;
      }
      const next = formatEmailInput(input.value);
      if (next !== input.value) input.value = next;
      showFieldError(input, null);
    });

    input.addEventListener("paste", (e) => {
      const text = e.clipboardData?.getData("text") ?? "";
      if (!text.startsWith("+") && !phoneMode) return;
      e.preventDefault();
      syncPhoneFromRaw(text, null);
    });

    input.addEventListener("blur", () => {
      const err = validate(input.value, { required: input.required, allowIncomplete: false });
      showFieldError(input, err);
    });
  };

  window.lisayInitContactEmailOrPhone = (root) => {
    if (!root) return;
    root.querySelectorAll("[data-lisay-email-or-phone]").forEach((input) => {
      if (input.dataset.lisayEmailOrPhoneBound) return;
      input.dataset.lisayEmailOrPhoneBound = "1";
      bindInput(input);
    });
  };

  window.lisayValidateContactEmailOrPhone = validate;
})();