/* ============================================================
   main.js — orquestrador. Cada módulo é isolado e falha sozinho.
   Se um init() lançar erro, os outros continuam funcionando.
   ============================================================ */

import { initPreloader } from "./modules/preloader.js";
import { initCursor } from "./modules/cursor.js";
import { initNav } from "./modules/nav.js";
import { initTheme } from "./modules/theme.js";
import { initReveal } from "./modules/reveal.js";
import { initMagnetic } from "./modules/magnetic.js";
import { initCounters } from "./modules/counter.js";
import { initTilt } from "./modules/tilt.js";
import { initParallax } from "./modules/parallax.js";
import { initTerminal } from "./modules/terminal.js";
import { initEasterEggs } from "./modules/easter.js";

const modules = [
  ["theme", initTheme],
  ["preloader", initPreloader],
  ["cursor", initCursor],
  ["nav", initNav],
  ["reveal", initReveal],
  ["magnetic", initMagnetic],
  ["counters", initCounters],
  ["tilt", initTilt],
  ["parallax", initParallax],
  ["terminal", initTerminal],
  ["easter", initEasterEggs],
];

function boot() {
  for (const [name, init] of modules) {
    try {
      init();
    } catch (err) {
      console.warn(`[portfolio] módulo "${name}" falhou:`, err);
    }
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
