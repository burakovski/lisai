(() => {
  const galleries = document.querySelectorAll("[data-lisay-product-gallery]");
  if (!galleries.length) return;

  let overlay = null;
  let index = 0;
  let images = [];
  let alt = "";

  let onKey = null;

  const close = () => {
    if (!overlay) return;
    if (onKey) {
      window.removeEventListener("keydown", onKey);
      onKey = null;
    }
    overlay.remove();
    overlay = null;
    document.body.style.overflow = "";
  };

  const render = () => {
    if (!overlay) return;
    const img = overlay.querySelector("[data-lisay-lightbox-img]");
    const counter = overlay.querySelector("[data-lisay-lightbox-counter]");
    if (img) {
      img.src = images[index];
      img.alt = index === 0 ? alt : "";
    }
    if (counter && images.length > 1) {
      counter.textContent = `${index + 1} / ${images.length}`;
    }
  };

  const open = (urls, start, productAlt) => {
    images = urls;
    index = start;
    alt = productAlt;
    close();
    document.body.style.overflow = "hidden";
    overlay = document.createElement("div");
    overlay.className =
      "fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.innerHTML = `
      <button type="button" class="absolute right-4 top-4 grid h-11 w-11 place-items-center text-white" aria-label="Закрыть" data-lisay-lightbox-close>×</button>
      ${images.length > 1 ? '<button type="button" class="absolute left-3 top-1/2 -translate-y-1/2 px-3 py-2 text-white" data-lisay-lightbox-prev aria-label="Назад">‹</button>' : ""}
      ${images.length > 1 ? '<button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-2 text-white" data-lisay-lightbox-next aria-label="Вперёд">›</button>' : ""}
      <img data-lisay-lightbox-img class="max-h-[90vh] max-w-full object-contain" />
      ${images.length > 1 ? '<p data-lisay-lightbox-counter class="absolute bottom-4 text-sm text-white/80"></p>' : ""}
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    overlay.querySelector("[data-lisay-lightbox-close]")?.addEventListener("click", close);
    overlay.querySelector("[data-lisay-lightbox-prev]")?.addEventListener("click", () => {
      index = (index - 1 + images.length) % images.length;
      render();
    });
    overlay.querySelector("[data-lisay-lightbox-next]")?.addEventListener("click", () => {
      index = (index + 1) % images.length;
      render();
    });
    onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") {
        index = (index + 1) % images.length;
        render();
      }
      if (e.key === "ArrowLeft") {
        index = (index - 1 + images.length) % images.length;
        render();
      }
    };
    window.addEventListener("keydown", onKey, { once: false });
    render();
  };

  galleries.forEach((gallery) => {
    const urls = JSON.parse(gallery.getAttribute("data-images") || "[]");
    const productAlt = gallery.getAttribute("data-alt") || "";
    gallery.querySelectorAll("[data-lisay-gallery-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-lisay-gallery-index") || 0);
        open(urls, i, productAlt);
      });
    });
  });
})();