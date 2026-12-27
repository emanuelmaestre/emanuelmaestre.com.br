// Passagens entre as telas da Home.
// Abertura -> Sobre: uma onda corre pelos pontinhos e o texto sobe linha por linha.
// Chegada ao rodapé: uma maré de blocos, nas três cores das ondas, sobe com a rolagem e some no papel.

const sorte = (e: number) => Math.abs(Math.sin(e) * 43758.5453) % 1;

export function ligarTransicoes(calmo: boolean, onda: (x: number, y: number) => void) {
  const sobre = document.querySelector<HTMLElement>("#sobre .sobre");
  if (sobre && !calmo) textoEmLinhas(sobre, onda);
  // A abertura sai se apagando, presa à rolagem (onde o navegador permite; sem isso, só rola).
  const Rolagem = (window as unknown as { ScrollTimeline?: new (o: object) => AnimationTimeline }).ScrollTimeline;
  if (Rolagem && !calmo) {
    const fim = `${Math.round(innerHeight * 0.7)}px`;
    for (const el of document.querySelectorAll<HTMLElement>(".hero > *"))
      el.animate({ opacity: [1, 1, 0], translate: ["0 0", "0 -2svh", "0 -12svh"], offset: [0, 0.3, 1] }, { fill: "both", timeline: new Rolagem({ source: document.documentElement, axis: "block" }), rangeStart: "0px", rangeEnd: fim } as KeyframeAnimationOptions);
  }
  document.querySelectorAll<HTMLCanvasElement>("[data-mare]").forEach((tela) => mare(tela, calmo));
}

function textoEmLinhas(sobre: HTMLElement, onda: (x: number, y: number) => void) {
  const blocos = [...sobre.querySelectorAll<HTMLElement>("h2, p")];
  const palavras: HTMLElement[] = [];
  for (const b of blocos) {
    const texto = b.textContent ?? "";
    b.replaceChildren();
    for (const parte of texto.split(/(\s+)/)) {
      if (!parte.trim()) { b.append(parte ? " " : ""); continue; }
      const mascara = document.createElement("span"), dentro = document.createElement("span");
      mascara.className = "linha-sobe";
      dentro.textContent = parte;
      mascara.append(dentro);
      b.append(mascara);
      palavras.push(dentro);
    }
  }
  sobre.classList.add("espera");
  const ve = new IntersectionObserver((avisos) => {
    if (!avisos.some((a) => a.isIntersecting)) return;
    ve.disconnect();
    let linha = -1, topo = -1e9;
    for (const p of palavras) {
      const y = (p.parentElement as HTMLElement).offsetTop;
      if (Math.abs(y - topo) > 6) { linha++; topo = y; }
      p.style.setProperty("--l", String(linha));
    }
    sobre.classList.replace("espera", "sobe");
    onda(innerWidth / 2, innerHeight);
    // Terminada a entrada, o texto volta a ser texto simples.
    setTimeout(() => {
      for (const b of blocos) b.textContent = b.textContent;
      sobre.classList.remove("sobe");
    }, 800 + (linha + 1) * 65);
  }, { threshold: 0.3 });
  ve.observe(sobre);
}

function mare(tela: HTMLCanvasElement, calmo: boolean) {
  const ctx = tela.getContext("2d");
  if (!ctx) return;
  const CORES = ["#2f5bff", "#ff2e88", "#ffc800"];
  let W = 0, lado = 32, linhas = 8, dpr = 1, ultimo = -1, pedido = 0;

  function medir() {
    W = tela.clientWidth;
    lado = W < 700 ? 20 : 32;
    linhas = Math.round(tela.clientHeight / lado);
    dpr = Math.min(devicePixelRatio || 1, 2);
    tela.width = Math.round(W * dpr);
    tela.height = Math.round(linhas * lado * dpr);
    ultimo = -1;
    pintar();
  }

  function pintar() {
    pedido = 0;
    // 0: o rodapé toca a base da tela; 1: ele já subiu metade da tela.
    const p = calmo ? 1 : Math.min(1, Math.max(0, (innerHeight - tela.getBoundingClientRect().bottom) / (innerHeight * 0.5)));
    if (p === ultimo) return;
    ultimo = p;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx!.clearRect(0, 0, W, linhas * lado);
    for (let l = 0; l < linhas; l++) for (let c = 0; c * lado < W; c++) {
      const v = p * 1.75 - (l / linhas) * 0.85 - sorte(c * 97.13 + l * 13.7) * 0.5;
      if (v <= 0 || v > 0.38) continue;
      ctx!.fillStyle = CORES[Math.floor(sorte(c * 23.9 + l * 5.1) * 3)];
      ctx!.fillRect(c * lado, (linhas - 1 - l) * lado, lado + 0.5, lado + 0.5);
    }
  }
  const pedir = () => { if (!pedido) pedido = requestAnimationFrame(pintar); };
  medir();
  new ResizeObserver(medir).observe(tela);
  if (!calmo) addEventListener("scroll", pedir, { passive: true });
}
