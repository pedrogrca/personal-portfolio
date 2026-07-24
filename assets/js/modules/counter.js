/* counter.js — anima números [data-count-to] quando entram na viewport.
   Suporta sufixo (+, %, K) e easing de saída suave. */

export function initCounters() {
  const els = document.querySelectorAll("[data-count-to]");
  if (!els.length) return;

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const run = (el) => {
    const target = parseFloat(el.dataset.countTo);
    const suffix = el.dataset.suffix || "";
    const dur = Number(el.dataset.duration) || 1600;
    const decimals = (el.dataset.countTo.split(".")[1] || "").length;

    if (reduce) {
      el.innerHTML = format(target, decimals, suffix);
      return;
    }

    const start = performance.now();
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const val = target * easeOut(t);
      el.innerHTML = format(val, decimals, suffix);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const format = (val, decimals, suffix) => {
    const n = val.toFixed(decimals);
    return suffix ? `${n}<span class="suffix">${suffix}</span>` : n;
  };

  if (!("IntersectionObserver" in window)) {
    els.forEach(run);
    return;
  }

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        run(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.6 }
  );
  els.forEach((el) => io.observe(el));
}
