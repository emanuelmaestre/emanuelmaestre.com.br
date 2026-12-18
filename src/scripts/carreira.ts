// Linha do tempo da Carreira: posiciona tudo por CSS variables (a CSP bloqueia style inline)
// e, quando a seção aparece, um cursor percorre os anos enquanto as barras se preenchem.
const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
const DURACAO = 2600;

for (const raiz of document.querySelectorAll<HTMLElement>("[data-carreira]")) {
  const min = Number(raiz.dataset.min);
  const max = Number(raiz.dataset.max);
  const hoje = Number(raiz.dataset.hoje);
  for (const el of raiz.querySelectorAll<HTMLElement>("[data-x]")) el.style.setProperty("--x", el.dataset.x ?? "0");
  for (const el of raiz.querySelectorAll<HTMLElement>("[data-ini]")) {
    const ini = Number(el.dataset.ini), fim = Number(el.dataset.fim);
    el.style.setProperty("--ini", String(ini));
    el.style.setProperty("--fim", String(fim));
    // atraso e duração proporcionais ao tempo: a barra cresce quando o cursor passa
    el.style.setProperty("--atraso", `${(ini / hoje) * DURACAO}ms`);
    el.style.setProperty("--dur", `${((fim - ini) / hoje) * DURACAO}ms`);
  }
  raiz.style.setProperty("--hoje", String(hoje));
  const ano = raiz.querySelector<HTMLElement>("[data-ano]");

  const tocar = () => {
    raiz.classList.add("tocando");
    if (reduzir || !ano) { raiz.classList.add("pronta"); if (ano) ano.textContent = ""; return; }
    const t0 = performance.now();
    const passo = (t: number) => {
      const p = Math.min(1, (t - t0) / DURACAO);
      const e = p; // linear, no mesmo ritmo das barras
      raiz.style.setProperty("--cur", String(e * hoje));
      ano.textContent = String(Math.min(max - 1, Math.floor(min + e * (max - min))));
      if (p < 1) requestAnimationFrame(passo);
      else raiz.classList.add("pronta");
    };
    requestAnimationFrame(passo);
  };
  const obs = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { obs.disconnect(); tocar(); } }, { threshold: 0.35 });
  obs.observe(raiz);

  // Passar o mouse ou focar num cargo apaga os outros
  for (const c of raiz.querySelectorAll<HTMLElement>(".car-cargo")) {
    const liga = () => raiz.classList.add("focando");
    const desliga = () => raiz.classList.remove("focando");
    c.addEventListener("pointerenter", liga); c.addEventListener("pointerleave", desliga);
    c.addEventListener("focus", liga); c.addEventListener("blur", desliga);
  }
}
export {};
