// Home: abertura, título rotativo, menu e cursor. O fundo fica em fundo.ts.
import { criarFundo, RITMO_LOADER } from "./fundo";

const html = document.documentElement;
const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- Fundo ---------------- */

const tela = document.querySelector<HTMLCanvasElement>("[data-canvas]");
const fundo = tela && criarFundo(tela, reduzido);
const telaLoader = document.querySelector<HTMLCanvasElement>("[data-ondas]");
const ondas = telaLoader && criarFundo(telaLoader, reduzido, true);

// Da terceira tela em diante o fundo está coberto: para de desenhar e tira os botões fixos do caminho.
const palco = document.querySelector<HTMLElement>("[data-palco]");
const topo = document.querySelector<HTMLElement>("[data-topo]");
let longe = false;
function marcarPosicao() {
  if (!palco) return;
  const fim = palco.getBoundingClientRect().bottom;
  longe = fim <= 0;
  html.classList.toggle("saiu-do-palco", fim < innerHeight - 40);
  topo?.classList.toggle("solido", fim < 80);
}
addEventListener("scroll", marcarPosicao, { passive: true });
addEventListener("resize", marcarPosicao);

function laco(agora: number) {
  requestAnimationFrame(laco);
  if (document.hidden) return;
  if (telaLoader?.isConnected) ondas?.quadro(agora);
  if (longe) return;
  const estado = fundo?.quadro(agora);
  bolinha?.classList.toggle("no-cubo", !!estado?.sobreCubo);
  moverCursor();
}

/* ---------------- Granulação ---------------- */

function granulacao() {
  const el = document.querySelector<HTMLElement>("[data-grao]");
  if (!el) return;
  const c = document.createElement("canvas");
  c.width = c.height = 160;
  const g = c.getContext("2d");
  if (!g) return;
  const img = g.createImageData(160, 160);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() > 0.5 ? 255 : 0;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = Math.random() * 12;
  }
  g.putImageData(img, 0, 0);
  el.style.backgroundImage = `url(${c.toDataURL()})`;
}

/* ---------------- Cursor visível ---------------- */

const bolinha = document.querySelector<HTMLElement>("[data-cursor]");
const bol = { x: 0, y: 0, alvoX: 0, alvoY: 0, ativo: false };

addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  bol.alvoX = e.clientX;
  bol.alvoY = e.clientY;
  if (!bol.ativo) {
    bol.ativo = true;
    bol.x = e.clientX;
    bol.y = e.clientY;
    bolinha?.classList.add("ativo");
  }
}, { passive: true });

document.addEventListener("pointerover", (e) => {
  const alvo = (e.target as Element | null)?.closest?.("a, button");
  bolinha?.classList.toggle("is-over", !!alvo);
});

function moverCursor() {
  if (!bolinha || !bol.ativo) return;
  bol.x += (bol.alvoX - bol.x) * 0.2;
  bol.y += (bol.alvoY - bol.y) * 0.2;
  bolinha.style.transform = `translate(${bol.x.toFixed(1)}px, ${bol.y.toFixed(1)}px)`;
}

/* ---------------- Título rotativo ---------------- */

const rotador = document.querySelector<HTMLElement>("[data-rotador]");
const frases: string[][] = JSON.parse(rotador?.dataset.frases ?? "[]");
let indice = 0;

function montarFrase(i: number) {
  const camada = document.createElement("span");
  camada.className = "rotator__phrase";
  camada.setAttribute("aria-hidden", "true");
  let grupos = frases[i];
  if (i === 0 && matchMedia("(max-aspect-ratio: 5/4)").matches) grupos = [grupos[0], grupos.slice(1).join(" ")];
  const letras: HTMLElement[] = [];
  let codigo: HTMLElement | undefined;
  for (const g of grupos) {
    const palavra = document.createElement("span");
    palavra.className = "rotator__word";
    // Trecho entre chaves: fonte de código, para ser digitado.
    if (g.startsWith("{")) {
      palavra.classList.add("rotator__codigo");
      for (const ch of g) {
        const s = document.createElement("span");
        s.className = "{}".includes(ch) ? "chave" : "";
        s.textContent = ch;
        palavra.append(s);
      }
      codigo = palavra;
      camada.append(palavra);
      continue;
    }
    g.split(" ").forEach((w, k) => {
      if (k) palavra.append(" ");
      const mascara = document.createElement("span");
      mascara.className = "rotator__mask";
      for (const ch of w) {
        const s = document.createElement("span");
        s.className = "rotator__char";
        s.textContent = ch;
        mascara.append(s);
        letras.push(s);
      }
      palavra.append(mascara);
    });
    camada.append(palavra);
  }
  rotador?.append(camada);
  return { camada, letras, codigo };
}

/** Escreve o trecho letra por letra, com o cursor andando junto. */
async function digitar(codigo: HTMLElement) {
  const teclas = [...codigo.children] as HTMLElement[];
  const cursor = document.createElement("i");
  cursor.className = "rotator__cursor";
  codigo.append(cursor);
  teclas.forEach((s) => (s.style.opacity = "0"));
  await new Promise((r) => setTimeout(r, 520));
  for (const s of teclas) {
    s.style.opacity = "1";
    cursor.style.left = `${s.offsetLeft + s.offsetWidth}px`;
    await new Promise((r) => setTimeout(r, 55 + Math.random() * 60));
  }
  cursor.classList.add("piscando");
}

const ENTRA = { duracao: 800, curva: "cubic-bezier(0.23, 1, 0.32, 1)", escalonar: 22 };
const SAI = { duracao: 500, curva: "cubic-bezier(0.55, 0.055, 0.675, 0.19)", escalonar: 12 };
const SEGURA = 2800;

async function tocar(i: number) {
  const { camada, letras, codigo } = montarFrase(i);
  camada.classList.add("ativa");
  // "Seu problema, meu código.": o cubo se resolve nessa frase e embaralha nas outras.
  setTimeout(() => fundo?.resolver(i === 1), 700);
  const entradas = letras.map((l, k) =>
    l.animate([{ transform: "translateY(110%)" }, { transform: "translateY(0)" }], { duration: ENTRA.duracao, delay: k * ENTRA.escalonar, easing: ENTRA.curva, fill: "both" }),
  );
  await Promise.all([...entradas.map((a) => a.finished), codigo && digitar(codigo)]);
  await new Promise((r) => setTimeout(r, SEGURA));
  codigo?.querySelector(".rotator__cursor")?.remove();
  if (codigo) letras.push(...([...codigo.children] as HTMLElement[]));
  const saidas = letras.map((l, k) =>
    l.animate([{ transform: "translateY(0)" }, { transform: "translateY(-110%)" }], { duration: SAI.duracao, delay: k * SAI.escalonar, easing: SAI.curva, fill: "both" }),
  );
  await Promise.all(saidas.map((a) => a.finished));
  camada.remove();
  indice = (indice + 1) % frases.length;
  tocar(indice);
}

function comecarRotador() {
  if (!rotador || !frases.length) return;
  rotador.querySelector(".rotator__phrase")?.remove();
  if (reduzido) {
    montarFrase(0).camada.classList.add("ativa");
    return;
  }
  tocar(0);
}

/* ---------------- Menu e tema ---------------- */

const menu = document.querySelector<HTMLElement>(".menu");
const botaoMenu = document.querySelector<HTMLButtonElement>("[data-menu]");

const rotuloMenu = botaoMenu?.textContent ?? "";

function abrirMenu(abrir: boolean) {
  if (!menu || !botaoMenu) return;
  document.body.classList.toggle("menu-open", abrir);
  html.classList.toggle("menu-open", abrir);
  menu.inert = !abrir;
  document.querySelectorAll<HTMLElement>("main, footer, .wa-flutuante").forEach((el) => (el.inert = abrir));
  botaoMenu.textContent = abrir ? (botaoMenu.dataset.fechar ?? "") : rotuloMenu;
  botaoMenu.setAttribute("aria-expanded", String(abrir));
  if (abrir && !reduzido) {
    menu.querySelectorAll("a").forEach((a, k) =>
      a.animate(
        [{ opacity: 0, transform: "translateY(28px)", filter: "blur(8px)" }, { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" }],
        { duration: 800, delay: 150 + k * 70, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)", fill: "both" },
      ),
    );
  }
}

botaoMenu?.addEventListener("click", () => abrirMenu(!document.body.classList.contains("menu-open")));
menu?.addEventListener("click", (e) => {
  if ((e.target as Element).closest("a")) abrirMenu(false);
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
    abrirMenu(false);
    botaoMenu?.focus();
  }
});

/* ---------------- Loader e entrada ---------------- */

const loader = document.querySelector<HTMLElement>("[data-loader]");

// Borda serrilhada: blocos de 22 px em até 5 fileiras, alguns coloridos.
function bordaLoader(largura: number) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "loader__edge");
  svg.setAttribute("width", String(largura));
  svg.setAttribute("height", "110");
  svg.setAttribute("aria-hidden", "true");
  const sorte = (e: number) => Math.abs(Math.sin(e) * 43758.5453) % 1;
  const caminhos = ["", "", "", ""];
  for (let n = 0; n < 5; n++) {
    const limite = (1 - n / 5) ** 1.5;
    for (let i = 0; i * 22 < largura; i++) {
      if (sorte(i * 97.13 + n * 13.7) >= limite) continue;
      const e = sorte(i * 41.7 + n * 71.3);
      const a = n > 0 && e < 0.18 ? 1 + Math.floor(e / 0.06) : 0;
      caminhos[a] += `M${i * 22} ${n * 22}h22.5v22.5h-22.5z`;
    }
  }
  const tons = ["", "#ffc800", "#2f5bff", "#ff2e88"];
  caminhos.forEach((d, i) => {
    const p = document.createElementNS(ns, "path");
    p.setAttribute("d", d);
    if (i) p.setAttribute("fill", tons[i]);
    svg.append(p);
  });
  return svg;
}

function revelar() {
  html.classList.remove("com-loader");
  html.classList.add("revelado");
  comecarRotador();
  // Só com a primeira frase na tela dá para saber quanto espaço sobra para o cubo.
  fundo?.ajustar();
  fundo?.revelar();
}

async function abrirLoader() {
  if (!loader || !html.classList.contains("com-loader")) {
    loader?.remove();
    return revelar();
  }
  loader.append(bordaLoader(innerWidth));
  ondas?.ajustar();
  ondas?.revelar();
  // Tempo para os laços se formarem e flutuarem um pouco.
  const formou = new Promise((r) => setTimeout(r, reduzido ? 0 : 4200));
  const animacoes = reduzido ? [] : loader.getAnimations({ subtree: true });
  animacoes.forEach((a) => (a.playbackRate = RITMO_LOADER));
  const carregou = new Promise<void>((r) => (document.readyState === "complete" ? r() : addEventListener("load", () => r(), { once: true })));
  // Clique ou tecla pula a abertura.
  const pulou = new Promise<void>((r) => ["pointerdown", "keydown"].forEach((e) => addEventListener(e, () => r(), { once: true })));
  const terminou = Promise.all([Promise.allSettled(animacoes.map((a) => a.finished)), carregou, formou, document.fonts.ready]);
  await Promise.race([terminou, pulou]);
  if (reduzido) {
    revelar();
    await loader.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" }).finished;
    loader.remove();
    return;
  }
  await new Promise((r) => setTimeout(r, 300));
  setTimeout(revelar, 400);
  const altura = loader.offsetHeight + 110;
  await loader.animate([{ transform: "translateY(0)" }, { transform: `translateY(${-altura}px)` }], {
    duration: 950,
    easing: "cubic-bezier(0.86, 0, 0.07, 1)",
    fill: "forwards",
  }).finished;
  loader.remove();
}

/* ---------------- Início ---------------- */

// Atraso de cada faixa de pixels do nome (via CSSOM, porque a CSP bloqueia style no HTML).
document.querySelectorAll<SVGPathElement>(".wordmark__shape").forEach((el, i) => el.style.setProperty("--i", String(i)));

granulacao();
fundo?.ajustar();
addEventListener("resize", () => fundo?.ajustar());
document.fonts.ready.then(() => fundo?.ajustar());
marcarPosicao();
requestAnimationFrame(laco);
abrirLoader();
