// Porta do gerador do editor-fluxo.html (desenho do Emanuel): mesmas curvas, cores e valores.
// O SVG é montado uma vez; a animação só troca o atributo "d" dos caminhos.
const NS = "http://www.w3.org/2000/svg";
const R = 303;
// Desenho original do Emanuel (8 e 15 eixos), mantido; os pontos das habilidades ficam sobre a curva.
// A distância ao centro não indica nível.
const ORIGINAL = [
  [0.9, 0.72, 0.95, 0.66, 0.79, 0.88, 0.57, 0.81],
  [0.76, 0.93, 0.75, 0.82, 0.94, 0.72, 0.79, 0.59, 0.85, 0.73, 0.91, 0.68, 0.6, 0.82, 0.72],
];

const LARGURA = 4.2, OPACIDADE = 0.86, LINHAS = 17;
const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;

const num = (n: number) => (Math.abs(n) < 0.005 ? "0" : String(+n.toFixed(2)));
const xy = (p: number[]) => num(p[0]) + " " + num(p[1]);
const polar = (a: number, r: number) => [Math.sin((a * Math.PI) / 180) * r, -Math.cos((a * Math.PI) / 180) * r];
function mix(a: string, b: string, p: number) {
  return "#" + [1, 3, 5].map((k) => Math.round((1 - p) * parseInt(a.slice(k, k + 2), 16) + p * parseInt(b.slice(k, k + 2), 16)).toString(16).padStart(2, "0")).join("");
}
function cyclic(pts: number[][]) {
  const n = pts.length;
  return "M" + xy(pts[0]) + "C" + Array.from({ length: n }, (_, j) => {
    const a = pts[(j + n - 1) % n], b = pts[j], c = pts[(j + 1) % n], d = pts[(j + 2) % n];
    return xy([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6]) + " " + xy([c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6]) + " " + xy(c);
  }).join(" ") + "Z";
}
function interpolate(v: number[], t: number) {
  const n = v.length, a = t * n, i = Math.floor(a), u = a - i, g = (k: number) => v[(i + k + n * 4) % n];
  const sl = (p: number, q: number) => (p * q <= 0 ? 0 : (2 * p * q) / (p + q));
  const l = g(0), r = g(1), m = sl(l - g(-1), r - l), p = sl(r - l, g(2) - r);
  return l + (m + ((3 * (r - l) - 2 * m - p) + (2 * (l - r) + m + p) * u) * u) * u;
}
function onda(values: number[], idx: number, z: number) {
  const n = values.length, phase = idx ? 1.42 : -0.28, steps = n * Math.ceil(48 / n);
  const pos = (f: number) => {
    const a = f * 2 * Math.PI, b = a + phase;
    const radius = R * interpolate(values, f);
    const shift = (0.86 + 0.24 * Math.sin(2 * b + 1)) * z;
    const aux = R * interpolate(values, f + shift / (2 * Math.PI));
    const scale = 1 - z * (0.33 + 0.17 * Math.cos(3 * b + 0.53) + 0.15 * Math.sin(2 * b)) - 0.24 * Math.sin(z * Math.PI) * Math.sin(3 * b);
    return polar(f * 360, Math.min(R * 1.1, ((1 - z) * radius + (0.44 * aux + 0.56 * 0.76 * R) * z) * scale));
  };
  return cyclic(Array.from({ length: steps }, (_, i) => pos(i / steps)));
}
const el = (tag: string, at: Record<string, string | number> = {}) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(at)) e.setAttribute(k, String(v));
  return e;
};
const escuro = () => {
  const t = document.documentElement.dataset.tema;
  return t ? t === "escuro" : matchMedia("(prefers-color-scheme: dark)").matches;
};

for (const raiz of document.querySelectorAll<HTMLElement>("[data-fluxo]")) {
  const palco = raiz.querySelector<HTMLElement>("[data-fluxo-palco]")!;
  const itens: string[][] = JSON.parse(raiz.dataset.itens ?? "[[],[]]");
  const ids: string[][] = JSON.parse(raiz.dataset.ids ?? "[[],[]]");
  const BASE = ORIGINAL.map((a) => [...a]);
  const n = (idx: number) => itens[idx].length || BASE[idx].length;
  // Índice do eixo do desenho mais próximo de cada ponto de habilidade
  const eixo = (idx: number, i: number) => Math.round((i / n(idx)) * BASE[idx].length) % BASE[idx].length;
  const valores = BASE.map((a) => [...a]);
  const impulso = BASE.map((a) => a.map(() => 0));
  const alvo = BASE.map((a) => a.map(() => 0));
  const inchar = [0, 0], inchaAlvo = [0, 0];
  const ativo = [0, 0];
  type Radar = { linhas: SVGPathElement[]; perfil: SVGPathElement; pontos: SVGGElement[]; grupo: SVGGElement; stops: SVGStopElement[] };
  let radares: Radar[] = [];
  let svg: SVGSVGElement;

  const cores = () => {
    const d = escuro();
    const ink = d ? mix("#454BFF", "#8EA2FF", 0.4) : "#454BFF";
    const tint = d ? mix("#00CCDF", "#9CFFFF", 0.28) : "#00CCDF";
    return { ink, tint, base: d ? "#171A21" : "#F5F7FA" };
  };

  const montar = () => {
    const vertical = matchMedia("(max-width: 640px)").matches;
    raiz.classList.toggle("vertical", vertical);
    const w = vertical ? 800 : 1600, h = vertical ? 1600 : 800;
    svg = el("svg", { viewBox: `0 0 ${w} ${h}`, "aria-hidden": "true" }) as SVGSVGElement;
    const defs = el("defs");
    svg.append(defs);
    radares = [0, 1].map((idx) => {
      const [x, y] = idx ? (vertical ? [400, 1200] : [1200, 400]) : [400, 400];
      const id = `fluxo-traco-${idx}`;
      const grad = el("linearGradient", { id, gradientUnits: "userSpaceOnUse", x1: -218, y1: 162, x2: 247, y2: -115 });
      const stops = [0, 40, 82, 100].map((o) => el("stop", { offset: o + "%" }) as SVGStopElement);
      grad.append(...stops); defs.append(grad);
      const grupo = el("g", { transform: `translate(${x} ${y})`, class: `fluxo-radar fluxo-${idx ? "b" : "a"}` }) as SVGGElement;
      const ondas = el("g", { fill: "none", stroke: `url(#${id})`, opacity: OPACIDADE, class: "fluxo-ondas" });
      const linhas = Array.from({ length: LINHAS }, (_, k) => {
        const z = (k + 1) / LINHAS;
        const p = el("path", { "stroke-width": num(LARGURA * (0.42 + z * 0.13)), "stroke-opacity": num(0.97 - z * 0.48), class: "fluxo-linha" }) as SVGPathElement;
        p.style.setProperty("--k", String(k));
        ondas.append(p);
        return p;
      });
      const perfil = el("path", { fill: "none", stroke: `url(#${id})`, "stroke-width": num(LARGURA * 0.84), "stroke-linejoin": "round", class: "fluxo-perfil" }) as SVGPathElement;
      const camadaPontos = el("g", { class: "fluxo-pontos" });
      const rotulos = el("g", { class: "fluxo-rotulos" });
      const pontos = Array.from({ length: n(idx) }, (_, i) => {
        const g = el("g", { class: "fluxo-ponto" }) as SVGGElement;
        g.append(el("circle", { r: 24, class: "fluxo-halo" }), el("circle", { r: 7.8, "stroke-width": 3.7, class: "fluxo-nucleo" }), el("circle", { r: 26, fill: "transparent", class: "fluxo-alvo" }));
        g.addEventListener("pointerenter", () => { alvo[idx][eixo(idx, i)] = 0.11; ativo[idx] = i; tocar(); });
        g.addEventListener("pointerleave", () => { alvo[idx][eixo(idx, i)] = 0; tocar(); });
        g.addEventListener("pointerdown", () => { alvo[idx][eixo(idx, i)] = 0.11; ativo[idx] = i; tocar(); setTimeout(() => { alvo[idx][eixo(idx, i)] = 0; tocar(); }, 700); });
        const ang = (i * 360) / n(idx), base = polar(ang, interpolate(BASE[idx], i / n(idx)) * R + 50);
        const txt = el("text", { x: num(base[0]), y: num(base[1]), class: "fluxo-rotulo", "dominant-baseline": "middle",
          "text-anchor": base[0] > 30 ? "start" : base[0] < -30 ? "end" : "middle" });
        txt.textContent = itens[idx][i] ?? "";
        g.dataset.rotulo = String(i);
        rotulos.append(txt);
        camadaPontos.append(g);
        return g;
      });
      grupo.append(ondas, perfil, rotulos, camadaPontos);
      svg.append(grupo);
      return { linhas, perfil, pontos, grupo, stops };
    });
    palco.replaceChildren(svg);
    pintar();
    desenhar();
  };

  const pintar = () => {
    const c = cores();
    for (const r of radares) {
      [[c.ink, 1], [c.ink, 1], [mix(c.ink, c.tint, 0.72), 1], [c.tint, 1]].forEach(([cor], j) => r.stops[j].setAttribute("stop-color", String(cor)));
      r.pontos.forEach((p) => p.querySelector(".fluxo-nucleo")!.setAttribute("stroke", c.base));
    }
  };

  const desenhar = () => {
    const c = cores();
    radares.forEach((r, idx) => {
      const v = valores[idx];
      r.linhas.forEach((p, k) => p.setAttribute("d", onda(v, idx, (k + 1) / LINHAS)));
      r.perfil.setAttribute("d", onda(v, idx, 0));
      r.pontos.forEach((g, i) => {
        const pt = polar((i * 360) / r.pontos.length, interpolate(v, i / r.pontos.length) * R);
        g.setAttribute("transform", `translate(${xy(pt)})`);
        const cor = mix(c.ink, c.tint, Math.max(0, Math.min(1, (pt[0] * 0.88 - pt[1] * 0.44 + 8) / 226)));
        g.querySelector(".fluxo-nucleo")!.setAttribute("fill", cor);
        g.querySelector(".fluxo-halo")!.setAttribute("fill", cor);
        g.classList.toggle("ativo", i === ativo[idx]);
        r.grupo.querySelectorAll(".fluxo-rotulo")[i]?.classList.toggle("ativo", i === ativo[idx]);
      });
    });
  };

  // Laço de animação: respiração lenta + pontos puxados pelo mouse com efeito de mola.
  let rodando = false, visivel = false, t0 = performance.now(), ultimo = 0;
  const quadro = (t: number) => {
    let mexendo = false;
    for (let idx = 0; idx < 2; idx++) {
      inchar[idx] += (inchaAlvo[idx] - inchar[idx]) * 0.12;
      if (Math.abs(inchaAlvo[idx] - inchar[idx]) > 0.001) mexendo = true;
      BASE[idx].forEach((b, i) => {
        impulso[idx][i] += (alvo[idx][i] - impulso[idx][i]) * 0.14;
        if (Math.abs(alvo[idx][i] - impulso[idx][i]) > 0.001) mexendo = true;
        const resp = reduzir ? 0 : 0.022 * Math.sin((t - t0) / 1400 + i * 1.7 + idx);
        valores[idx][i] = Math.min(0.98, b + resp + impulso[idx][i] + inchar[idx]);
      });
    }
    if (t - ultimo > 30) { desenhar(); ultimo = t; }
    if ((visivel && !reduzir) || mexendo) requestAnimationFrame(quadro);
    else { rodando = false; desenhar(); }
  };
  const tocar = () => { if (!rodando) { rodando = true; requestAnimationFrame(quadro); } };

  montar();
  new IntersectionObserver((es) => {
    visivel = es.some((e) => e.isIntersecting);
    if (visivel) { raiz.classList.add("entrou"); tocar(); }
  }, { threshold: 0.2 }).observe(raiz);

  // Passar por um quadrado de habilidade faz o radar da área dele inchar e acende a legenda.
  for (const h of document.querySelectorAll<HTMLElement>(".hab[data-area]")) {
    const idx = h.dataset.area === "b" ? 1 : 0;
    const i = ids[idx].indexOf(h.dataset.id ?? "");
    const liga = () => { inchaAlvo[idx] = 0.03; if (i >= 0) { alvo[idx][eixo(idx, i)] = 0.11; ativo[idx] = i; } raiz.dataset.foco = h.dataset.area; tocar(); };
    const desliga = () => { inchaAlvo[idx] = 0; if (i >= 0) alvo[idx][eixo(idx, i)] = 0; delete raiz.dataset.foco; tocar(); };
    h.addEventListener("pointerenter", liga); h.addEventListener("pointerleave", desliga);
    h.addEventListener("focusin", liga); h.addEventListener("focusout", desliga);
  }

  matchMedia("(max-width: 640px)").addEventListener("change", montar);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { pintar(); desenhar(); });
  new MutationObserver(() => { pintar(); desenhar(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
}
export {};
