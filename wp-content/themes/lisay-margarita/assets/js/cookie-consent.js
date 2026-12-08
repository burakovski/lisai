(() => {
  const STORAGE_KEY = "lm-cookie-consent";
  const root = document.querySelector("[data-lisay-cookie-consent]");
  if (!root) return;

  const read = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === "all" || raw === "necessary") return raw;
    } catch {
      /* private mode */
    }
    return null;
  };

  const write = (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* private mode */
    }
    document.documentElement.removeAttribute("data-cookie-banner");
    window.dispatchEvent(
      new CustomEvent("lm:cookie-consent", { detail: { value } }),
    );
  };

  const open = () => {
    root.hidden = false;
    root.classList.remove("hidden");
    document.documentElement.dataset.cookieBanner = "open";
  };

  const close = () => {
    root.hidden = true;
    root.classList.add("hidden");
    delete document.documentElement.dataset.cookieBanner;
  };

  if (read() === null) open();
  else close();

  root.querySelectorAll("[data-lisay-cookie-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-lisay-cookie-choice");
      if (value === "all" || value === "necessary") {
        write(value);
        close();
      }
    });
  });
})();