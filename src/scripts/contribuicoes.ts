// Card de contribuições em movimento, com as molas da Motion (motion.dev).
// Entrada (Ímã): os pontos surgem espalhados e se juntam no calendário, enquanto o total de dias é contado.
// Depois, uma lente segue o mouse ou o dedo.
// Um canvas desenha enquanto há movimento, porque mover centenas de nós de SVG trava no celular.
// Parado, quem aparece é o SVG. Ele também recebe o mouse e o toque o tempo todo.
// Importado por github.ts só quando o card se aproxima da tela, e nunca com "menos movimento".
import { springValue } from "motion";
import { mola, sorte } from "./mola";

const PASSO = 14, TOPO = 20, ALCANCE = 58, VOLTA = Math.PI * 2;
const limita = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

interface Ponto {
  el: SVGCircleElement; x: number; y: number; r: number; n: number;
  dx: number; dy: number; s: number; o: number; tinta: string;
  /** De onde o ponto vem na entrada e quando ele parte. */
  ex: number; ey: number; parte: number;
}

export function mover(card: HTMLElement) {
  const rol = card.querySelector<HTMLElement>("[data-gh-rolagem]")!;
  const svg = card.querySelector<SVGSVGElement>(".gh-grade")!;
  const forte = card.querySelector<HTMLElement>(".gh-resumo strong")!;
  const total = Number(forte.textContent);
  const tela = document.createElement("canvas");
  const ctx = tela.getContext("2d");
  if (!ctx) return;
  tela.className = "gh-canvas";
  tela.setAttribute("aria-hidden", "true");
  rol.append(tela);

  const pontos: Ponto[] = [...svg.querySelectorAll<SVGCircleElement>(".gh-dia")].map((el) => {
    const x = Number(el.getAttribute("cx")), y = Number(el.getAttribute("cy"));
    const n = [4, 3, 2, 1].find((k) => el.classList.contains(`n${k}`)) ?? 0;
    return { el, x, y, n, r: Number(el.getAttribute("r")), dx: 0, dy: 0, s: 1, o: 1, tinta: "", ex: 0, ey: 0, parte: 0 };
  });

  let k = 1, escala = 1, cores: string[] = [], azul = "";
  const mede = () => {
    const caixa = svg.viewBox.baseVal, larg = svg.getBoundingClientRect().width, dpr = Math.min(2, devicePixelRatio || 1);
    escala = larg / caixa.width;
    k = escala * dpr;
    tela.width = Math.round(larg * dpr);
    tela.height = Math.round(caixa.height * k);
    tela.style.width = `${larg}px`;
    tela.style.height = `${caixa.height * escala}px`;
  };
  const pega = () => {
    cores = [0, 1, 2, 3, 4].map((n) => getComputedStyle(card.querySelector(`.gh-legenda .n${n}`)!).fill);
    azul = getComputedStyle(tela).color;
    for (const p of pontos) p.tinta = cores[p.n];
  };
  const lado = svg.viewBox.baseVal.width, base = TOPO + 7 * PASSO;
  const mostra = (sim: boolean) => card.classList.toggle("em-canvas", sim);
  const desenha = () => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, tela.width, tela.height);
    ctx.setTransform(k, 0, 0, k, 0, 0);
    for (const p of pontos) {
      if (p.o <= 0.01) continue;
      ctx.globalAlpha = p.o;
      ctx.fillStyle = p.tinta;
      ctx.beginPath();
      ctx.arc(p.x + p.dx, p.y + p.dy, p.r * p.s, 0, VOLTA);
      ctx.fill();
    }
  };

  /* ---------------- Entrada ---------------- */
  let entrando = true;
  const junta = mola(0.22, 0.85), fim = 0.7 + junta.dura;
  pontos.forEach((p, i) => {
    // O lugar sorteado fica sempre dentro da grade, para nenhum ponto aparecer cortado.
    const raio = p.r * 2, x = p.x + (sorte(i) - 0.5) * 260;
    p.ex = (x < raio ? 2 * raio - x : x > lado - raio ? 2 * (lado - raio) - x : x) - p.x;
    p.ey = TOPO + raio + sorte(i + 1000) * (7 * PASSO - 2 * raio) - p.y;
    p.parte = 0.35 + sorte(i + 2000) * 0.35;
  });
  const escreve = (v: number) => { const texto = String(Math.round(v)); if (forte.textContent !== texto) forte.textContent = texto; };
  const quadro = (t: number) => {
    for (const p of pontos) {
      const f = 1 - junta(t - p.parte);
      p.dx = p.ex * f;
      p.dy = p.ey * f;
      p.s = p.n ? 1 : 1 + Math.max(0, f);
      p.o = limita(t / 0.35);
    }
    escreve(total * (1 - (1 - limita(t / 1.5)) ** 2));
  };
  const prepara = () => {
    mede();
    pega();
    // O número guarda a largura final, para o texto ao lado não andar durante a contagem.
    forte.style.flex = "";
    escreve(total);
    forte.style.flex = `0 0 ${forte.getBoundingClientRect().width}px`;
    quadro(0);
    desenha();
    mostra(true);
  };
  const termina = () => {
    entrando = false;
    pega();
    for (const p of pontos) { p.dx = p.dy = 0; p.s = p.o = 1; }
    escreve(total);
    forte.style.flex = "";
    mostra(false);
  };
  const entra = () => {
    let antes = 0, t = 0;
    const passo = (agora: number) => {
      if (!entrando) return;
      // Se a página engasgar, a animação espera em vez de pular.
      t += antes ? Math.min(0.05, (agora - antes) / 1000) : 0;
      antes = agora;
      if (t >= fim) return termina();
      quadro(t);
      desenha();
      requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };

  /* ---------------- Lente ---------------- */
  const macia = { stiffness: 320, damping: 30 };
  const mx = springValue<number>(0, macia), my = springValue<number>(0, macia), forca = springValue<number>(0, { stiffness: 200, damping: 26 });
  let dentro = false, pedido = 0;
  const lente = () => {
    pedido = 0;
    if (entrando) return;
    const x = mx.get(), y = my.get(), f = forca.get();
    for (const p of pontos) {
      const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy), perto = d < ALCANCE ? (1 - d / ALCANCE) ** 2 * f : 0;
      // O dia apontado cresce no lugar; só os vizinhos abrem espaço.
      const empurra = d > 0.01 ? (perto * 15 * Math.min(1, d / PASSO)) / d : 0;
      const escolhido = p.el.classList.contains("escolhido");
      p.s = escolhido ? 6.6 / p.r : 1 + perto * (p.n ? 0.75 : 2);
      // Ninguém sai da grade: na borda o ponto encosta em vez de ser cortado.
      const raio = p.r * p.s;
      p.dx = Math.min(lado - raio, Math.max(raio, p.x + dx * empurra)) - p.x;
      p.dy = Math.min(base - raio, Math.max(TOPO - 4 + raio, p.y + dy * empurra)) - p.y;
      p.tinta = escolhido ? azul : cores[p.n];
    }
    desenha();
    mostra(f > 0.004);
  };
  const pede = () => { pedido ||= requestAnimationFrame(lente); };
  for (const v of [mx, my, forca]) v.on("change", pede);
  const segue = (e: PointerEvent) => {
    if (entrando) return;
    const caixa = svg.getBoundingClientRect(), x = (e.clientX - caixa.left) / escala, y = (e.clientY - caixa.top) / escala;
    if (!dentro) {
      dentro = true;
      pega();
      if (forca.get() < 0.05) { mx.jump(x); my.jump(y); }
    }
    mx.set(x);
    my.set(y);
    forca.set(1);
    pede();
  };
  const solta = () => { dentro = false; forca.set(0); };
  rol.addEventListener("pointermove", segue);
  rol.addEventListener("pointerdown", segue);
  for (const n of ["pointerleave", "pointercancel"] as const) rol.addEventListener(n, solta);
  rol.addEventListener("click", pede);

  /* ---------------- Início ---------------- */
  prepara();
  let comecou = false;
  const io = new IntersectionObserver((itens) => {
    if (!itens.some((i) => i.isIntersecting)) return;
    io.disconnect();
    comecou = true;
    entra();
  }, { threshold: 0.55 });
  io.observe(card);

  // Mudou a largura ou o tema: refaz a entrada que ainda não começou; se já começou, vai direto ao calendário.
  let largura = rol.clientWidth;
  const refaz = () => { if (!entrando) { mede(); pega(); } else if (comecou) { termina(); mede(); } else prepara(); };
  new ResizeObserver(() => { if (rol.clientWidth !== largura) { largura = rol.clientWidth; refaz(); } }).observe(rol);
  new MutationObserver(refaz).observe(document.documentElement, { attributeFilter: ["data-tema"] });
}
