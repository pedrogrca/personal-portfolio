/* theme.js — alterna claro/escuro. Persiste em localStorage e
   respeita a preferência do sistema no primeiro acesso.
   NOTA: o "flash" inicial já é evitado por um script inline no <head>. */

const KEY = "pg-theme";

export function initTheme() {
  const toggle = document.querySelector(".theme-toggle");
  const root = document.documentElement;

  const apply = (theme) => {
    root.setAttribute("data-theme", theme);
    toggle?.setAttribute("aria-label", theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro");
  };

  // estado atual definido pelo script inline; sincroniza aqui
  let current = root.getAttribute("data-theme") || "dark";
  apply(current);

  toggle?.addEventListener("click", () => {
    current = current === "dark" ? "light" : "dark";
    apply(current);
    try {
      localStorage.setItem(KEY, current);
    } catch (_) {}
  });

  // Se o usuário nunca escolheu, acompanha o sistema em tempo real
  const mq = matchMedia("(prefers-color-scheme: light)");
  mq.addEventListener?.("change", (e) => {
    let saved = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch (_) {}
    if (!saved) {
      current = e.matches ? "light" : "dark";
      apply(current);
    }
  });
}
