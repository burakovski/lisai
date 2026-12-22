(() => {
  const form = document.querySelector("form.lisay-checkout");
  if (!form) return;

  const KEY = "lisay-checkout-draft-v1";
  const keys = [
    "billing_first_name",
    "billing_last_name",
    "billing_phone",
    "billing_email",
    "billing_country",
    "billing_city",
    "billing_postcode",
    "billing_state",
    "billing_address_1",
    "billing_address_2",
  ];

  const readDraft = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch {
      return {};
    }
  };

  const writeDraft = () => {
    const draft = {};
    keys.forEach((name) => {
      const el = form.querySelector(`[name="${name}"]`);
      if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement) {
        draft[name] = el.value;
      }
    });
    try {
      localStorage.setItem(KEY, JSON.stringify(draft));
    } catch {
      /* ignore */
    }
  };

  const draft = readDraft();
  keys.forEach((name) => {
    const val = draft[name];
    if (typeof val !== "string" || val === "") return;
    const el = form.querySelector(`[name="${name}"]`);
    if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement) {
      if (!el.value) el.value = val;
    }
  });

  form.addEventListener(
    "input",
    (e) => {
      const t = e.target;
      if (!(t instanceof HTMLElement)) return;
      if (t.getAttribute("name") === "order_comments") return;
      writeDraft();
    },
    true,
  );
})();