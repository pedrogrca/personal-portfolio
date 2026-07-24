/* easter.js — easter eggs discretos:
   1) Konami code (↑↑↓↓←→←→ B A) → modo "party" com rotação de matiz.
   2) Mensagem no console do navegador para quem inspeciona o código. */

export function initEasterEggs() {
  // ---------- Mensagem para curiosos no DevTools ----------
  const style = "color:#7c5cff;font-family:monospace;font-size:12px;";
  console.log(
    "%c⟡ Olá, dev curioso.\n" +
      "Gostou do código? Vamos conversar → github.com/pedrogrca\n" +
      "Dica: tente o Konami Code nesta página. ↑↑↓↓←→←→BA",
    style
  );

  // ---------- Konami code ----------
  const seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let idx = 0;

  addEventListener("keydown", (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    idx = key === seq[idx] ? idx + 1 : key === seq[0] ? 1 : 0;
    if (idx === seq.length) {
      idx = 0;
      party();
    }
  });

  let partyOn = false;
  function party() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    partyOn = !partyOn;
    document.documentElement.style.transition = "filter 400ms ease";
    if (partyOn) {
      let hue = 0;
      document.documentElement.dataset.party = "1";
      const loop = () => {
        if (!partyOn) {
          document.documentElement.style.filter = "";
          return;
        }
        hue = (hue + 1.5) % 360;
        document.documentElement.style.filter = `hue-rotate(${hue}deg)`;
        requestAnimationFrame(loop);
      };
      loop();
      toast("🎉 modo festa ativado — Konami!");
    } else {
      delete document.documentElement.dataset.party;
      toast("modo festa desligado");
    }
  }

  function toast(msg) {
    let el = document.querySelector(".egg-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "egg-toast";
      el.style.cssText =
        "position:fixed;left:50%;bottom:32px;transform:translateX(-50%) translateY(20px);" +
        "z-index:120;padding:12px 20px;border-radius:999px;background:var(--accent);color:#fff;" +
        "font-family:var(--font-mono);font-size:13px;font-weight:600;box-shadow:var(--shadow-lg);" +
        "opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    requestAnimationFrame(() => {
      el.style.opacity = "1";
      el.style.transform = "translateX(-50%) translateY(0)";
    });
    clearTimeout(el._t);
    el._t = setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateX(-50%) translateY(20px)";
    }, 2400);
  }
}
