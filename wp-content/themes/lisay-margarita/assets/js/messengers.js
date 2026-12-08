(() => {
  const dock = document.querySelector("[data-lisay-messengers]");
  if (!dock) return;

  const links = [...dock.querySelectorAll("a")];
  const hero = document.getElementById("hero");

  const setVisible = (on) => {
    dock.classList.toggle("pointer-events-none", !on);
    dock.classList.toggle("opacity-0", !on);
    dock.classList.toggle("chrome-dock-in", on);
    dock.classList.toggle("chrome-dock-out", !on);
    dock.setAttribute("aria-hidden", on ? "false" : "true");
    links.forEach((a) => a.setAttribute("tabindex", on ? "0" : "-1"));
  };

  if (!hero) {
    setVisible(true);
    return;
  }

  const sync = (past) => setVisible(past);

  const observer = new IntersectionObserver(
    ([entry]) => {
      sync(!entry.isIntersecting);
    },
    { threshold: 0, rootMargin: "-80px 0px 0px 0px" },
  );
  observer.observe(hero);
  sync(hero.getBoundingClientRect().bottom <= 80);
})();