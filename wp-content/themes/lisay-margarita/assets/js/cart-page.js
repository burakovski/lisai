(() => {
  const page = document.querySelector("[data-lisay-cart-page]");
  if (!page) return;

  const form = page.querySelector(".woocommerce-cart-form");
  const updateBtn = form?.querySelector("[data-lisay-cart-update]");
  const layout = page.querySelector("[data-lisay-cart-layout]");
  const list = page.querySelector("[data-lisay-cart-list]");
  const aside = page.querySelector("[data-lisay-cart-aside]");
  const compactBar = page.querySelector("[data-lisay-cart-compact-bar]");

  const submitUpdate = () => {
    updateBtn?.click();
  };

  page.querySelectorAll("[data-lisay-qty-minus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-lisay-qty-minus");
      if (!key) return;
      const input = form?.querySelector(`[data-lisay-cart-qty="${key}"]`);
      const label = page.querySelector(`[data-lisay-qty-label="${key}"]`);
      if (!input) return;
      const next = Math.max(0, Number(input.value) - 1);
      input.value = String(next);
      if (label) label.textContent = String(next);
      if (next === 0) {
        const remove = btn.closest(".lisay-cart-line")?.querySelector('a[href*="remove_item"]');
        if (remove instanceof HTMLAnchorElement) window.location.href = remove.href;
        return;
      }
      submitUpdate();
    });
  });

  page.querySelectorAll("[data-lisay-qty-plus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-lisay-qty-plus");
      if (!key) return;
      const input = form?.querySelector(`[data-lisay-cart-qty="${key}"]`);
      const label = page.querySelector(`[data-lisay-qty-label="${key}"]`);
      if (!input) return;
      const next = Number(input.value) + 1;
      input.value = String(next);
      if (label) label.textContent = String(next);
      submitUpdate();
    });
  });

  page.querySelector("[data-lisay-cart-clear]")?.addEventListener("click", () => {
    window.location.href = `${window.location.pathname}?empty-cart=1`;
  });

  if (!layout || !list || !aside || !compactBar) return;

  const syncCompact = () => {
    const compact = aside.offsetTop > list.offsetTop + 12;
    page.classList.toggle("pb-28", compact);
    aside.classList.toggle("pointer-events-none", compact);
    aside.classList.toggle("h-0", compact);
    aside.classList.toggle("overflow-hidden", compact);
    aside.classList.toggle("border-0", compact);
    aside.classList.toggle("p-0", compact);
    aside.classList.toggle("opacity-0", compact);
    aside.setAttribute("aria-hidden", compact ? "true" : "false");
    compactBar.classList.toggle("hidden", !compact);
    compactBar.classList.toggle("block", compact);
    compactBar.setAttribute("aria-hidden", compact ? "false" : "true");
  };

  syncCompact();
  const ro = new ResizeObserver(syncCompact);
  ro.observe(layout);
  ro.observe(list);
  ro.observe(aside);
  window.addEventListener("resize", syncCompact);
})();