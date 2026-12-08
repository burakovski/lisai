(() => {
  const root = document.querySelector("[data-lisay-faq]");
  if (!root) return;

  root.querySelectorAll("[data-lisay-faq-trigger]").forEach((button) => {
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const panel = button.parentElement?.querySelector(".lisay-faq-panel");
      const heart = button.querySelector(".lisay-faq-heart");
      const path = button.querySelector(".lisay-faq-heart-path");
      if (!panel) return;

      const next = !expanded;
      button.setAttribute("aria-expanded", next ? "true" : "false");
      panel.classList.toggle("is-open", next);
      if (heart) {
        heart.classList.toggle("scale-110", next);
        heart.classList.toggle("text-[color:var(--accent)]", next);
        heart.classList.toggle("text-[color:var(--ink)]", !next);
      }
      if (path) {
        path.setAttribute("fill", next ? "currentColor" : "none");
      }
    });
  });
})();