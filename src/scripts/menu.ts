// Menu do celular: <dialog> modal (foco preso e Esc vêm do navegador) com rolagem travada.
// O estado segue o atributo "open", que muda na hora em qualquer forma de fechar;
// o evento "close" pode chegar atrasado ou não chegar.
const menu = document.getElementById("menu-movel") as HTMLDialogElement | null;
const botaoMenu = document.querySelector<HTMLButtonElement>(".botao-menu");
if (menu && botaoMenu) {
  const fechar = () => {
    if (menu.open) menu.close();
  };
  botaoMenu.addEventListener("click", () => menu.showModal());
  new MutationObserver(() => {
    document.documentElement.classList.toggle("menu-aberto", menu.open);
    botaoMenu.setAttribute("aria-expanded", String(menu.open));
    if (!menu.open) botaoMenu.focus();
  }).observe(menu, { attributes: true, attributeFilter: ["open"] });
  menu.querySelector(".fechar-menu")?.addEventListener("click", fechar);
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", fechar));
  matchMedia("(min-width: 861px)").addEventListener("change", (e) => {
    if (e.matches) fechar();
  });
}

export {};
