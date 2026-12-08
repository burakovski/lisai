(() => {
  document.querySelectorAll("[data-lisay-spec-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.parentElement?.querySelector("[data-lisay-spec-panel]");
      if (!panel) return;
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      panel.classList.toggle("hidden", open);
    });
  });
})();