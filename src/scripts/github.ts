// Card do GitHub: no celular a grade começa nas semanas mais recentes. O movimento fica em contribuicoes.ts.
document.querySelectorAll<HTMLElement>("[data-gh-rolagem]").forEach((el) => {
  el.scrollLeft = el.scrollWidth;
  const card = el.closest<HTMLElement>(".gh-card");

  // Quando a grade não cabe: borda esmaecida do lado que tem mais, e rolagem pelo teclado.
  const bordas = () => {
    const sobra = el.scrollWidth - el.clientWidth;
    el.classList.toggle("tem-antes", el.scrollLeft > 2);
    el.classList.toggle("tem-depois", el.scrollLeft < sobra - 2);
    if (sobra > 2) {
      el.tabIndex = 0;
      el.setAttribute("role", "region");
      el.setAttribute("aria-label", el.dataset.rotulo ?? "");
    } else for (const a of ["tabindex", "role", "aria-label"]) el.removeAttribute(a);
  };
  el.addEventListener("scroll", bordas, { passive: true });
  new ResizeObserver(bordas).observe(el);

  // O dia sob o mouse, ou tocado, aparece escrito embaixo da grade.
  const leitura = card?.querySelector<HTMLElement>("[data-gh-leitura]");
  if (leitura) {
    const dica = [...leitura.childNodes];
    let atual: Element | null = null;
    const mostra = (dia: Element | null) => {
      if (dia === atual) return;
      atual?.classList.remove("escolhido");
      atual = dia;
      dia?.classList.add("escolhido");
      if (dia) leitura.textContent = dia.getAttribute("data-dia");
      else leitura.replaceChildren(...dica);
    };
    const alvo = (e: Event) => (e.target as Element).closest("[data-dia]");
    el.addEventListener("pointerover", (e) => { if (e.pointerType === "mouse") { const d = alvo(e); if (d) mostra(d); } });
    el.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") mostra(null); });
    el.addEventListener("click", (e) => { const d = alvo(e); if (d) mostra(d); });
  }

  // A animação só é baixada quando o card se aproxima. Quem pede menos movimento vê o card pronto.
  if (!card || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver((itens) => {
    if (!itens.some((i) => i.isIntersecting)) return;
    io.disconnect();
    import("./contribuicoes").then((m) => m.mover(card)).catch(() => {});
  }, { rootMargin: "900px 0px" });
  io.observe(card);
});
export {};
