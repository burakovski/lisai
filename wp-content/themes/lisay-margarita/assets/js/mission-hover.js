(() => {
  const root = document.querySelector("[data-lisay-mission]");
  if (!root) return;

  const photos = JSON.parse(root.getAttribute("data-photos") || "[]");
  if (!photos.length) return;

  const CYCLE_MS = 300;
  const TOUCH_MQ = "(max-width: 1023px)";
  let index = 0;
  let armed = false;
  let timer = null;
  let leaveTimer = null;

  const stacks = [...root.querySelectorAll("[data-lisay-mission-stack]")];

  const ensureFrames = () => {
    stacks.forEach((stack) => {
      if (stack.querySelectorAll("img").length > 1) return;
      photos.forEach((src, i) => {
        if (i === 0) return;
        const img = document.createElement("img");
        img.alt = "";
        img.dataset.src = src;
        img.className =
          "absolute inset-0 h-full w-full object-cover object-center grayscale transition-opacity duration-150 opacity-0";
        img.loading = "lazy";
        img.decoding = "async";
        stack.appendChild(img);
      });
    });
  };

  const render = () => {
    stacks.forEach((stack) => {
      [...stack.querySelectorAll("img")].forEach((img, i) => {
        if (armed && i > 0 && img.dataset.src && !img.dataset.loaded) {
          img.src = img.dataset.src;
          img.dataset.loaded = "1";
        }
        const visible = i === index;
        img.classList.toggle("opacity-100", visible);
        img.classList.toggle("opacity-0", !visible);
      });
    });
  };

  const stop = () => {
    if (leaveTimer) clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      index = 0;
      armed = false;
      render();
      leaveTimer = null;
    }, 40);
  };

  const start = () => {
    if (leaveTimer) {
      clearTimeout(leaveTimer);
      leaveTimer = null;
    }
    armed = true;
    ensureFrames();
    if (!timer) {
      index = 0;
      timer = setInterval(() => {
        index = (index + 1) % photos.length;
        render();
      }, CYCLE_MS);
    }
    render();
  };

  const hoverTargets = [
    root.querySelector("[data-lisay-mission-title]"),
    ...stacks,
  ].filter(Boolean);

  hoverTargets.forEach((el) => {
    el.addEventListener("pointerenter", start);
    el.addEventListener("pointerleave", stop);
  });

  const mq = window.matchMedia(TOUCH_MQ);
  const io = new IntersectionObserver(
    (entries) => {
      if (!mq.matches) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) start();
        else stop();
      });
    },
    { threshold: 0.05 },
  );
  stacks.forEach((el) => io.observe(el));
  mq.addEventListener("change", () => {
    if (!mq.matches) stop();
  });

  render();
})();