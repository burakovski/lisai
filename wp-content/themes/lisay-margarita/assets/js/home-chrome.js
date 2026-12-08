(() => {
  const header = document.querySelector("[data-lisay-header]");
  const hero = document.getElementById("hero");
  if (!header || !hero || !header.classList.contains("header-hero-fade")) return;

  const sync = (past) => {
    header.classList.toggle("is-past-hero", past);
  };

  const observer = new IntersectionObserver(
    ([entry]) => {
      sync(!entry.isIntersecting);
    },
    { root: null, threshold: 0, rootMargin: "-80px 0px 0px 0px" },
  );

  observer.observe(hero);
  sync(hero.getBoundingClientRect().bottom <= 80);
})();