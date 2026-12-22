(() => {
  const config = window.lisayContactForm;
  const root = document.querySelector("[data-lisay-contact-modal]");
  if (!config?.variants || !root) return;

  let dialog = null;
  let activeVariant = null;
  let submitting = false;
  let success = false;
  let formEl = null;
  let triggerEl = null;

  const esc = (value) => {
    const el = document.createElement("div");
    el.textContent = value;
    return el.innerHTML;
  };

  const lockScroll = (on) => {
    document.body.style.overflow = on ? "hidden" : "";
  };

  const fieldHtml = (field) => {
    const id = `lisay-cf-${field.name}`;
    const required = field.required ? "required" : "";
    const placeholder = field.placeholder
      ? ` placeholder="${esc(field.placeholder)}"`
      : "";
    const autocomplete = field.autocomplete
      ? ` autocomplete="${esc(field.autocomplete)}"`
      : "";
    const err = `<p class="lisay-contact-field-error" data-error-for="${esc(field.name)}" hidden></p>`;

    const textFormat =
      field.name === "name" ||
      field.name === "name_role" ||
      field.name === "organization" ||
      field.name === "city"
        ? "name_words"
        : field.name === "message"
          ? "sentence_start"
          : "";
    const textFormatAttr = textFormat ? ` data-lisay-text-format="${textFormat}"` : "";
    const textValidate =
      (field.type === "text" || field.type === "textarea") &&
      field.name !== "preferred_time" &&
      field.name !== "order_number"
        ? ' data-lisay-contact-text="1"'
        : "";

    if (field.type === "textarea") {
      return `
        <div class="lisay-contact-field">
        <label class="lisay-contact-label" for="${id}">${esc(field.label)}${field.required ? '<span aria-hidden="true"> *</span>' : ""}</label>
        <textarea class="lisay-contact-input resize-y" id="${id}" name="${esc(field.name)}" rows="4"${required}${placeholder}${textValidate}${textFormatAttr}></textarea>
        ${err}
        </div>
      `;
    }

    const inputType = field.type === "email_or_phone" ? "text" : field.type;
    const emailOrPhone =
      field.type === "email_or_phone" ? ' data-lisay-email-or-phone="1"' : "";

    return `
      <div class="lisay-contact-field">
      <label class="lisay-contact-label" for="${id}">${esc(field.label)}${field.required ? '<span aria-hidden="true"> *</span>' : ""}</label>
      <input class="lisay-contact-input" id="${id}" name="${esc(field.name)}" type="${esc(inputType)}"${required}${placeholder}${autocomplete}${emailOrPhone}${textValidate}${textFormatAttr}${field.type === "email_or_phone" ? ' autocapitalize="off" autocorrect="off" spellcheck="false"' : ""} />
      ${err}
      </div>
    `;
  };

  const setConsentInvalid = (invalid) => {
    formEl?.querySelector("[data-lisay-contact-consent]")?.classList.toggle("is-invalid", invalid);
  };

  const clearErrors = () => {
    if (!formEl) return;
    setConsentInvalid(false);
    formEl.querySelectorAll("[data-error-for]").forEach((node) => {
      node.hidden = true;
      node.textContent = "";
    });
    const global = formEl.querySelector("[data-lisay-contact-form-error]");
    if (global) {
      global.hidden = true;
      global.textContent = "";
    }
  };

  const showErrors = (errors) => {
    if (!formEl || !errors) return;
    Object.entries(errors).forEach(([name, message]) => {
      if (name === "_form") {
        const global = formEl.querySelector("[data-lisay-contact-form-error]");
        if (global) {
          global.textContent = config.errors?.generic ?? "Ошибка отправки";
          global.hidden = false;
        }
        return;
      }
      const node = formEl.querySelector(`[data-error-for="${name}"]`);
      if (node) {
        node.textContent = message;
        node.hidden = false;
      }
    });
    setConsentInvalid(Boolean(errors.consent));
  };

  const renderSuccess = () => {
    if (!dialog) return;
    const panel = dialog.querySelector("[data-lisay-contact-panel]");
    if (!panel) return;
    const iconUrl = config.success?.iconUrl ?? "";
    const homeUrl = config.success?.homeUrl ?? "/";
    const homeLabel = config.success?.homeLabel ?? "На главную";
    dialog.querySelector("[data-lisay-contact-close-icon]")?.remove();
    panel.innerHTML = `
      <div class="lisay-contact-success text-center">
        ${iconUrl ? `<img src="${esc(iconUrl)}" alt="" width="120" height="225" class="mx-auto h-36 w-auto md:h-44" />` : ""}
        <h2 class="type-title mt-8 text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-[color:var(--ink)]">${esc(config.success?.title ?? "Готово")}</h2>
        <p class="mt-4 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">${esc(config.success?.text ?? "")}</p>
        <a href="${esc(homeUrl)}" class="ripple-rect type-nav mt-10 inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)] sm:w-auto" data-lisay-contact-home>
          <span class="relative z-[1] whitespace-nowrap">${esc(homeLabel)}</span>
        </a>
      </div>
    `;
    panel.querySelector("[data-lisay-contact-home]")?.addEventListener("click", close);
    panel.querySelector("[data-lisay-contact-home]")?.focus();
  };

  const renderForm = () => {
    if (!dialog || !activeVariant) return;
    const variant = config.variants[activeVariant];
    if (!variant) return;

    const panel = dialog.querySelector("[data-lisay-contact-panel]");
    if (!panel) return;

    const fields = (variant.fields ?? []).map(fieldHtml).join("");
    panel.innerHTML = `
      <form class="lisay-contact-form" data-lisay-contact-form novalidate>
        <p class="lisay-contact-modal-title">${esc(variant.title)}</p>
        <p class="lisay-contact-modal-desc">${esc(variant.description ?? "")}</p>
        <div class="lisay-contact-fields">${fields}</div>
        <div class="lisay-contact-consent" data-lisay-contact-consent>
          <label class="lisay-contact-consent-label">
            <input type="checkbox" name="consent" value="1" class="lisay-contact-checkbox" required />
            <span>Я согласен(на) на <a href="${esc(config.consentUrl)}" target="_blank" rel="noopener noreferrer">обработку персональных данных</a> и ознакомлен(а) с <a href="${esc(config.privacyUrl)}" target="_blank" rel="noopener noreferrer">политикой конфиденциальности</a>.</span>
          </label>
          <p class="lisay-contact-field-error" data-error-for="consent" hidden></p>
        </div>
        <input type="text" name="company" class="lisay-contact-honeypot" tabindex="-1" autocomplete="off" aria-hidden="true" />
        <p class="lisay-contact-form-error" data-lisay-contact-form-error hidden role="alert"></p>
        <button type="submit" class="ripple-rect ripple-rect--outline-paper type-nav mt-6 inline-flex w-full items-center justify-center border border-[color:var(--line)] bg-[color:var(--ink)] px-6 py-3.5 text-white sm:w-auto" data-lisay-contact-submit>
          <span class="relative z-[1]">${esc(variant.submitLabel ?? "Отправить")}</span>
        </button>
      </form>
    `;

    formEl = panel.querySelector("[data-lisay-contact-form]");
    formEl?.addEventListener("submit", onSubmit);
    formEl?.querySelector('[name="consent"]')?.addEventListener("change", (event) => {
      if (event.currentTarget.checked) {
        const node = formEl.querySelector('[data-error-for="consent"]');
        if (node) {
          node.hidden = true;
          node.textContent = "";
        }
        setConsentInvalid(false);
      }
    });
    window.lisayInitContactEmailOrPhone?.(formEl);
    window.lisayInitContactTextFields?.(formEl);
    const first = formEl?.querySelector("input, textarea");
    first?.focus();
  };

  const onKey = (event) => {
    if (event.key === "Escape") close();
  };

  const close = () => {
    if (!dialog) return;
    window.removeEventListener("keydown", onKey);
    dialog.remove();
    dialog = null;
    formEl = null;
    activeVariant = null;
    submitting = false;
    success = false;
    lockScroll(false);
    root.hidden = true;
    root.setAttribute("aria-hidden", "true");
    triggerEl?.focus();
    triggerEl = null;
  };

  const open = (variantId, trigger) => {
    if (!config.variants[variantId]) return;
    close();
    triggerEl = trigger ?? null;
    activeVariant = variantId;
    success = false;
    root.hidden = false;
    root.removeAttribute("aria-hidden");
    lockScroll(true);

    dialog = document.createElement("div");
    dialog.className = "lisay-contact-modal";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.innerHTML = `
      <button type="button" class="lisay-contact-backdrop" aria-label="Закрыть" data-lisay-contact-backdrop></button>
      <div class="lisay-contact-sheet" data-lisay-contact-panel></div>
      <button type="button" class="lisay-contact-close" aria-label="Закрыть" data-lisay-contact-close-icon>×</button>
    `;
    root.appendChild(dialog);

    dialog.querySelector("[data-lisay-contact-backdrop]")?.addEventListener("click", close);
    dialog.querySelector("[data-lisay-contact-close-icon]")?.addEventListener("click", close);
    window.addEventListener("keydown", onKey);

    renderForm();
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!formEl || submitting || success || !activeVariant) return;
    clearErrors();
    const clientErrors = {};
    formEl.querySelectorAll("[data-lisay-email-or-phone]").forEach((input) => {
      const validate = window.lisayValidateContactEmailOrPhone;
      if (!validate) return;
      const message = validate(input.value, { required: input.required });
      if (message) clientErrors[input.name] = message;
    });
    formEl.querySelectorAll("[data-lisay-contact-text]").forEach((input) => {
      const validate = window.lisayValidateContactText;
      if (!validate) return;
      const hint = validate(input.value, {
        required: input.required,
        fieldName: input.getAttribute("name") || "",
      });
      if (hint) clientErrors[input.name] = hint;
    });
    const consentChecked = formEl.querySelector('[name="consent"]')?.checked;
    if (!consentChecked) {
      clientErrors.consent = "Нужно согласие на обработку данных";
    }

    if (Object.keys(clientErrors).length > 0) {
      showErrors(clientErrors);
      return;
    }

    submitting = true;
    const submitBtn = formEl.querySelector("[data-lisay-contact-submit]");
    submitBtn?.setAttribute("disabled", "disabled");

    const fields = {};
    new FormData(formEl).forEach((value, key) => {
      if (typeof value === "string") fields[key] = value;
    });

    try {
      const res = await fetch(config.restUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Lisay-Nonce": config.nonce,
        },
        body: JSON.stringify({
          variant: activeVariant,
          fields,
          company: fields.company ?? "",
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        success = true;
        renderSuccess();
        return;
      }

      if (data.errors) {
        showErrors(data.errors);
      } else if (data.message === "rate_limit") {
        const global = formEl.querySelector("[data-lisay-contact-form-error]");
        if (global) {
          global.textContent = config.errors?.rateLimit ?? config.errors?.generic;
          global.hidden = false;
        }
      } else {
        const global = formEl.querySelector("[data-lisay-contact-form-error]");
        if (global) {
          global.textContent = config.errors?.generic ?? "Ошибка отправки";
          global.hidden = false;
        }
      }
    } catch {
      const global = formEl.querySelector("[data-lisay-contact-form-error]");
      if (global) {
        global.textContent = config.errors?.generic ?? "Ошибка отправки";
        global.hidden = false;
      }
    } finally {
      submitting = false;
      submitBtn?.removeAttribute("disabled");
    }
  };

  document.querySelectorAll("[data-lisay-contact-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-lisay-contact-open");
      if (id) open(id, btn);
    });
  });
})();