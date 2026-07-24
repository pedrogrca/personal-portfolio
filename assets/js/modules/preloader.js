/* preloader.js — contador 000→100, barra e cortina wipe.
   Respeita prefers-reduced-motion (some instantaneamente). */

export function initPreloader() {
  const el = document.querySelector(".preloader");
  if (!el) return;

  const countEl = el.querySelector("[data-count]");
  const barEl = el.querySelector(".preloader__bar i");
  const curtain = document.querySelector(".preloader__curtain");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const finish = () => {
    el.classList.add("is-done");
    document.body.classList.remove("is-locked");
    document.documentElement.classList.add("is-loaded");
    el.style.transition = "opacity 600ms var(--ease-in-out)";
    el.style.opacity = "0";
    if (curtain) {
      curtain.style.transition = "transform 900ms var(--ease-out-expo)";
      curtain.style.transform = "translateY(-100%)";
    }
    setTimeout(() => el.remove(), 900);
    setTimeout(() => curtain && curtain.remove(), 1000);
    // avisa outros módulos que a entrada pode começar
    document.dispatchEvent(new CustomEvent("preloader:done"));
  };

  if (reduce) {
    finish();
    return;
  }

  document.body.classList.add("is-locked");
  let progress = 0;
  const format = (n) => String(Math.floor(n)).padStart(3, "0");

  const tick = () => {
    // acelera e desacelera de forma orgânica
    const step = progress < 70 ? 2.4 : progress < 90 ? 0.9 : 0.4;
    progress = Math.min(100, progress + step * (0.6 + Math.random() * 0.8));
    if (countEl) {
      const s = format(progress);
      countEl.innerHTML = `${s.slice(0, 1)}<span>${s.slice(1)}</span>`;
    }
    if (barEl) barEl.style.setProperty("--p", progress / 100);

    if (progress < 100) {
      requestAnimationFrame(() => setTimeout(tick, 32));
    } else {
      setTimeout(finish, 420);
    }
  };
  requestAnimationFrame(tick);
}
