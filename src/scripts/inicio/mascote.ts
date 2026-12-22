// Mascote do Sobre: salta do cubo, abre os olhos, olha para quem visita, lê o texto e aponta o currículo.
// Depois acompanha o mouse; parado, volta a ler. Clique: pula com uma pirueta.

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function criarMascote(raiz: HTMLElement, reduzido: boolean, soltarDoCubo: () => { x: number; y: number; lado: number }) {
  const q = <T extends Element>(n: string) => raiz.querySelector<T>(`[data-${n}]`)!;
  const arco = q<HTMLElement>("arco"), corpo = q<SVGElement>("corpo"), balao = q<HTMLElement>("balao");
  const inclina = q<SVGElement>("inclina"), olhos = q<SVGElement>("olhos"), pupilas = q<SVGElement>("pupilas");
  const membros = q<SVGElement>("membros"), rosto = q<SVGElement>("rosto"), braco = q<SVGElement>("braco");
  if (reduzido) {
    raiz.classList.add("vivo");
    return;
  }

  const olhar = { x: 0, y: 0, ax: 0, ay: 0 };
  const mouse = { x: 0, y: 0, em: -1e9 };
  let livre = false, visivel = false, rodando = false, pulando = false, livreDesde = 0;

  const mirar = (x: number, y: number) => Object.assign(olhar, { ax: x, ay: y });
  /** Olhos percorrendo o texto, à esquerda: quatro linhas e uma pausa olhando para a pessoa. */
  function ler(t: number) {
    const ciclo = t % 6200, linha = Math.floor(ciclo / 1100);
    if (linha > 3) return mirar(0, 0.1);
    mirar(-1 + ((ciclo % 1100) / 1100) * 0.6, -0.55 + linha * 0.3);
  }

  function quadro(agora: number) {
    if (!visivel) {
      rodando = false;
      return;
    }
    requestAnimationFrame(quadro);
    if (livre) {
      if (agora - mouse.em < 2500) {
        const r = corpo.getBoundingClientRect();
        const dx = mouse.x - (r.left + r.width / 2), dy = mouse.y - (r.top + r.height / 2);
        const d = Math.max(Math.hypot(dx, dy), 60);
        mirar(dx / d, dy / d);
      } else ler(agora - livreDesde);
    }
    olhar.x += (olhar.ax - olhar.x) * 0.16;
    olhar.y += (olhar.ay - olhar.y) * 0.16;
    pupilas.setAttribute("transform", `translate(${(olhar.x * 6).toFixed(2)} ${(olhar.y * 6).toFixed(2)})`);
    const folego = 1 + Math.sin(agora / 420) * 0.012;
    inclina.setAttribute("transform", `translate(60 134) rotate(${(olhar.x * 5).toFixed(2)}) scale(1 ${folego.toFixed(4)}) translate(-60 -134)`);
  }

  const piscar = () => olhos.animate([{ transform: "scaleY(1)" }, { transform: "scaleY(0.08)" }, { transform: "scaleY(1)" }], { duration: 170 }).finished;
  const amassar = () =>
    corpo.animate(
      [{ transform: "scale(1.22, 0.72)" }, { transform: "scale(0.92, 1.1)", offset: 0.4 }, { transform: "scale(1.05, 0.95)", offset: 0.7 }, { transform: "none" }],
      { duration: 480, easing: "ease-out" },
    ).finished;

  async function piscarSempre() {
    for (;;) {
      await espera(2200 + Math.random() * 2600);
      if (visivel) await piscar();
    }
  }

  async function nascer() {
    const alvo = corpo.getBoundingClientRect();
    const de = soltarDoCubo();
    const dx = de.x - (alvo.left + alvo.width / 2), dy = de.y - (alvo.top + alvo.height * 0.42);
    const escala = de.lado / (alvo.width * 0.7);
    for (const el of [membros, rosto]) el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: "forwards" });
    raiz.classList.add("vivo");

    // Horizontal constante e vertical acelerando para baixo: o caminho vira um arco.
    const tempo = 950, sobe = Math.min(dy, 0) - 70;
    corpo.animate([{ transform: `rotate(-360deg) scale(${escala})` }, { transform: "none" }], { duration: tempo, easing: "ease-out" });
    raiz.animate([{ translate: `${dx}px 0` }, { translate: "0 0" }], { duration: tempo, easing: "linear" });
    await arco.animate(
      [
        { transform: `translateY(${dy}px)`, easing: "cubic-bezier(0.2, 0.7, 0.5, 1)" },
        { transform: `translateY(${sobe}px)`, offset: 0.28, easing: "cubic-bezier(0.55, 0, 0.9, 0.6)" },
        { transform: "none" },
      ],
      { duration: tempo },
    ).finished;
    await amassar();

    // Ganha pernas, braços e olhos.
    membros.animate([{ opacity: 1, transform: "scaleY(0)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", fill: "forwards" });
    await espera(260);
    rosto.animate([{ opacity: 1, transform: "scaleY(0.05)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "ease-out", fill: "forwards" });
    await espera(500);
    await piscar();
    await piscar();
    acenar();
    await espera(1100);

    // Lê o Sobre e volta a olhar para a pessoa.
    const inicio = performance.now();
    while (performance.now() - inicio < 4300) {
      ler(performance.now() - inicio);
      await espera(40);
    }
    mirar(0, 0.1);
    await espera(500);
    await piscar();
    balao.classList.add("aberto");
    mirar(0.25, 1);
    await espera(1400);
    mirar(0, 0.1);
    livreDesde = performance.now();
    livre = true;
    await espera(5000);
    balao.classList.remove("aberto");
  }

  const acenar = () =>
    braco.animate(
      [{ transform: "none" }, { transform: "rotate(-120deg)" }, { transform: "rotate(-85deg)" }, { transform: "rotate(-120deg)" }, { transform: "rotate(-85deg)" }, { transform: "none" }],
      { duration: 1100, easing: "ease-in-out" },
    );

  async function pular() {
    if (!livre || pulando) return;
    pulando = true;
    corpo.animate([{ transform: "rotate(0)" }, { transform: "rotate(-360deg)" }], { duration: 620, easing: "ease-in-out" });
    await arco.animate([{ transform: "none", easing: "ease-out" }, { transform: "translateY(-90px)", easing: "ease-in" }, { transform: "none" }], { duration: 620 }).finished;
    await amassar();
    acenar();
    pulando = false;
  }

  addEventListener("pointermove", (e) => e.pointerType === "mouse" && Object.assign(mouse, { x: e.clientX, y: e.clientY, em: performance.now() }), { passive: true });
  corpo.addEventListener("click", pular);

  let nasceu = false;
  new IntersectionObserver(
    ([i]) => {
      visivel = i.isIntersecting;
      if (visivel && !rodando) {
        rodando = true;
        requestAnimationFrame(quadro);
      }
      if (visivel && !nasceu) {
        nasceu = true;
        nascer().then(piscarSempre);
      }
    },
    { threshold: 0.9 },
  ).observe(corpo);
}
