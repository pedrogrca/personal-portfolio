/* reveal.js — scroll reveal via IntersectionObserver.
   Também preenche a timeline e a linha de progresso interna.
   Suporta stagger automático em grupos [data-reveal-group]. */

export function initReveal() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Aplica stagger: cada filho ganha --delay incremental
  document.querySelectorAll("[data-reveal-group]").forEach((group) => {
    const gap = Number(group.dataset.revealGroup) || 80;
    [...group.children].forEach((child, i) => {
      if (child.hasAttribute("data-reveal")) {
        child.style.setProperty("--delay", `${i * gap}ms`);
      }
    });
  });

  const items = document.querySelectorAll("[data-reveal], .tl-item");

  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    document.querySelectorAll(".timeline__line").forEach((l) => l.style.setProperty("--fill", "100%"));
    return;
  }

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.15 }
  );

  const startObserving = () => items.forEach((el) => io.observe(el));
  // O conteúdo acima da dobra só deve animar depois que o preloader sair.
  if (document.documentElement.classList.contains("is-loaded") || !document.querySelector(".preloader")) {
    startObserving();
  } else {
    document.addEventListener("preloader:done", startObserving, { once: true });
  }

  // Timeline: a linha preenche conforme entra na viewport
  const timeline = document.querySelector(".timeline");
  const line = document.querySelector(".timeline__line");
  if (timeline && line) {
    const fill = () => {
      const rect = timeline.getBoundingClientRect();
      const start = innerHeight * 0.85;
      const total = rect.height + start * 0.4;
      const passed = start - rect.top;
      const pct = Math.max(0, Math.min(100, (passed / total) * 100));
      line.style.setProperty("--fill", pct.toFixed(1) + "%");
    };
    let raf = false;
    addEventListener(
      "scroll",
      () => {
        if (!raf) {
          requestAnimationFrame(() => {
            fill();
            raf = false;
          });
          raf = true;
        }
      },
      { passive: true }
    );
    fill();
  }
}
