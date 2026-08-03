/* parallax.js — deslocamento sutil de elementos [data-parallax] no scroll.
   valor = velocidade (negativo sobe mais devagar). Usa só transform. */

export function initParallax() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const els = [...document.querySelectorAll("[data-parallax]")];
  if (!els.length) return;

  let raf = false;
  const offsets = new WeakMap();

  const update = () => {
    const vh = innerHeight;
    els.forEach((el) => {
      const speed = Number(el.dataset.parallax) || 0.15;
      const r = el.getBoundingClientRect();
      const previousOffset = offsets.get(el) || 0;
      // Remove o deslocamento anterior da medição para evitar feedback e tremor.
      const naturalTop = r.top - previousOffset;
      // 0 quando o elemento está centralizado na viewport
      const center = naturalTop + r.height / 2 - vh / 2;
      const nextOffset = center * -speed;
      offsets.set(el, nextOffset);
      el.style.transform = `translate3d(0, ${nextOffset}px, 0)`;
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
