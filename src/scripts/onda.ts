// Onda da Home: o ruído passa pelo filtro e sai como sinal limpo, em até 1,2 s.
// Com movimento reduzido, aparelho fraco ou economia de dados, ela já começa limpa.
const raiz = document.documentElement;
const reduzir = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const ms = (nome: string) => parseFloat(getComputedStyle(raiz).getPropertyValue(nome)) || 0;
const sonda = document.createElement("span");
sonda.style.display = "none";
document.body.append(sonda);
const resolverCor = (token: string) => {
  sonda.style.color = `var(${token})`;
  return getComputedStyle(sonda).color;
};

const canvas = document.querySelector<HTMLCanvasElement>(".abertura .onda");
if (canvas) {
  const ctx = canvas.getContext("2d")!;
  const passo = 3;
  let W = 0, H = 0, ruido = new Float32Array(0);
  let filtroX = -60, fase = 0, inicio: number | null = null, rodando = false, perturbacao = { x: 0, forca: 0 };
  let cores = { sinal: "", ruido: "", ponto: "" };
  const lerCores = () => { cores = { sinal: resolverCor("--cor-onda"), ruido: resolverCor("--cor-ruido"), ponto: resolverCor("--cor-ponto") }; };
  const limpo = (x: number) => Math.sin((x / Math.max(90, W / 4.5)) * Math.PI * 2 + fase);
  const quantoRuido = (x: number) => {
    let k = x > filtroX ? 1 : x > filtroX - 40 ? (x - (filtroX - 40)) / 40 : 0;
    if (perturbacao.forca > 0) {
      const d = (x - perturbacao.x) / 60;
      k = Math.max(k, perturbacao.forca * Math.exp(-d * d));
    }
    return k;
  };
  const sortear = () => { for (let i = 0; i < ruido.length; i++) ruido[i] = (ruido[i] ?? 0) * 0.35 + (Math.random() * 2 - 1) * 0.65; };
  const traco = (de: number, ate: number, cor: string) => {
    const meio = H / 2, A = H * 0.32;
    ctx.beginPath();
    for (let x = de; x <= ate; x += passo) {
      const k = quantoRuido(x);
      const y = meio - A * limpo(x) * (1 - k * 0.7) - A * 1.05 * (ruido[Math.round(x / passo)] ?? 0) * k;
      x === de ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = cor;
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.stroke();
  };
  const desenhar = () => {
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    const corte = Math.max(0, Math.min(W, Math.floor(filtroX / passo) * passo));
    if (corte > 0) traco(0, corte, cores.sinal);
    if (corte < W) traco(corte, W, cores.ruido);
    if (filtroX >= W) {
      const x = W - 6;
      ctx.fillStyle = cores.ponto;
      ctx.beginPath();
      ctx.arc(x, H / 2 - H * 0.32 * limpo(x) * (1 - quantoRuido(x) * 0.7), 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  const medir = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ruido = new Float32Array(Math.ceil(W / passo) + 2);
    if (filtroX < W) { sortear(); sortear(); }
    desenhar();
  };
  const duracao = ms("--dur-onda"), atraso = ms("--atraso-onda");
  const quadro = (t: number) => {
    if (inicio === null) inicio = t;
    sortear();
    if (filtroX < W + 60) {
      const p = Math.min(1, Math.max(0, (t - inicio - atraso) / duracao));
      const suave = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      filtroX = -60 + suave * (W + 120);
      fase = suave * 1.2;
    }
    if (perturbacao.forca > 0) {
      perturbacao.forca *= 0.93;
      if (perturbacao.forca < 0.02) perturbacao.forca = 0;
    }
    desenhar();
    if (filtroX < W + 60 || perturbacao.forca > 0) requestAnimationFrame(quadro);
    else rodando = false;
  };
  const animar = () => { if (!rodando) { rodando = true; requestAnimationFrame(quadro); } };
  lerCores();
  new ResizeObserver(medir).observe(canvas);
  document.addEventListener("tema", () => { lerCores(); desenhar(); });
  const fraco = (navigator.hardwareConcurrency || 4) <= 2 || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (reduzir() || fraco) { filtroX = Infinity; fase = 1.2; }
  else animar();
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    canvas.parentElement?.addEventListener("pointermove", (e) => {
      if (reduzir() || filtroX < W) return;
      const r = canvas.getBoundingClientRect();
      if (e.clientY < r.top - 30 || e.clientY > r.bottom + 30) return;
      perturbacao = { x: e.clientX - r.left, forca: Math.min(1, perturbacao.forca + 0.35) };
      animar();
    });
  }
}

export {};
