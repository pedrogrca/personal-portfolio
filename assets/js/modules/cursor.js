/* cursor.js — cursor customizado com dot rápido + ring com lag.
   Desativa em telas touch (CSS já esconde) e reduced-motion. */

export function initCursor() {
  const cursor = document.querySelector(".cursor");
  if (!cursor) return;
  if (matchMedia("(hover: none), (pointer: coarse)").matches) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const dot = cursor.querySelector(".cursor__dot");
  const ring = cursor.querySelector(".cursor__ring");

  let mx = innerWidth / 2,
    my = innerHeight / 2;
  let rx = mx,
    ry = my;
  let visible = false;

  addEventListener(
    "mousemove",
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        cursor.style.opacity = "1";
      }
    },
    { passive: true }
  );

  addEventListener("mousedown", () => cursor.classList.add("is-down"));
  addEventListener("mouseup", () => cursor.classList.remove("is-down"));
  addEventListener("mouseleave", () => (cursor.style.opacity = "0"));

  // Elementos interativos crescem o ring
  const hoverSel = "a, button, .card--spot, [data-cursor='hover'], input, textarea";
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(hoverSel)) cursor.classList.add("is-hover");
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(hoverSel)) cursor.classList.remove("is-hover");
  });

  const render = () => {
    // dot cola no mouse, ring persegue com atraso (lerp)
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    if (dot) dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    if (ring) ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);
}
