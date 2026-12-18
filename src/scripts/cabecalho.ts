// Cabeçalho: linha de separação depois que a página rola
const topo = document.querySelector(".topo");
if (topo) {
  const marcar = () => topo.classList.toggle("rolou", scrollY > 8);
  addEventListener("scroll", marcar, { passive: true });
  marcar();
}

export {};
