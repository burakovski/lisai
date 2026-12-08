(() => {
  document.querySelectorAll("[data-lisay-expand-image]").forEach((root) => {
    const frame = root.querySelector("[data-lisay-expand-frame]");
    const photo = root.querySelector("[data-lisay-expand-photo]");
    if (!frame || !photo) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      frame.style.width = "100%";
      photo.style.opacity = "1";
      return;
    }

    let raf = 0;
    const update = () => {
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.92;
      const end = vh * 0.28;
      const progress = Math.min(
        1,
        Math.max(0, (start - rect.top) / Math.max(1, start - end)),
      );
      const widthEased = 1 - (1 - progress) ** 2.4;
      frame.style.width = `${widthEased * 100}%`;
      if (widthEased < 0.5) {
        photo.style.opacity = "0";
      } else {
        const t = (widthEased - 0.5) / 0.5;
        const fade = 1 - (1 - t) ** 1.8;
        photo.style.opacity = String(fade);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
  });
})();