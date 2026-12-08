(() => {
  const toggle = document.querySelector("[data-lisay-nav-toggle]");
  const panel = document.querySelector("[data-lisay-nav-panel]");
  if (!toggle || !panel) return;

  toggle.addEventListener("click", () => {
    const open = !panel.classList.contains("hidden");
    panel.classList.toggle("hidden", open);
    toggle.setAttribute("aria-expanded", open ? "false" : "true");
  });
})();