(() => {
  const CHROME_BTN =
    "grid size-11 shrink-0 place-items-center border border-[color:var(--line)] bg-white text-[color:var(--ink)] transition hover:border-[color:var(--ink)]";

  document.querySelectorAll("[data-lisay-mobile-hero]").forEach((root) => {
    const hero = root.querySelector("[data-lisay-mobile-hero-stage]");
    if (!hero) return;

    const title = root.getAttribute("data-title") || "";
    const price = root.getAttribute("data-price") || "";
    const shopUrl = root.getAttribute("data-shop-url") || "/shop/";

    let compact = false;
    let barReady = false;
    let barEl = null;
    let animKey = 0;

    const sync = () => {
      const rect = hero.getBoundingClientRect();
      if (rect.height <= 0) {
        compact = false;
        update();
        return;
      }
      const visible = Math.max(
        0,
        Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0),
      );
      const next = visible / rect.height < 0.15;
      if (next !== compact) {
        compact = next;
        if (compact) barReady = true;
        animKey += 1;
      }
      update();
    };

    const update = () => {
      root.querySelectorAll("[data-lisay-hero-chrome]").forEach((el) => {
        el.classList.toggle("pointer-events-none", compact);
        el.classList.toggle("opacity-0", compact);
        el.classList.toggle("opacity-100", !compact);
      });

      if (!barReady) return;

      if (!barEl) {
        barEl = document.createElement("div");
        barEl.setAttribute("data-lisay-mobile-hero-bar", "");
        barEl.className =
          "fixed inset-x-0 top-[5.25rem] z-[55] border-b border-[color:var(--line)] bg-white sm:hidden";
        document.body.appendChild(barEl);
      }

      barEl.setAttribute("aria-hidden", compact ? "false" : "true");
      barEl.className = `fixed inset-x-0 top-[5.25rem] z-[55] border-b border-[color:var(--line)] bg-white sm:hidden ${
        compact ? "chrome-header-in" : "chrome-header-out pointer-events-none"
      }`;
      barEl.innerHTML = `
        <div class="relative mx-auto flex h-14 max-w-[1680px] items-center justify-between pl-4 pr-4" key="${animKey}">
          <a href="${shopUrl.replace(/"/g, "&quot;")}" class="${CHROME_BTN} relative z-[1]" aria-label="Назад">←</a>
          <div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-14 text-center">
            <p class="text-sm font-medium leading-tight tracking-[-0.02em] text-[color:var(--ink)]">${price}</p>
            <p class="text-sm font-medium leading-tight text-[color:var(--ink)]">${title}</p>
          </div>
          <button type="button" class="${CHROME_BTN} relative z-[1]" data-lisay-share aria-label="Поделиться">↗</button>
        </div>
      `;
      barEl.querySelector("[data-lisay-share]")?.addEventListener("click", share);
    };

    async function share() {
      const url = window.location.href;
      try {
        if (navigator.share) {
          await navigator.share({ title, url });
          return;
        }
        await navigator.clipboard.writeText(url);
      } catch {
        /* cancel */
      }
    }

    root.querySelector("[data-lisay-share]")?.addEventListener("click", share);

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
  });
})();