/* terminal.js — console fake interativo.
   1) Roda uma sequência automática de boas-vindas ao entrar na viewport.
   2) Depois, o visitante pode digitar comandos reais (help, whoami, ...). */

const PROMPT = `<span class="console__prompt">pedro@portfolio</span>:<span class="console__path">~</span>$ `;

const COMMANDS = {
  help: () => [
    "Comandos disponíveis:",
    "  <span class='console__key'>whoami</span>     quem é o Pedro",
    "  <span class='console__key'>skills</span>     stack principal",
    "  <span class='console__key'>projects</span>   projetos em destaque",
    "  <span class='console__key'>experience</span> trajetória profissional",
    "  <span class='console__key'>contact</span>    como falar comigo",
    "  <span class='console__key'>resume</span>     baixar currículo",
    "  <span class='console__key'>clear</span>      limpar o terminal",
  ],
  whoami: () => [
    "Pedro Henrique Graça de Assis Silva",
    "Desenvolvedor Full-Stack · cofundador da Ordem Dev",
    "Estudante de ADS no IFRN · Inglês C2",
    "Resolvo problemas com código — do banco ao pixel.",
  ],
  skills: () => [
    "front  → HTML · CSS · JavaScript",
    "back   → Python · Django · C# · APIs REST",
    "data   → SQL · Supabase · SQLite",
    "design → Figma · UI/UX",
    "tools  → Git · GitHub · Trello",
  ],
  projects: () => [
    "1. Elo Potiguar — liderança · UI/UX · Hackathon Top 5",
    "   → elopotiguar.vercel.app",
    "2. Ordem Dev    — software house · cofundador",
    "   → ordemdevportfolio.vercel.app",
  ],
  experience: () => [
    "Ordem Dev        — Dev Full-Stack & cofundador (atual)",
    "Alares           — Jovem Aprendiz Administrativo (atual)",
    "Teleperformance  — Interação bilíngue (2025 · inglês)",
  ],
  contact: () => [
    "email    → pedrograaca@gmail.com",
    "github   → github.com/pedrogrca",
    "linkedin → linkedin.com/in/pedrogrca",
  ],
  resume: () => {
    const link = document.querySelector("[data-resume]");
    if (link) setTimeout(() => link.click(), 300);
    return ["baixando curriculo.pdf ..."];
  },
  sudo: () => ["permissão negada: boa tentativa 😏"],
  ls: () => ["sobre/  stack/  experiencia/  projetos/  contato/  README.md"],
};

const INTRO = [
  { cmd: "whoami", delay: 700 },
  { cmd: "skills", delay: 900 },
];

export function initTerminal() {
  const term = document.querySelector("[data-terminal]");
  if (!term) return;

  const body = term.querySelector(".console__body");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let inputLine = null;
  let started = false;

  const scroll = () => (body.scrollTop = body.scrollHeight);

  const printLines = (lines) => {
    lines.forEach((l) => {
      const div = document.createElement("div");
      div.className = "console__line console__out";
      div.innerHTML = l;
      body.appendChild(div);
    });
    scroll();
  };

  const printCommandEcho = (cmd) => {
    const div = document.createElement("div");
    div.className = "console__line";
    div.innerHTML = PROMPT + escapeHtml(cmd);
    body.appendChild(div);
    scroll();
  };

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      body.querySelectorAll(".console__line").forEach((n) => n.remove());
      return;
    }
    const fn = COMMANDS[cmd];
    if (fn) printLines(fn());
    else
      printLines([
        `comando não encontrado: ${escapeHtml(cmd)}`,
        "digite <span class='console__key'>help</span> para ver as opções.",
      ]);
  };

  // Linha de input editável (contenteditable) ao final
  const mountInput = () => {
    inputLine = document.createElement("div");
    inputLine.className = "console__line";
    inputLine.innerHTML =
      PROMPT +
      `<span class="console__in" contenteditable="true" spellcheck="false" autocapitalize="off"></span><span class="console__cursor"></span>`;
    body.appendChild(inputLine);

    const field = inputLine.querySelector(".console__in");
    field.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const value = field.textContent;
        // "congela" a linha atual e imprime saída
        inputLine.querySelector(".console__cursor")?.remove();
        field.setAttribute("contenteditable", "false");
        run(value);
        mountInput();
      }
    });
    field.focus();
    scroll();
  };

  const typeCommand = (cmd) =>
    new Promise((resolve) => {
      printCommandEcho("");
      const line = body.lastChild;
      let i = 0;
      const type = () => {
        line.innerHTML = PROMPT + escapeHtml(cmd.slice(0, i)) + `<span class="console__cursor"></span>`;
        scroll();
        if (i++ < cmd.length) setTimeout(type, 55 + Math.random() * 50);
        else {
          line.innerHTML = PROMPT + escapeHtml(cmd);
          resolve();
        }
      };
      type();
    });

  const playIntro = async () => {
    if (reduce) {
      INTRO.forEach(({ cmd }) => {
        printCommandEcho(cmd);
        run(cmd);
      });
      mountInput();
      return;
    }
    for (const { cmd, delay } of INTRO) {
      await typeCommand(cmd);
      await wait(220);
      run(cmd);
      await wait(delay);
    }
    printLines(["digite <span class='console__key'>help</span> e explore ↴"]);
    mountInput();
  };

  // Dispara só quando visível
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !started) {
          started = true;
          playIntro();
          obs.disconnect();
        }
      });
    },
    { threshold: 0.4 }
  );
  io.observe(term);

  // clicar em qualquer lugar foca o input
  term.addEventListener("click", () => {
    inputLine?.querySelector(".console__in")?.focus();
  });
}

function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
