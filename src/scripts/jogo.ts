// Minijogo original da 404 e da página sem internet: um dinossauro desenhado para o site corre e pula bugs.
// Espaço, seta para cima ou toque para pular; seta para baixo para abaixar. Recorde salvo no aparelho.
const tela = document.querySelector<HTMLCanvasElement>("[data-jogo]");
if (tela) iniciar(tela);

function iniciar(tela: HTMLCanvasElement) {
  const ctx = tela.getContext("2d")!;
  const placar = document.querySelector<HTMLElement>("[data-jogo-placar]");
  const aviso = document.querySelector<HTMLElement>("[data-jogo-aviso]");
  const LARG = 600, ALT = 150, CHAO = 128;
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Ajuste para telas de alta densidade
  const dpr = Math.min(devicePixelRatio || 1, 2);
  tela.width = LARG * dpr;
  tela.height = ALT * dpr;
  ctx.scale(dpr, dpr);

  const cor = () => {
    const css = getComputedStyle(tela);
    // As variáveis usam light-dark(), que o canvas não entende: lê as cores já resolvidas de elementos de apoio
    const ler = (sel: string, padrao: string) => { const el = document.querySelector<HTMLElement>(sel); return el ? getComputedStyle(el).color : padrao; };
    return { tinta: css.color, apoio: ler(".jogo-cor-apoio", "#888"), destaque: ler(".jogo-cor-destaque", "#4169E1"), erro: ler(".jogo-cor-erro", "#B42318") };
  };

  type Obst = { x: number; y: number; l: number; a: number; tipo: "bug" | "bug2" | "drone" };
  let estado: "parado" | "correndo" | "fim" = "parado";
  let y = 0, vy = 0, abaixado = false, vel = 6, dist = 0, quadro = 0;
  let obst: Obst[] = [], prox = 60;
  let nuvens = [{ x: 120, y: 30 }, { x: 380, y: 50 }, { x: 540, y: 22 }];
  let poeira: { x: number; v: number }[] = [];
  let recorde = Number(localStorage.getItem("jogo-recorde") || 0);
  let ultimo = 0;

  const pontos = () => Math.floor(dist / 10);
  const fmt = (n: number) => String(n).padStart(5, "0");
  const atualizarPlacar = () => { if (placar) placar.textContent = `${recorde ? `REC ${fmt(recorde)}  ` : ""}${fmt(pontos())}`; };

  function pular() {
    if (estado !== "correndo") return comecar();
    if (y === 0) vy = -10;
  }
  function comecar() {
    estado = "correndo"; y = 0; vy = 0; vel = 6; dist = 0; obst = []; prox = 60; ultimo = performance.now();
    if (aviso) aviso.hidden = true;
    requestAnimationFrame(passo);
  }
  function fim() {
    estado = "fim";
    if (pontos() > recorde) { recorde = pontos(); try { localStorage.setItem("jogo-recorde", String(recorde)); } catch {} }
    atualizarPlacar();
    if (aviso) { aviso.hidden = false; aviso.textContent = aviso.dataset.fim ?? ""; }
    desenhar();
  }

  function novoObst() {
    const r = Math.random();
    if (pontos() > 250 && r < 0.25) obst.push({ tipo: "drone", x: LARG, y: CHAO - 50 - Math.round(Math.random()) * 18, l: 26, a: 14 });
    else if (r < 0.7) obst.push({ tipo: "bug", x: LARG, y: CHAO - 18, l: 22, a: 18 });
    else obst.push({ tipo: "bug2", x: LARG, y: CHAO - 18, l: 46, a: 18 });
    prox = 45 + Math.random() * 55 - Math.min(vel * 2, 20);
  }

  function passo(agora: number) {
    if (estado !== "correndo") return;
    const dt = Math.min((agora - ultimo) / 16.67, 3);
    ultimo = agora;
    quadro += dt;
    vel = Math.min(6 + dist / 1500, 14);
    dist += vel * dt;
    const noAr = y < 0;
    vy += 0.6 * dt; y = Math.min(0, y + vy * dt); if (y === 0) vy = 0;
    if (noAr && y === 0) poeira.push({ x: 40, v: 1 }, { x: 52, v: 0.9 });
    if (!abaixado) {} // abaixar só muda a caixa de colisão
    prox -= dt; if (prox <= 0) novoObst();
    obst.forEach((o) => (o.x -= vel * dt));
    obst = obst.filter((o) => o.x + o.l > -10);
    nuvens.forEach((n) => { n.x -= vel * 0.15 * dt; if (n.x < -40) { n.x = LARG + Math.random() * 80; n.y = 15 + Math.random() * 40; } });
    // Colisão com folga, para não parecer injusto
    const alt = abaixado && y === 0 ? 16 : 40;
    const jx = 36, jy = CHAO - alt + y, jl = abaixado && y === 0 ? 38 : 28;
    for (const o of obst) {
      if (jx + 3 < o.x + o.l - 3 && jx + jl - 3 > o.x + 3 && jy + 3 < o.y + o.a - 2 && jy + alt > o.y + 3) return fim();
    }
    atualizarPlacar();
    desenhar();
    requestAnimationFrame(passo);
  }

  function desenhar() {
    const c = cor();
    ctx.clearRect(0, 0, LARG, ALT);
    // Nuvens: colchetes soltos no céu
    ctx.fillStyle = c.apoio; ctx.globalAlpha = 0.35; ctx.font = "16px ui-monospace, monospace";
    nuvens.forEach((n) => ctx.fillText("</>", n.x, n.y));
    ctx.globalAlpha = 1;
    // Chão: linha com marcas que andam
    ctx.strokeStyle = c.apoio; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, CHAO + 0.5); ctx.lineTo(LARG, CHAO + 0.5); ctx.stroke();
    ctx.fillStyle = c.apoio;
    for (let i = 0; i < 30; i++) { const x = ((i * 47 - dist) % LARG + LARG) % LARG; ctx.fillRect(x, CHAO + 5 + (i % 3) * 4, 2 + (i % 4), 1); }
    desenharDino(c);
    for (const o of obst) (o.tipo === "drone" ? desenharDrone : desenharBug)(o, c);
    // Poeira ao pousar
    poeira = poeira.filter((p) => (p.v -= 0.04) > 0);
    ctx.fillStyle = c.apoio;
    for (const p of poeira) { ctx.globalAlpha = p.v; ctx.beginPath(); ctx.arc(p.x - (1 - p.v) * 14, CHAO - 2 - (1 - p.v) * 4, 1.6, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;
  }

  // Dinossauro: corpo em gota, barriga clara, placas nas costas, braço, olho que pisca e pernas que alternam
  function desenharDino(c: ReturnType<typeof cor>) {
    const baixo = abaixado && y === 0 && estado === "correndo";
    const px = 34, base = CHAO + y;
    const passo = estado === "correndo" && y === 0 && !reduzido ? Math.floor(quadro / 4) % 2 : 0;
    const piscar = Math.floor(quadro) % 160 < 6;
    const fundo = getComputedStyle(document.body).backgroundColor;
    const corpo = c.destaque;
    ctx.save();
    ctx.translate(px, base);
    if (baixo) ctx.scale(1.15, 0.62);
    // sombra
    ctx.fillStyle = c.apoio; ctx.globalAlpha = 0.18;
    ctx.beginPath(); ctx.ellipse(13, -y / (baixo ? 0.62 : 1) - 0.5, 13 - Math.min(-y, 60) / 8, 2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    // pernas (atrás do corpo)
    ctx.fillStyle = corpo;
    const perna = (x: number, ergue: boolean) => { ctx.beginPath(); ctx.roundRect(x, -10 - (ergue ? 3 : 0), 5, 10, 2); ctx.fill(); ctx.fillRect(x, -2 - (ergue ? 3 : 0), 7, 2); };
    perna(6, passo === 1 && y === 0); perna(14, passo === 0 && y === 0 && estado === "correndo");
    // cauda
    ctx.beginPath(); ctx.moveTo(4, -14); ctx.quadraticCurveTo(-8, -16, -12, -24); ctx.quadraticCurveTo(-4, -12, 6, -8); ctx.closePath(); ctx.fill();
    // placas nas costas
    ctx.fillStyle = c.tinta; ctx.globalAlpha = 0.85;
    for (const [x, yy, r] of [[2, -24, 3], [8, -27, 3.4], [14, -27, 3]] as const) { ctx.beginPath(); ctx.moveTo(x - r, yy + 2); ctx.lineTo(x, yy - r); ctx.lineTo(x + r, yy + 2); ctx.closePath(); ctx.fill(); }
    ctx.globalAlpha = 1;
    // corpo
    ctx.fillStyle = corpo;
    ctx.beginPath(); ctx.ellipse(11, -15, 11, 10, -0.15, 0, Math.PI * 2); ctx.fill();
    // pescoço e cabeça
    ctx.beginPath(); ctx.roundRect(15, -33, 8, 18, 4); ctx.fill();
    ctx.beginPath(); ctx.ellipse(24, -34, 10, 7.5, 0.05, 0, Math.PI * 2); ctx.fill();
    // barriga
    ctx.fillStyle = fundo; ctx.globalAlpha = 0.45;
    ctx.beginPath(); ctx.ellipse(14, -11, 6, 5, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    // braço
    ctx.strokeStyle = corpo; ctx.lineWidth = 2.5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(20, -18); ctx.lineTo(24, -14 + (passo ? 1 : -1)); ctx.stroke();
    // olho
    if (piscar && estado !== "fim") { ctx.strokeStyle = fundo; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(24, -36); ctx.lineTo(28, -36); ctx.stroke(); }
    else if (estado === "fim") { ctx.strokeStyle = fundo; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(24, -38); ctx.lineTo(28, -34); ctx.moveTo(28, -38); ctx.lineTo(24, -34); ctx.stroke(); }
    else { ctx.fillStyle = fundo; ctx.beginPath(); ctx.arc(26, -36, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = c.tinta; ctx.beginPath(); ctx.arc(26.8, -36, 1.4, 0, Math.PI * 2); ctx.fill(); }
    // narina e sorriso
    ctx.fillStyle = c.tinta; ctx.fillRect(31, -36, 1.4, 1.4);
    ctx.strokeStyle = c.tinta; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(28, -32, 3, 0.2, 1.1); ctx.stroke();
    ctx.restore();
  }

  // Bug: besouro com casco dividido, pintas, cabeça, antenas e patas que andam
  function desenharBug(o: Obst, c: ReturnType<typeof cor>) {
    const n = o.tipo === "bug2" ? 2 : 1;
    const anda = Math.floor(quadro / 4) % 2;
    for (let k = 0; k < n; k++) {
      const bx = o.x + k * 24 + 11, by = o.y + 10;
      ctx.strokeStyle = c.tinta; ctx.lineWidth = 1.4; ctx.lineCap = "round";
      for (let j = -1; j <= 1; j++) {
        const d = (j + anda) % 2 ? 1.5 : -1.5;
        ctx.beginPath(); ctx.moveTo(bx - 4, by + j * 3); ctx.lineTo(bx - 10, by + j * 4 + d); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx + 4, by + j * 3); ctx.lineTo(bx + 10, by + j * 4 - d); ctx.stroke();
      }
      ctx.fillStyle = c.tinta;
      ctx.beginPath(); ctx.arc(bx - 9, by - 1, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(bx - 10, by - 4); ctx.lineTo(bx - 14, by - 9); ctx.moveTo(bx - 8, by - 4); ctx.lineTo(bx - 9, by - 10); ctx.stroke();
      ctx.fillStyle = c.erro;
      ctx.beginPath(); ctx.ellipse(bx, by, 8, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = c.tinta; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(bx - 7.5, by); ctx.lineTo(bx + 7.5, by); ctx.stroke();
      ctx.fillStyle = c.tinta;
      for (const [dx, dy] of [[-3, -3], [3, -3], [-2, 3], [3, 3]]) { ctx.beginPath(); ctx.arc(bx + dx, by + dy, 1.3, 0, Math.PI * 2); ctx.fill(); }
    }
  }

  // Drone: corpo com luz que pisca e duas hélices girando
  function desenharDrone(o: Obst, c: ReturnType<typeof cor>) {
    const gira = Math.abs(Math.sin(quadro / 2));
    ctx.fillStyle = c.tinta; ctx.strokeStyle = c.tinta; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(o.x + 4, o.y + 4); ctx.lineTo(o.x + 22, o.y + 4); ctx.stroke();
    for (const hx of [o.x + 4, o.x + 22]) { ctx.fillRect(hx - 0.75, o.y + 1, 1.5, 4); ctx.fillRect(hx - 6 * gira, o.y, 12 * gira, 1.6); }
    ctx.beginPath(); ctx.roundRect(o.x + 7, o.y + 5, 12, 7, 3); ctx.fill();
    ctx.fillStyle = Math.floor(quadro / 10) % 2 ? c.erro : c.destaque;
    ctx.beginPath(); ctx.arc(o.x + 13, o.y + 8.5, 1.6, 0, Math.PI * 2); ctx.fill();
  }

  // Controles: teclado, toque e clique
  addEventListener("keydown", (e) => {
    if (e.code === "Space" || e.code === "ArrowUp") { e.preventDefault(); pular(); }
    if (e.code === "ArrowDown") { e.preventDefault(); abaixado = true; if (y < 0) vy += 4; }
  });
  addEventListener("keyup", (e) => { if (e.code === "ArrowDown") abaixado = false; });
  tela.addEventListener("pointerdown", (e) => { e.preventDefault(); pular(); });
  document.querySelector("[data-jogo-botao]")?.addEventListener("click", () => { pular(); tela.focus(); });

  atualizarPlacar();
  desenhar();
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", desenhar);
  new MutationObserver(desenhar).observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });

  // Sem internet: muda o título para explicar o que aconteceu
  const ajustarConexao = () => {
    document.querySelectorAll<HTMLElement>("[data-offline]").forEach((el) => (el.hidden = navigator.onLine));
    document.querySelectorAll<HTMLElement>("[data-online]").forEach((el) => (el.hidden = !navigator.onLine));
  };
  ajustarConexao();
  addEventListener("online", ajustarConexao);
  addEventListener("offline", ajustarConexao);
}
export {};
