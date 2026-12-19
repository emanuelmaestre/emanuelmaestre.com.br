// Card do GitHub: no celular a grade começa nas semanas mais recentes; acende as semanas ao aparecer na tela.
document.querySelectorAll<HTMLElement>("[data-gh-rolagem]").forEach((el) => {
  el.scrollLeft = el.scrollWidth;
  const card = el.closest<HTMLElement>(".gh-card");
  if (!card || !("IntersectionObserver" in window)) return;
  card.classList.add("gh-espera");
  const io = new IntersectionObserver((itens) => {
    if (itens.some((i) => i.isIntersecting)) {
      card.classList.add("gh-visivel");
      io.disconnect();
    }
  }, { threshold: 0.3 });
  io.observe(card);
});
export {};
