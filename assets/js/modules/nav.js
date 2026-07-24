/* nav.js — header inteligente (esconde/mostra), barra de progresso,
   scroll spy, menu mobile e âncoras suaves. */

export function initNav() {
  const header = document.querySelector(".header");
  const progress = document.querySelector(".header__progress");
  const burger = document.querySelector(".burger");
  const menu = document.querySelector(".menu");
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const sections = navLinks
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  /* ---------- Header hide/show + progresso + estado scrolled ---------- */
  let lastY = window.scrollY;
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    const docH = document.documentElement.scrollHeight - innerHeight;
    const p = docH > 0 ? y / docH : 0;
    if (progress) progress.style.setProperty("--progress", p.toFixed(4));

    if (header) {
      header.classList.toggle("is-scrolled", y > 8);
      // esconde ao descer, mostra ao subir (mas nunca no topo)
      if (y > lastY && y > 240 && !menu?.classList.contains("is-open")) {
        header.classList.add("is-hidden");
      } else {
        header.classList.remove("is-hidden");
      }
    }
    lastY = y;
    ticking = false;
  };

  addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  onScroll();

  /* ---------- Scroll spy ---------- */
  if (sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((l) =>
            l.classList.toggle("is-active", l.getAttribute("href") === id)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Menu mobile ---------- */
  const closeMenu = () => {
    menu?.classList.remove("is-open");
    burger?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");
  };
  const toggleMenu = () => {
    const open = menu?.classList.toggle("is-open");
    burger?.setAttribute("aria-expanded", String(!!open));
    document.body.classList.toggle("is-locked", !!open);
  };

  burger?.addEventListener("click", toggleMenu);
  menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}
