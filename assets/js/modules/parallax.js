/* parallax.js — deslocamento sutil de elementos [data-parallax] no scroll.
   valor = velocidade (negativo sobe mais devagar). Usa só transform. */

export function initParallax() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const els = [...document.querySelectorAll("[data-parallax]")];
  if (!els.length) return;

  let raf = false;

  const update = () => {
    const vh = innerHeight;
    els.forEach((el) => {
      const speed = Number(el.dataset.parallax) || 0.15;
      const r = el.getBoundingClientRect();
      // 0 quando o elemento está centralizado na viewport
      const center = r.top + r.height / 2 - vh / 2;
      el.style.transform = `translate3d(0, ${center * -speed}px, 0)`;
    });
    raf = false;
  };

  addEventListener(
    "scroll",
    () => {
      if (!raf) {
        requestAnimationFrame(update);
        raf = true;
      }
    },
    { passive: true }
  );
  addEventListener("resize", update, { passive: true });
  update();
}
