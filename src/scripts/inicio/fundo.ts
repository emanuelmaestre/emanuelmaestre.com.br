// Fundo da Home: três ondas e um cubo 3x3, a partir do desenho do Emanuel.
// As ondas são deformadas ponto a ponto; o cubo é redesenhado em 3D, na mesma projeção do arquivo.

type V3 = [number, number, number];
type Curva = number[]; // x0 y0, depois grupos de 6 (dois controles e o ponto final)

const AZUL = "#2F5BFF", ROSA = "#FF2E88", AMARELO = "#FFC800";
const BASE = { w: 1672, h: 941 };

const limitar = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const amortecer = (e: number, dt: number) => 1 - (1 - e) ** (dt * 60);
const saida = (t: number) => 1 - (1 - limitar(t)) ** 3;
const vaivem = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Velocidade da tela de carregamento: 1 é o ritmo original, menor é mais lento. */
export const RITMO_LOADER = 0.85;

/* ---------------- Ondas ---------------- */

// "guia" é a linha do meio da fita: a entrada desenha a onda ao longo dela, de uma ponta à outra.
const ONDAS = [
  { cor: ROSA, canto: [0, 1], fase: 2.1, atraso: 350, dura: 1500, traco: 320, guia: [20, 1040, 20, 830, 90, 700, 220, 712, 330, 765, 418, 832, 640, 885, 860, 900, 1010, 1010], d: "M0 617 C83 591 160 607 235 648 C306 687 354 747 422 795 C500 850 572 863 657 840 C737 817 803 826 866 859 C904 880 934 912 952 941 L745 941 C701 918 661 932 614 927 C526 917 472 900 408 864 C329 821 277 782 205 777 C128 754 77 764 46 811 C19 850 34 896 72 941 L0 941Z" },
  { cor: AMARELO, canto: [1, 1], fase: 4.4, atraso: 200, dura: 1300, traco: 200, guia: [1090, 1050, 1159, 941, 1240, 850, 1330, 785, 1405, 757, 1550, 800, 1672, 852, 1800, 900], d: "M1103 941 C1161 906 1204 842 1260 790 C1305 748 1368 710 1428 716 C1511 715 1582 774 1672 793 L1672 911 C1614 890 1581 869 1537 847 C1485 820 1432 795 1382 801 C1300 812 1256 873 1215 941Z" },
  { cor: AZUL, canto: [1, 0], fase: 0, atraso: 0, dura: 1500, traco: 190, guia: [1790, -40, 1640, 62, 1540, 122, 1395, 100, 1250, 47, 1140, 150, 1180, 285, 1294, 372, 1421, 365, 1536, 390, 1672, 503, 1800, 610], d: "M1642 0 L1672 0 L1672 94 C1603 145 1552 161 1501 147 C1425 134 1361 85 1299 85 C1241 85 1201 118 1195 178 C1189 247 1221 314 1277 345 C1336 379 1376 354 1421 330 C1458 311 1497 299 1534 323 C1589 356 1614 402 1672 439 L1672 567 C1607 547 1574 500 1538 458 C1506 421 1466 401 1421 400 C1374 397 1358 410 1311 397 C1245 380 1186 328 1141 267 C1109 224 1088 178 1088 131 C1088 67 1133 9 1207 9 C1273 9 1328 48 1381 73 C1484 122 1536 118 1592 58 C1614 35 1629 16 1642 0Z" },
];

/** Lê o path e corta cada curva em 4, para o empurrão do mouse sair redondo. */
function lerCurva(d: string): Curva {
  const out: number[] = [];
  let x = 0, y = 0;
  for (const [, cmd, args] of d.matchAll(/([MLC])([^MLCZ]*)/g)) {
    const n = args.trim().split(/[\s,]+/).map(Number);
    if (cmd === "M") {
      [x, y] = n;
      out.push(x, y);
      continue;
    }
    let p = cmd === "C" ? [x, y, ...n] : [x, y, x + (n[0] - x) / 3, y + (n[1] - y) / 3, x + ((n[0] - x) * 2) / 3, y + ((n[1] - y) * 2) / 3, n[0], n[1]];
    [x, y] = p.slice(6);
    for (let k = 4; k > 0; k--) {
      const t = 1 / k;
      const m = (a: number, b: number) => a + (b - a) * t;
      const [ax, ay, bx, by, cx, cy, dx, dy] = p;
      const e = [m(ax, bx), m(ay, by)], f = [m(bx, cx), m(by, cy)], g = [m(cx, dx), m(cy, dy)];
      const h = [m(e[0], f[0]), m(e[1], f[1])], i = [m(f[0], g[0]), m(f[1], g[1])];
      const j = [m(h[0], i[0]), m(h[1], i[1])];
      out.push(...e, ...h, ...j);
      p = [...j, ...i, ...g, dx, dy];
    }
  }
  return out;
}

/** Curva suave pelos pontos da guia, em trechos retos curtos, com o comprimento total. */
function lerGuia(g: number[]) {
  const n = g.length / 2, pts: number[] = [];
  const pt = (i: number, e: number) => g[limitar(i, 0, n - 1) * 2 + e];
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < 16; k++) {
    const t = k / 16;
    for (const e of [0, 1]) {
      const a = pt(i - 1, e), b = pt(i, e), c = pt(i + 1, e), d = pt(i + 2, e);
      pts.push(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3));
    }
  }
  let total = 0;
  for (let i = 2; i < pts.length; i += 2) total += Math.hypot(pts[i] - pts[i - 2], pts[i + 1] - pts[i - 1]);
  return { pts, total };
}

/* ---------------- Cubo ---------------- */

// Eixos do arquivo na tela: x desce para a direita, y desce para a esquerda, z desce.
const EX = [50, 28.5], EY = [-50, 28.5], EZ = 52;
const OLHO: V3 = [0.559, 0.559, -0.613];
const ALTURA_CUBO = 327;

// Adesivos por face, na ordem [a * 3 + b]: topo (x, y), esquerda (x, z), direita (y, z).
interface Estado { topo: string[]; esq: string[]; dir: string[] }
const A = AZUL, R = ROSA, M = AMARELO;
const EMBARALHADO: Estado = {
  topo: [A, A, A, A, M, A, A, A, R],
  esq: [A, A, M, R, A, A, A, A, A],
  dir: [R, A, R, A, M, A, A, R, A],
};
const RESOLVIDO: Estado = { topo: Array(9).fill(M), esq: Array(9).fill(A), dir: Array(9).fill(R) };

const girar = (p: V3, eixo: 0 | 1 | 2, ang: number): V3 => {
  const c = Math.cos(ang), s = Math.sin(ang), [x, y, z] = p;
  if (eixo === 0) return [x, y * c - z * s, y * s + z * c];
  if (eixo === 1) return [x * c + z * s, y, -x * s + z * c];
  return [x * c - y * s, x * s + y * c, z];
};
const escalar = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

const FACES: { n: V3; u: V3; v: V3; nome: "topo" | "fundo" | "esq" | "tras" | "dir" | "lado" }[] = [
  { n: [0, 0, -1], u: [1, 0, 0], v: [0, 1, 0], nome: "topo" },
  { n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0], nome: "fundo" },
  { n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, 1], nome: "esq" },
  { n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1], nome: "tras" },
  { n: [1, 0, 0], u: [0, 1, 0], v: [0, 0, 1], nome: "dir" },
  { n: [-1, 0, 0], u: [0, 1, 0], v: [0, 0, 1], nome: "lado" },
];

/** Com soOndas (tela de carregamento), desenha as ondas sem o cubo. */
export function criarFundo(tela: HTMLCanvasElement, reduzido: boolean, soOndas = false) {
  const ctx = tela.getContext("2d")!;
  const html = document.documentElement;
  const curvas = ONDAS.map((o) => lerCurva(o.d));
  const guias = ONDAS.map((o) => lerGuia(o.guia));
  const rascunho = document.createElement("canvas");
  const rx = rascunho.getContext("2d")!;
  let dpr = 1;
  const desvios = curvas.map((c) => new Float32Array(c.length));

  let escuro = false;
  const lerTema = () => (escuro = (html.dataset.tema || (matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro")) === "escuro");
  lerTema();
  document.addEventListener("tema", lerTema);
  let W = innerWidth, H = innerHeight, S = 1;
  const cubo = { x: 0, y: 0, base: 0, s: 0.5 };
  const mouse = { x: -999, y: -999, forca: 0, ativo: false, nx: 0, ny: 0, apertado: false };
  let sobre = false;
  let tempo = 0, ultimo = performance.now(), revelado = reduzido ? -1e9 : Infinity;
  let rolagem = 0, impulso = 0, rolagemAnterior = scrollY;

  // Cores das seis faces; as três escondidas recebem as cores que vão aparecer no próximo giro.
  const cor = {
    topo: [...EMBARALHADO.topo], esq: [...EMBARALHADO.esq], dir: [...EMBARALHADO.dir],
    fundo: Array(9).fill(A) as string[], tras: Array(9).fill(A) as string[], lado: Array(9).fill(A) as string[],
  };
  let giros: { eixo: 0 | 2; camada: number; de: number; ate: number }[] = [];
  let alvo = EMBARALHADO, pendente: Estado | null = null, inicioGiro = 0, fase2 = false;

  const abre = new Float32Array(27);
  let abertura = reduzido ? 0 : 2.2;
  let incX = 0, incY = 0;

  function irPara(e: Estado) {
    if (giros.length) {
      pendente = e;
      return;
    }
    if (e === alvo) return;
    alvo = e;
    if (reduzido) {
      Object.assign(cor, { topo: [...e.topo], esq: [...e.esq], dir: [...e.dir] });
      return;
    }
    // Primeiro as colunas (trocam o topo), depois os andares (trocam as laterais).
    for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) cor.fundo[x * 3 + 2 - y] = e.topo[(2 - x) * 3 + 2 - y];
    giros = [0, 1, 2].flatMap((c) => [
      { eixo: 0 as const, camada: c, de: c * 130, ate: c * 130 + 620 },
      { eixo: 2 as const, camada: c, de: 900 + c * 130, ate: 1520 + c * 130 },
    ]);
    inicioGiro = performance.now();
    fase2 = false;
  }

  function concluir(eixo: 0 | 2, k: number) {
    const troca = (a: string[], i: number, b: string[], j: number) => ([a[i], b[j]] = [b[j], a[i]]);
    if (eixo === 0) {
      for (let i = 0; i < 3; i++) {
        troca(cor.topo, k * 3 + i, cor.fundo, k * 3 + 2 - i);
        troca(cor.esq, k * 3 + i, cor.tras, k * 3 + 2 - i);
      }
      if (k === 2) cor.dir.reverse();
      if (k === 0) cor.lado.reverse();
    } else {
      for (let i = 0; i < 3; i++) {
        troca(cor.esq, i * 3 + k, cor.tras, (2 - i) * 3 + k);
        troca(cor.dir, i * 3 + k, cor.lado, (2 - i) * 3 + k);
      }
      if (k === 0) cor.topo.reverse();
      if (k === 2) cor.fundo.reverse();
    }
  }

  function atualizarGiros(agora: number) {
    if (!giros.length) return;
    const t = agora - inicioGiro;
    for (const g of giros.filter((g) => t >= g.ate).sort((a, b) => a.ate - b.ate)) {
      concluir(g.eixo, g.camada);
      giros.splice(giros.indexOf(g), 1);
      if (!fase2 && !giros.some((g) => g.eixo === 0)) {
        fase2 = true;
        for (let i = 0; i < 3; i++) for (let z = 0; z < 3; z++) {
          cor.tras[(2 - i) * 3 + z] = alvo.esq[i * 3 + z];
          cor.lado[(2 - i) * 3 + z] = alvo.dir[i * 3 + z];
        }
      }
    }
    if (!giros.length && pendente) {
      const p = pendente;
      pendente = null;
      irPara(p);
    }
  }

  function quadrilatero(c: V3, u: V3, v: V3, m: number, proj: (p: V3) => number[], raio: number) {
    const q = [[-m, -m], [m, -m], [m, m], [-m, m]].map(([a, b]) => proj([c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b, c[2] + u[2] * a + v[2] * b]));
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const p = q[i], a = q[(i + 3) % 4], d = q[(i + 1) % 4];
      const ex = p[0] + (a[0] - p[0]) * raio, ey = p[1] + (a[1] - p[1]) * raio;
      if (i) ctx.lineTo(ex, ey);
      else ctx.moveTo(ex, ey);
      ctx.quadraticCurveTo(p[0], p[1], p[0] + (d[0] - p[0]) * raio, p[1] + (d[1] - p[1]) * raio);
    }
    ctx.closePath();
    ctx.fill();
  }

  function desenharCubo(agora: number, dt: number) {
    const entrada = reduzido ? 1 : saida((agora - revelado - 250) / 1500);
    if (entrada <= 0) return;
    atualizarGiros(agora);

    const raioToque = 175 * cubo.s * (sobre ? 1.3 : 1);
    sobre = !reduzido && mouse.ativo && Math.hypot(mouse.x - cubo.x, mouse.y - cubo.y) < raioToque;
    const querer = sobre ? (mouse.apertado ? -0.05 : 0.16) : 0;
    abertura += (querer + (1 - entrada) * 2.2 - abertura) * (reduzido ? 1 : amortecer(0.14, dt));

    incX += ((sobre ? (mouse.y - cubo.y) / raioToque : mouse.ny * 0.35) * 0.28 - incX) * amortecer(0.08, dt);
    incY += ((sobre ? (mouse.x - cubo.x) / raioToque : mouse.nx * 0.35) * 0.45 - incY) * amortecer(0.08, dt);
    const volta = reduzido ? 0 : rolagem * Math.PI * 2;
    const flutua = reduzido ? 0 : Math.sin(tempo * 0.9) * 5 * cubo.s;

    const mundo = (p: V3): V3 => reduzido ? p : girar(girar(p, 2, volta - incY), 0, incX * 0.8);
    const proj = (p: V3) => {
      const [x, y, z] = mundo(p);
      return [cubo.x + (x * EX[0] + y * EY[0]) * cubo.s, cubo.y + flutua + (x * EX[1] + y * EY[1] + z * EZ) * cubo.s];
    };

    const t = agora - inicioGiro;
    const ativo = giros.find((g) => t >= g.de);
    const angulo = (eixo: 0 | 2, k: number) => {
      const g = giros.find((g) => g.eixo === eixo && g.camada === k);
      return g ? vaivem(limitar((t - g.de) / (g.ate - g.de))) * Math.PI : 0;
    };
    const eixo = ativo?.eixo ?? 0;
    const sentido = Math.sign(escalar(mundo(eixo === 0 ? [1, 0, 0] : [0, 0, 1]), OLHO));

    const pecas: { p: V3; c: V3; ang: number; ordem: number; id: number }[] = [];
    for (let i = 0; i < 27; i++) {
      const p: V3 = [Math.floor(i / 9), Math.floor(i / 3) % 3, i % 3];
      if (i === 13) continue;
      const ang = ativo ? angulo(eixo, p[eixo]) : 0;
      const base = girar([p[0] - 1, p[1] - 1, p[2] - 1], eixo, ang);
      const [sx, sy] = proj(base);
      // Os blocos perto do mouse se afastam mais que os outros.
      const perto = sobre && !mouse.apertado ? limitar(1 - Math.hypot(mouse.x - sx, mouse.y - sy) / (120 * cubo.s)) * 0.5 : 0;
      abre[i] += (perto - abre[i]) * amortecer(0.12, dt);
      const k = 1 + abertura + abre[i];
      const c: V3 = [base[0] * k, base[1] * k, base[2] * k];
      const prof = escalar(mundo(c), OLHO);
      pecas.push({ p, c, ang, id: i, ordem: prof + (ativo ? sentido * p[eixo] * 100 : 0) });
    }
    pecas.sort((a, b) => a.ordem - b.ordem);

    const miolo = escuro ? "#3A3D47" : "#1B1B1B";
    for (const { p, c, ang, id } of pecas) {
      const corpo = limitar(Math.max(abertura, 0) * 6 + abre[id] * 6 + (ativo ? 1 : 0)) * entrada;
      for (const f of FACES) {
        const n = girar(f.n, eixo, ang);
        if (escalar(mundo(n), OLHO) <= 0.001) continue;
        const u = girar(f.u, eixo, ang), v = girar(f.v, eixo, ang);
        const centro: V3 = [c[0] + n[0] / 2, c[1] + n[1] / 2, c[2] + n[2] / 2];
        if (corpo > 0.01) {
          ctx.globalAlpha = corpo;
          ctx.fillStyle = miolo;
          quadrilatero(centro, u, v, 0.5, proj, 0);
        }
        const externa = f.n.every((k, i) => k === 0 || p[i] === k + 1);
        if (!externa) continue;
        const [a, b] = f.n[2] ? [p[0], p[1]] : f.n[1] ? [p[0], p[2]] : [p[1], p[2]];
        ctx.globalAlpha = entrada;
        ctx.fillStyle = cor[f.nome][a * 3 + b];
        quadrilatero(centro, u, v, 0.44, proj, 0.06);
      }
    }
    ctx.globalAlpha = 1;
  }

  function desenharOndas(agora: number, dt: number) {
    const amp = reduzido ? 0 : 13 + impulso * 22;
    const mola = amortecer(0.09, dt);
    const T = tempo;
    ONDAS.forEach((o, k) => {
      const p = limitar(((agora - revelado) * (soOndas ? RITMO_LOADER : 1) - o.atraso) / o.dura);
      const entrada = reduzido ? 1 : p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
      if (entrada <= 0) return;
      const [cx, cy] = o.canto;
      const fora = rolagem * (W > 700 ? 200 : 480);
      const ox = cx * (W - BASE.w * S) + (cx ? 1 : -1) * fora * S;
      const oy = cy * (H - BASE.h * S) + (cy ? 1 : -1) * fora * S;
      const c = curvas[k], desvio = desvios[k];
      const px: number[] = [];
      for (let i = 0; i < c.length; i += 2) {
        let x = c[i], y = c[i + 1];
        const X = x + o.fase * 100, Y = y;
        // Quem encosta na borda da tela passa dela, para nunca abrir uma fresta.
        if (x <= 0) x -= 70;
        if (x >= BASE.w) x += 70;
        if (y <= 0) y -= 70;
        if (y >= BASE.h) y += 70;
        x += Math.sin(Y * 0.0085 + T * 0.7 + o.fase) * amp;
        y += (Math.sin(X * 0.0075 - T * 0.95) + 0.5 * Math.sin(X * 0.014 + T * 1.35)) * amp;
        x = ox + x * S;
        y = oy + y * S;
        const ex = x - mouse.x, ey = y - mouse.y, d = Math.hypot(ex, ey) || 1;
        const f = d < 230 ? (1 - (d / 230) ** 2) ** 2 * 46 * mouse.forca : 0;
        desvio[i] += ((ex / d) * f - desvio[i]) * mola;
        desvio[i + 1] += ((ey / d) * f - desvio[i + 1]) * mola;
        px.push(x + desvio[i], y + desvio[i + 1]);
      }
      const fita = new Path2D();
      fita.moveTo(px[0], px[1]);
      for (let i = 2; i < px.length; i += 6) fita.bezierCurveTo(px[i], px[i + 1], px[i + 2], px[i + 3], px[i + 4], px[i + 5]);
      fita.closePath();
      if (entrada >= 1) {
        ctx.fillStyle = o.cor;
        ctx.fill(fita);
        return;
      }
      // Ainda se formando: risca a guia até onde o traço chegou e pinta só a parte da fita coberta por ele.
      const { pts, total } = guias[k];
      rx.globalCompositeOperation = "source-over";
      rx.setTransform(1, 0, 0, 1, 0, 0);
      rx.clearRect(0, 0, rascunho.width, rascunho.height);
      rx.setTransform(dpr * S, 0, 0, dpr * S, dpr * ox, dpr * oy);
      rx.beginPath();
      for (let i = 0; i < pts.length; i += 2) rx.lineTo(pts[i], pts[i + 1]);
      rx.lineWidth = o.traco;
      rx.lineCap = rx.lineJoin = "round";
      rx.setLineDash([total * entrada, total * 2]);
      rx.stroke();
      rx.globalCompositeOperation = "source-in";
      rx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rx.fillStyle = o.cor;
      rx.fill(fita);
      ctx.drawImage(rascunho, 0, 0, W, H);
    });
  }

  addEventListener("pointermove", (e) => Object.assign(mouse, { x: e.clientX, y: e.clientY, ativo: true }), { passive: true });
  addEventListener("pointerdown", (e) => {
    Object.assign(mouse, { x: e.clientX, y: e.clientY, ativo: true });
    const livre = !soOndas && !(e.target as Element).closest("a, button, .menu");
    if (!livre || Math.hypot(mouse.x - cubo.x, mouse.y - cubo.y) > 190 * cubo.s) return;
    mouse.apertado = true;
    irPara(alvo === RESOLVIDO ? EMBARALHADO : RESOLVIDO);
  }, { passive: true });
  const soltar = (e: PointerEvent) => {
    mouse.apertado = false;
    if (e.pointerType !== "mouse") mouse.ativo = false;
  };
  addEventListener("pointerup", soltar, { passive: true });
  addEventListener("pointercancel", soltar, { passive: true });
  html.addEventListener("pointerleave", () => (mouse.ativo = false));

  return {
    ajustar() {
      W = innerWidth;
      H = innerHeight;
      dpr = Math.min(devicePixelRatio || 1, 2);
      tela.width = rascunho.width = Math.round(W * dpr);
      tela.height = rascunho.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Em tela deitada segue a composição original; em pé, as ondas crescem até ocupar os cantos.
      S = Math.max(Math.min(W / BASE.w, H / BASE.h), Math.min(W / 880, H / 1700));
      if (soOndas) return;
      const topo = (document.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 60) + 18;
      const texto = document.querySelector(W > 700 ? ".rotator" : ".hero__role")?.getBoundingClientRect();
      const limite = (texto ? texto.top + scrollY : H * 0.4) - 18;
      cubo.s = limitar(Math.min(S, (limite - topo) / ALTURA_CUBO), 0.28, 1.2);
      const borda = document.querySelector(".mark")?.getBoundingClientRect().left ?? 30;
      cubo.x = borda + 9 + 150 * cubo.s;
      cubo.base = topo + (ALTURA_CUBO / 2) * cubo.s;
    },
    quadro(agora: number) {
      const dt = Math.min(0.05, (agora - ultimo) / 1000);
      ultimo = agora;
      tempo += dt;
      rolagem = limitar(scrollY / H);
      // No celular o texto do Sobre ocupa a largura toda, então o cubo sobe junto com a página.
      cubo.y = cubo.base - (W > 700 ? 0 : scrollY);
      impulso += (limitar(Math.abs(scrollY - rolagemAnterior) / 40) - impulso) * amortecer(0.06, dt);
      rolagemAnterior = scrollY;
      mouse.forca += ((mouse.ativo && !reduzido ? 1 : 0) - mouse.forca) * amortecer(0.08, dt);
      mouse.nx += ((mouse.ativo ? (mouse.x / W - 0.5) * 2 : 0) - mouse.nx) * amortecer(0.05, dt);
      mouse.ny += ((mouse.ativo ? (mouse.y / H - 0.5) * 2 : 0) - mouse.ny) * amortecer(0.05, dt);
      ctx.clearRect(0, 0, W, H);
      desenharOndas(agora, dt);
      if (!soOndas) desenharCubo(agora, dt);
      return { sobreCubo: sobre };
    },
    /** Abre o cubo num tranco e diz de onde um bloco pode saltar. */
    soltarBloco() {
      abertura += 0.45;
      return { x: cubo.x, y: cubo.y, lado: 100 * cubo.s };
    },
    revelar: () => (revelado = performance.now() + 100),
    resolver: (sim: boolean) => irPara(sim ? RESOLVIDO : EMBARALHADO),
  };
}
