// Fundo da Home: três ondas feitas de pontinhos, cada um com o próprio movimento, a partir do desenho do Emanuel.

type Curva = number[]; // x0 y0, depois grupos de 6 (dois controles e o ponto final)

const AZUL = "#2F5BFF", ROSA = "#FF2E88", AMARELO = "#FFC800";
const BASE = { w: 1672, h: 941 };

const limitar = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const amortecer = (e: number, dt: number) => 1 - (1 - e) ** (dt * 60);
const saida = (t: number) => 1 - (1 - limitar(t)) ** 3;

/** Velocidade da tela de carregamento: 1 é o ritmo original, menor é mais lento. */
export const RITMO_LOADER = 0.85;

/* ---------------- Ondas ---------------- */

// "guia" é a linha do meio da fita: a entrada desenha a onda ao longo dela, de uma ponta à outra.
const ONDAS = [
  { cor: ROSA, canto: [0, 1], fase: 2.1, atraso: 350, dura: 1500, guia: [20, 1040, 20, 830, 90, 700, 220, 712, 330, 765, 418, 832, 640, 885, 860, 900, 1010, 1010], d: "M0 617 C83 591 160 607 235 648 C306 687 354 747 422 795 C500 850 572 863 657 840 C737 817 803 826 866 859 C904 880 934 912 952 941 L745 941 C701 918 661 932 614 927 C526 917 472 900 408 864 C329 821 277 782 205 777 C128 754 77 764 46 811 C19 850 34 896 72 941 L0 941Z" },
  { cor: AMARELO, canto: [1, 1], fase: 4.4, atraso: 200, dura: 1300, guia: [1090, 1050, 1159, 941, 1240, 850, 1330, 785, 1405, 757, 1550, 800, 1672, 852, 1800, 900], d: "M1103 941 C1161 906 1204 842 1260 790 C1305 748 1368 710 1428 716 C1511 715 1582 774 1672 793 L1672 911 C1614 890 1581 869 1537 847 C1485 820 1432 795 1382 801 C1300 812 1256 873 1215 941Z" },
  { cor: AZUL, canto: [1, 0], fase: 0, atraso: 0, dura: 1500, guia: [1790, -40, 1640, 62, 1540, 122, 1395, 100, 1250, 47, 1140, 150, 1180, 285, 1294, 372, 1421, 365, 1536, 390, 1672, 503, 1800, 610], d: "M1642 0 L1672 0 L1672 94 C1603 145 1552 161 1501 147 C1425 134 1361 85 1299 85 C1241 85 1201 118 1195 178 C1189 247 1221 314 1277 345 C1336 379 1376 354 1421 330 C1458 311 1497 299 1534 323 C1589 356 1614 402 1672 439 L1672 567 C1607 547 1574 500 1538 458 C1506 421 1466 401 1421 400 C1374 397 1358 410 1311 397 C1245 380 1186 328 1141 267 C1109 224 1088 178 1088 131 C1088 67 1133 9 1207 9 C1273 9 1328 48 1381 73 C1484 122 1536 118 1592 58 C1614 35 1629 16 1642 0Z" },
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

/** Curva suave pelos pontos da guia, em trechos retos curtos, com a distância percorrida (0 a 1) em cada ponto. */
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
  const ate = [0];
  for (let i = 2; i < pts.length; i += 2) ate.push(ate[ate.length - 1] + Math.hypot(pts[i] - pts[i - 2], pts[i + 1] - pts[i - 1]));
  const total = ate[ate.length - 1];
  return { pts, ate: ate.map((v) => v / total) };
}

/* ---------------- Caminho pela página ---------------- */

const PASSO = 6;

/**
 * Caminho dos laços: atravessa o respiro acima de cada título, desce pela margem e volta pelo outro lado,
 * sem passar atrás dos cards. Devolve um ponto (x, y) a cada PASSO px e a distância do meio de cada travessia.
 */
function tracarCaminho(respiros: number[], fim: number, W: number, margem: number, curva: number, daDireita: boolean) {
  const FORA = 1600, cantos: [number, number][] = [], meios: number[] = [], pts: number[] = [];
  let direita = daDireita;
  [...respiros, fim].forEach((y, j, todos) => {
    cantos.push([direita ? W + (j ? -margem : FORA) : j ? margem : -FORA, y]);
    direita = !direita;
    cantos.push([direita ? W + (j < todos.length - 1 ? -margem : FORA) : j < todos.length - 1 ? margem : -FORA, y]);
  });
  let [px, py] = cantos[0], resto = 0, andado = 0;
  const ir = (x: number, y: number) => {
    const d = Math.hypot(x - px, y - py);
    let t = PASSO - resto;
    for (; t <= d; t += PASSO) pts.push(px + ((x - px) * t) / d, py + ((y - py) * t) / d);
    resto = d - (t - PASSO);
    andado += d;
    [px, py] = [x, y];
  };
  for (let i = 1; i < cantos.length; i++) {
    const [x, y] = cantos[i], [ax, ay] = cantos[i - 1], prox = cantos[i + 1];
    const antes = andado, d = Math.hypot(x - ax, y - ay) || 1;
    if (!prox) ir(x, y);
    else {
      const r = Math.min(curva, d / 2), dn = Math.hypot(prox[0] - x, prox[1] - y) || 1, rn = Math.min(curva, dn / 2);
      const ex = x - ((x - ax) / d) * r, ey = y - ((y - ay) / d) * r, sx = x + ((prox[0] - x) / dn) * rn, sy = y + ((prox[1] - y) / dn) * rn;
      ir(ex, ey);
      for (let k = 1; k <= 8; k++) {
        const t = k / 8, u = 1 - t;
        ir(u * u * ex + 2 * u * t * x + t * t * sx, u * u * ey + 2 * u * t * y + t * t * sy);
      }
    }
    // Travessias são os trechos de índice ímpar; o meio delas é o centro da tela.
    if (i % 2) meios.push(antes + Math.abs(W / 2 - ax));
  }
  return { pts: new Float32Array(pts), meios };
}

// Cada pontinho ocupa CAMPOS números seguidos no vetor da onda:
// x, y, posição ao longo da onda (0 a 1), tamanho, sorteio, desvio x, desvio y, velocidade x, velocidade y.
const CAMPOS = 9;
// No laço são 6: distância da cauda, distância da linha do meio, tamanho, x e y na frase do rodapé, sorteio.
const PONTO = 6;

/** Preenche o formato da onda com uma malha de pontinhos alternados, menores perto da borda. */
function semear(c: Curva, guia: ReturnType<typeof lerGuia>, passo: number, teste: CanvasRenderingContext2D) {
  // Quem encosta na borda da tela passa dela, para nunca abrir uma fresta.
  const q = c.map((v, i) => (v <= 0 ? v - 70 : v >= (i % 2 ? BASE.h : BASE.w) ? v + 70 : v));
  const forma = new Path2D();
  forma.moveTo(q[0], q[1]);
  for (let i = 2; i < q.length; i += 6) forma.bezierCurveTo(q[i], q[i + 1], q[i + 2], q[i + 3], q[i + 4], q[i + 5]);
  forma.closePath();
  const xs = q.filter((_, i) => i % 2 === 0), ys = q.filter((_, i) => i % 2 === 1);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y1 = Math.max(...ys);
  const contorno: number[] = [];
  for (let i = 2; i < q.length; i += 6) for (let k = 0; k < 6; k++) {
    const a = k / 6, b = 1 - a;
    for (const e of [0, 1]) contorno.push(b ** 3 * q[i - 2 + e] + 3 * b * b * a * q[i + e] + 3 * b * a * a * q[i + 2 + e] + a ** 3 * q[i + 4 + e]);
  }
  const out: number[] = [];
  let linha = 0;
  for (let y = Math.min(...ys); y <= y1; y += passo * 0.866, linha++) {
    for (let x = x0 + (linha % 2) * passo * 0.5; x <= x1; x += passo) {
      if (!teste.isPointInPath(forma, x, y)) continue;
      let borda = Infinity, perto = Infinity, ao = 0;
      for (let i = 0; i < contorno.length; i += 2) borda = Math.min(borda, (contorno[i] - x) ** 2 + (contorno[i + 1] - y) ** 2);
      for (let i = 0; i < guia.pts.length; i += 2) {
        const d = (guia.pts[i] - x) ** 2 + (guia.pts[i + 1] - y) ** 2;
        if (d < perto) [perto, ao] = [d, guia.ate[i / 2]];
      }
      out.push(x, y, ao, 0.42 + 0.58 * Math.sin(limitar(Math.sqrt(borda) / (passo * 3.5)) * Math.PI / 2), Math.random(), 0, 0, 0, 0);
    }
  }
  return new Float32Array(out);
}

const VERTICE = `attribute vec3 ponto; uniform vec2 tela; varying float lado;
void main() { gl_Position = vec4(ponto.x / tela.x * 2. - 1., 1. - ponto.y / tela.y * 2., 0, 1); lado = ponto.z; gl_PointSize = ceil(lado) + 2.; }`;
const FRAGMENTO = `precision highp float; uniform vec3 cor; varying float lado;
void main() { float d = length(gl_PointCoord - .5) * (ceil(lado) + 2.); float a = clamp(lado * .5 - d + .5, 0., 1.); gl_FragColor = vec4(cor * a, a); }`;

const rgb = (cor: string) => {
  const n = parseInt(cor.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

/** Desenha os pontos de cada onda de uma vez só, na placa de vídeo. Sem WebGL, devolve null. */
function criarPintor() {
  const tela = document.createElement("canvas");
  const gl = tela.getContext("webgl", { antialias: false, depth: false });
  if (!gl) return null;
  const montar = (vertice: string, fragmento: string) => {
    const prog = gl.createProgram()!;
    for (const [tipo, fonte] of [[gl.VERTEX_SHADER, vertice], [gl.FRAGMENT_SHADER, fragmento]] as const) {
      const sh = gl.createShader(tipo)!;
      gl.shaderSource(sh, fonte);
      gl.compileShader(sh);
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    return gl.getProgramParameter(prog, gl.LINK_STATUS) ? prog : null;
  };
  const ondas = montar(VERTICE, FRAGMENTO);
  if (!ondas) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const uCor = gl.getUniformLocation(ondas, "cor");
  const ponto = gl.getAttribLocation(ondas, "ponto");
  gl.useProgram(ondas);
  gl.enableVertexAttribArray(ponto);
  gl.vertexAttribPointer(ponto, 3, gl.FLOAT, false, 0, 0);
  return {
    tela,
    perdido: () => gl.isContextLost(),
    ajustar(w: number, h: number) {
      tela.width = w;
      tela.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(gl.getUniformLocation(ondas, "tela"), w, h);
    },
    limpar: () => gl.clear(gl.COLOR_BUFFER_BIT),
    pintarOnda(dados: Float32Array, cor: string) {
      gl.uniform3fv(uCor, rgb(cor));
      gl.bufferData(gl.ARRAY_BUFFER, dados, gl.STREAM_DRAW);
      gl.drawArrays(gl.POINTS, 0, dados.length / 3);
    },
  };
}

/** Com loader (tela de carregamento), as ondas entram no ritmo dela e o toque não faz onda. */
export function criarFundo(tela: HTMLCanvasElement, reduzido: boolean, loader = false) {
  const ctx = tela.getContext("2d")!;
  const html = document.documentElement;
  const curvas = ONDAS.map((o) => lerCurva(o.d));
  const guias = ONDAS.map((o) => lerGuia(o.guia));
  const teste = document.createElement("canvas").getContext("2d")!;
  let dpr = 1, espaco = 9, semeado = "";
  let pontos: Float32Array[] = [];
  let bolinhas: Record<string, HTMLCanvasElement> = {};
  let lote = new Float32Array(0);
  const pintor = criarPintor();
  let placa: typeof pintor = null;
  const toques: { x: number; y: number; em: number }[] = [];

  let W = innerWidth, H = innerHeight, S = 1;
  const mouse = { x: -999, y: -999, forca: 0, ativo: false };
  let tempo = 0, ultimo = performance.now(), revelado = reduzido ? -1e9 : Infinity;
  // Os laços na página: caminho de ida, caminho espelhado, paradas da rolagem e a cabeça de cada laço (px andados).
  let rotas: ReturnType<typeof tracarCaminho>[] = [], paradas: number[] = [], respiro = 100;
  let lacos: { comp: number; dados: Float32Array; temFrase: boolean }[] = [], ladoLetra = 4, letrasY = 0, alturaFrase = 130, forma = 0;
  const cabeca = [0, 0, 0];
  let rolagem = 0, fimPagina = 0, impulso = 0, rolagemAnterior = scrollY;

  /** Uma bolinha pronta por cor, para quando não há WebGL. */
  function carimbo(cor: string) {
    const b = document.createElement("canvas");
    b.width = b.height = Math.ceil(espaco * dpr * 1.3);
    const c = b.getContext("2d")!, r = b.width / 2;
    c.fillStyle = cor;
    c.arc(r, r, r - 0.5, 0, Math.PI * 2);
    c.fill();
    return b;
  }

  function desenharOndas(agora: number, dt: number) {
    const amp = reduzido ? 0 : 13 + impulso * 22;
    const T = tempo;
    while (toques.length && agora - toques[0].em > 1600) toques.shift();
    ONDAS.forEach((o, k) => {
      const p = limitar(((agora - revelado) * (loader ? RITMO_LOADER : 1) - o.atraso) / o.dura);
      const entrada = reduzido ? 1 : p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
      if (entrada <= 0) return;
      const [cx, cy] = o.canto;
      // Fora da abertura, cada onda vira um laço que desce a página.
      const fora = rolagem * (W > 700 ? 200 : 480);
      if (fora > 640) return desenharLaco(k, dt);
      cabeca[k] = 0;
      const ox = cx * (W - BASE.w * S) + (cx ? 1 : -1) * fora * S;
      const oy = cy * (H - BASE.h * S) + (cy ? 1 : -1) * fora * S;
      const v = pontos[k], bolinha = bolinhas[o.cor];
      let n = 0;
      for (let i = 0; i < v.length; i += CAMPOS) {
        const bx = v[i], by = v[i + 1], ao = v[i + 2], sorte = v[i + 4];
        // Na entrada, a onda se forma de uma ponta à outra: cada ponto chega de longe e encaixa no lugar.
        const e = entrada >= 1 ? 1 : saida((entrada * 1.3 - ao) / 0.3);
        if (e <= 0) continue;
        const x = ox + (bx + Math.sin(by * 0.0085 + T * 0.7 + o.fase) * amp) * S;
        const X = bx + o.fase * 100;
        const y = oy + (by + (Math.sin(X * 0.0075 - T * 0.95) + 0.5 * Math.sin(X * 0.014 + T * 1.35)) * amp) * S;

        let alvoX = 0, alvoY = 0, cresce = 0;
        const ex = x - mouse.x, ey = y - mouse.y, d = Math.hypot(ex, ey) || 1;
        if (d < 230) {
          const perto = (1 - (d / 230) ** 2) ** 2 * mouse.forca;
          const f = perto * (46 + sorte * 34);
          alvoX = (ex / d) * f;
          alvoY = (ey / d) * f;
          cresce = -perto * 0.35;
        }
        for (const q of toques) {
          const idade = (agora - q.em) / 1000;
          const tx = x - q.x, ty = y - q.y, dist = Math.hypot(tx, ty) || 1;
          const anel = Math.exp(-(((dist - idade * 850) / 75) ** 2)) * (1 - idade / 1.6);
          alvoX += (tx / dist) * anel * 60;
          alvoY += (ty / dist) * anel * 60;
          cresce += anel * 0.5;
        }
        // Mola com um pouco de sobra: o ponto passa do lugar e volta.
        v[i + 7] += ((alvoX - v[i + 5]) * 130 - v[i + 7] * 13) * dt;
        v[i + 8] += ((alvoY - v[i + 6]) * 130 - v[i + 8] * 13) * dt;
        v[i + 5] += v[i + 7] * dt;
        v[i + 6] += v[i + 8] * dt;

        const giro = sorte * Math.PI * 2, longe = (1 - e) * 130;
        const px = x + v[i + 5] + Math.cos(giro) * longe, py = y + v[i + 6] + Math.sin(giro) * longe;
        if (px < -9 || py < -9 || px > W + 9 || py > H + 9) continue;
        // Um pulso corre pela onda e faz os pontos incharem quando passa.
        const pulso = reduzido ? 0 : Math.sin(ao * 15 - T * 1.7 + o.fase) * 0.14;
        const lado = espaco * 0.86 * v[i + 3] * e * (1 + pulso + cresce);
        if (placa) {
          lote[n++] = px * dpr;
          lote[n++] = py * dpr;
          lote[n++] = lado * dpr;
        } else ctx.drawImage(bolinha, px - lado / 2, py - lado / 2, lado, lado);
      }
      if (n) placa!.pintarOnda(lote.subarray(0, n), o.cor);
    });
  }

  /** Distância que a cabeça do laço deve ter andado nesta altura da rolagem. */
  function alvo(k: number) {
    const rota = rotas[k === 2 ? 1 : 0], comp = lacos[k].comp;
    // Centro do laço em cada travessia, em larguras de tela a partir do meio: a rosa no centro, a amarela atrás, a azul vindo do outro lado.
    const centro = (j: number) => rota.meios[j] + [0.12, -0.42, -0.34][k] * W + comp / 2;
    let j = 0;
    while (j < paradas.length && scrollY > paradas[j]) j++;
    const fim = centro(paradas.length - 1);
    if (j >= paradas.length) return fim;
    const s0 = j ? paradas[j - 1] : paradas[0] - H * 0.5, t = limitar((scrollY - s0) / (paradas[j] - s0 || 1));
    // Demora um pouco em cada travessia e anda mais rápido entre uma e outra.
    const e = t * t * (3 - 2 * t), de = j ? centro(j - 1) : centro(0) - W - comp;
    return de + (centro(j) - de) * e;
  }

  /** Monta os três laços em pontinhos e o lugar de cada ponto na frase do rodapé. */
  function montarLacos() {
    const passo = limitar(respiro * 0.056, 4.4, 6.6), meia = respiro * 0.24;
    const frase = letras();
    lacos = ONDAS.map((o, k) => {
      const comp = Math.min(W * 0.95, respiro * [5.6, 4, 5.2][k]), corpo: number[] = [];
      for (let c = 0, s = 0; s <= comp; s += passo * 0.866, c++) {
        const u = s / comp, h = meia * (0.25 + 0.75 * Math.sin(Math.PI * u) ** 0.6) * (1 + 0.22 * Math.sin(u * 11 + k * 2));
        for (let l = -Math.ceil(h / passo) * passo + (c % 2) * passo * 0.5; l <= h; l += passo)
          if (Math.abs(l) <= h) corpo.push(s, l, passo * 0.92 * (0.4 + 0.6 * Math.sin((limitar((h - Math.abs(l)) / (passo * 2.6)) * Math.PI) / 2)));
      }
      // Laço e letras têm quantidades diferentes de pontos: quem tem menos reparte os seus.
      const nc = corpo.length / 3, destino = frase.pontos[k], nd = destino.length / 2, n = Math.max(nc, nd), dados = new Float32Array(n * PONTO);
      for (let i = 0; i < n; i++) {
        const a = Math.floor((i * nc) / n) * 3, b = Math.floor((i * nd) / n) * 2;
        dados.set([corpo[a], corpo[a + 1], corpo[a + 2], destino[b] ?? 0, destino[b + 1] ?? 0, Math.random()], i * PONTO);
      }
      return { comp, dados, temFrase: nd > 0 };
    });
    ladoLetra = frase.lado;
    lote = new Float32Array(Math.max(lote.length, ...lacos.map((l) => (l.dados.length / PONTO) * 3)));
  }

  /** Pontinhos da frase da abertura: a primeira palavra em rosa, as chaves em amarelo e o resto em azul. */
  function letras() {
    const vazia = { pontos: [[], [], []] as number[][], lado: 4 };
    const titulo = document.querySelector<HTMLElement>("[data-rotador]"), base = document.querySelector<HTMLElement>(".rodape-base");
    if (!titulo?.dataset.frases || !base) return vazia;
    const partes: string[] = (JSON.parse(titulo.dataset.frases) as string[][]).at(-1)!.at(-1)!.split(" ");
    const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
    const familia = getComputedStyle(document.querySelector(".resto h2")!).fontFamily, frase = partes.join(" ");
    c.font = `100px ${familia}`;
    const larg = Math.min(base.clientWidth, 940), corpo = Math.min((larg / c.measureText(frase).width) * 100, alturaFrase * 0.62);
    const alto = Math.ceil(corpo * 1.5), g = limitar(corpo * 0.037, 2.1, 5.4), pontosDe: number[][] = [[], [], []];
    c.canvas.width = Math.ceil(larg);
    c.canvas.height = alto;
    c.font = `${corpo}px ${familia}`;
    c.textBaseline = "middle";
    const total = c.measureText(frase).width, x0 = (W - total) / 2;
    let antes = "";
    partes.forEach((parte, i) => {
      const cor = parte === "{" || parte === "}" ? 1 : i === 1 ? 0 : 2, x = c.measureText(antes).width;
      antes += parte + " ";
      c.clearRect(0, 0, c.canvas.width, alto);
      c.fillText(parte, x, alto / 2);
      const img = c.getImageData(0, 0, c.canvas.width, alto).data;
      for (let col = 0, px = x; px < x + c.measureText(parte).width + g; px += g * 0.866, col++)
        for (let py = (col % 2) * g * 0.5; py < alto; py += g)
          if (img[(Math.floor(py) * c.canvas.width + Math.floor(px)) * 4 + 3] > 120) pontosDe[cor].push(x0 + px, py - alto / 2);
    });
    return { pontos: pontosDe, lado: g * 0.94 };
  }

  /** O laço nada pelo caminho: a cabeça vai na frente e o corpo ondula atrás. No fim da página, os pontos viram letras. */
  function desenharLaco(k: number, dt: number) {
    const rota = rotas[k === 2 ? 1 : 0], laco = lacos[k];
    if (!rota || !laco) return;
    const quer = alvo(k), { comp, dados } = laco;
    cabeca[k] = reduzido || !cabeca[k] || Math.abs(quer - cabeca[k]) > H * 4 + W * 3 ? quer : cabeca[k] + (quer - cabeca[k]) * amortecer(0.075, dt);
    const r = rota.pts, ultimoPonto = r.length / 2 - 2, fase = ONDAS[k].fase, bolinha = bolinhas[ONDAS[k].cor];
    const amp = respiro * (reduzido ? 0.07 : 0.1 + impulso * 0.05), escreve = laco.temFrase ? forma : 0;
    let n = 0;
    // Pontos da mesma coluna do laço dividem o lugar no caminho e a ondulação: a conta é feita uma vez por coluna.
    let coluna = -1, s = 0, dentro = false, cx = 0, cy = 0, tx = 0, ty = 0, largura = 1, balanco = 0, engrossa = 1;
    for (let i = 0; i < dados.length; i += PONTO) {
      // Fora da frase, os pontos repetidos (para completar as letras) não precisam ser desenhados.
      if (!escreve && i && dados[i + 1] === dados[i + 1 - PONTO] && dados[i] === dados[i - PONTO]) continue;
      const sorte = dados[i + 5];
      const e = escreve && limitar(escreve * 1.6 - sorte * 0.6), m = e * e * (3 - 2 * e);
      if (dados[i] !== coluna) {
        coluna = dados[i];
        s = cabeca[k] - comp + coluna;
        const p = Math.floor(s / PASSO), q = limitar(p, 0, ultimoPonto) * 2, f = limitar(s / PASSO - p);
        cx = r[q] + (r[q + 2] - r[q]) * f;
        cy = r[q + 1] + (r[q + 3] - r[q + 1]) * f - scrollY;
        dentro = p >= 0 && p <= ultimoPonto && cy > -90 && cy < H + 90 && cx > -90 && cx < W + 90;
        if (dentro || escreve) {
          tx = (r[q + 2] - r[q]) / PASSO;
          ty = (r[q + 3] - r[q + 1]) / PASSO;
          // Na margem o laço afina, para não encostar nos títulos nem no texto.
          largura = 0.34 + 0.66 * Math.abs(tx);
          balanco = Math.sin(s * 0.0125 - tempo * 1.15 + fase) * amp;
          engrossa = 1 + 0.16 * Math.sin(s * 0.02 + tempo * 0.9 + k);
        }
      }
      if (!dentro && !m) continue;
      const desvio = (balanco + dados[i + 1] * engrossa) * largura;
      let x = cx - ty * desvio, y = cy + tx * desvio, lado = dados[i + 2] * (0.75 + 0.25 * largura);
      if (m) {
        const arco = Math.sin(Math.PI * m) * (sorte - 0.5) * respiro;
        const lx = dados[i + 3], ly = letrasY - scrollY + dados[i + 4] + (reduzido ? 0 : Math.sin(lx * 0.011 - tempo * 1.4) * 4);
        x += (lx - x) * m + arco * 0.6;
        y += (ly - y) * m - Math.abs(arco) * 0.5;
        lado += (ladoLetra - lado) * m;
      }
      // O mouse abre caminho nos pontos.
      const ex = x - mouse.x, ey = y - mouse.y;
      if (mouse.forca > 0.01 && Math.abs(ex) < 130 && Math.abs(ey) < 130) {
        const d = Math.min(130, Math.hypot(ex, ey) || 1);
        const g = (1 - (d / 130) ** 2) ** 2 * mouse.forca * (24 + sorte * 26);
        x += (ex / d) * g;
        y += (ey / d) * g;
      }
      if (x < -9 || y < -9 || x > W + 9 || y > H + 9) continue;
      if (placa) {
        lote[n++] = x * dpr;
        lote[n++] = y * dpr;
        lote[n++] = lado * dpr;
      } else ctx.drawImage(bolinha, x - lado / 2, y - lado / 2, lado, lado);
    }
    if (n) placa!.pintarOnda(lote.subarray(0, n), ONDAS[k].cor);
  }

  addEventListener("pointermove", (e) => Object.assign(mouse, { x: e.clientX, y: e.clientY, ativo: true }), { passive: true });
  addEventListener("pointerdown", (e) => {
    Object.assign(mouse, { x: e.clientX, y: e.clientY, ativo: true });
    if (!reduzido && !loader) toques.push({ x: e.clientX, y: e.clientY, em: performance.now() });
  }, { passive: true });
  const soltar = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") mouse.ativo = false;
  };
  addEventListener("pointerup", soltar, { passive: true });
  addEventListener("pointercancel", soltar, { passive: true });
  html.addEventListener("pointerleave", () => (mouse.ativo = false));
  function medirFim() {
    fimPagina = html.scrollHeight - innerHeight;
    const secoes = [...document.querySelectorAll<HTMLElement>(".resto section.bloco")];
    if (!secoes.length || loader) return;
    // O respiro é o espaço vazio acima do título de cada seção.
    respiro = parseFloat(getComputedStyle(secoes[0]).paddingTop);
    const caixa = secoes[0].getBoundingClientRect(), margem = Math.max(4, caixa.left * 0.3);
    const ys = secoes.map((s) => s.getBoundingClientRect().top + scrollY + respiro * 0.46);
    const base = document.querySelector<HTMLElement>(".rodape-base");
    // A frase fica no alto do espaço vazio do rodapé; o que sobra embaixo é do botão do WhatsApp.
    const vao = base ? parseFloat(getComputedStyle(base).paddingBottom) : respiro;
    alturaFrase = Math.min(vao, Math.max(130, W * 0.17));
    letrasY = html.scrollHeight - vao + alturaFrase / 2;
    rotas = [true, false].map((dir) => tracarCaminho(ys, letrasY, W, margem, Math.min(respiro * 0.42, 50), dir));
    // Cada parada é a rolagem em que o respiro está um pouco abaixo do meio da tela.
    paradas = [...ys.map((y) => y - H * 0.55), fimPagina].map((v) => limitar(v, 0, fimPagina));
  }
  if (!loader) new ResizeObserver(medirFim).observe(document.body);

  return {
    /** Onda que atravessa os pontinhos a partir de um lugar da tela. */
    onda(x: number, y: number) {
      if (!reduzido) toques.push({ x, y, em: performance.now() });
    },
    ajustar() {
      W = innerWidth;
      H = innerHeight;
      dpr = Math.min(devicePixelRatio || 1, 2);
      tela.width = Math.round(W * dpr);
      tela.height = Math.round(H * dpr);
      pintor?.ajustar(tela.width, tela.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Em tela deitada segue a composição original; em pé, as ondas crescem até ocupar os cantos.
      S = Math.max(Math.min(W / BASE.w, H / BASE.h), Math.min(W / 880, H / 1700));
      espaco = limitar(8 * S, 6.5, 10);
      medirFim();
      const chave = `${espaco / S} ${dpr}`;
      if (chave !== semeado) {
        semeado = chave;
        pontos = curvas.map((c, k) => semear(c, guias[k], espaco / S, teste));
        bolinhas = Object.fromEntries([AZUL, ROSA, AMARELO].map((c) => [c, carimbo(c)]));
        lote = new Float32Array(Math.max(...pontos.map((v) => v.length / CAMPOS)) * 3);
      }
      if (rotas.length) montarLacos();
    },
    quadro(agora: number) {
      const dt = Math.min(0.05, (agora - ultimo) / 1000);
      ultimo = agora;
      tempo += dt;
      // Na primeira tela as ondas acompanham a rolagem; depois saem depressa e dão lugar aos laços.
      const r = scrollY / H;
      rolagem = r <= 1 ? Math.max(0, r) : 1 + (r - 1) * 14;
      // No rodapé os laços escrevem a frase; ao subir, voltam a ser laços.
      const chegou = !loader && scrollY > fimPagina - Math.min(160, H * 0.2);
      forma = reduzido ? +chegou : limitar(forma + (chegou ? dt : -dt) / 1.7);
      impulso += (limitar(Math.abs(scrollY - rolagemAnterior) / 40) - impulso) * amortecer(0.06, dt);
      rolagemAnterior = scrollY;
      mouse.forca += ((mouse.ativo && !reduzido ? 1 : 0) - mouse.forca) * amortecer(0.08, dt);
      ctx.clearRect(0, 0, W, H);
      placa = pintor && !pintor.perdido() ? pintor : null;
      placa?.limpar();
      desenharOndas(agora, dt);
      if (placa) ctx.drawImage(placa.tela, 0, 0, W, H);
    },
    revelar: () => (revelado = performance.now() + 100),
  };
}
