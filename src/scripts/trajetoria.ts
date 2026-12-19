// Trajetória: posiciona os cartões nos picos (variáveis CSS pelo CSSOM, permitido pela CSP),
// troca o cartão ativo e liga a lista em texto aos picos nos dois sentidos.
for (const bloco of document.querySelectorAll<HTMLElement>(".trajetoria")) {
  const rolagem = bloco.querySelector<HTMLElement>("[data-trajetoria]");
  const palco = bloco.querySelector<HTMLElement>(".trajetoria-palco");
  if (!rolagem || !palco) continue;
  for (const li of palco.querySelectorAll<HTMLElement>(".pico")) {
    li.style.setProperty("--o", li.dataset.ordem ?? "0");
    li.style.setProperty("--x", li.dataset.x ?? "0");
    li.style.setProperty("--y", li.dataset.y ?? "50");
    li.style.setProperty("--haste", `${li.dataset.haste ?? 30}px`);
  }
  palco.classList.add("montado");

  const picos = [...palco.querySelectorAll<HTMLElement>(".pico")];
  const itens = [...bloco.querySelectorAll<HTMLElement>(".trilha-item")];

  const centralizar = (el: HTMLElement) => {
    if (rolagem.scrollWidth <= rolagem.clientWidth) return;
    const caixa = rolagem.getBoundingClientRect();
    const alvo = el.getBoundingClientRect();
    rolagem.scrollTo({ left: rolagem.scrollLeft + alvo.left - caixa.left - (caixa.width - alvo.width) / 2, behavior: "smooth" });
  };

  const lista = bloco.querySelector<HTMLElement>(".trilha-corpo");
  // Leva o percurso laranja do topo da trilha até o marco do item ativo
  const medir = () => {
    const ativoItem = itens.find((i) => i.classList.contains("ativo"));
    const marco = ativoItem?.querySelector<HTMLElement>(".trilha-logo");
    if (!lista || !marco) return;
    const r = marco.getBoundingClientRect();
    const fim = r.top + r.height / 2 - lista.getBoundingClientRect().top;
    lista.style.setProperty("--percurso", `${Math.max(0, fim - 36)}px`);
  };
  const ativar = (id: string) => {
    for (const p of picos) p.querySelector("[data-pico]")?.setAttribute("aria-pressed", String(p.dataset.id === id));
    for (const i of itens) {
      const era = i.classList.contains("ativo");
      i.classList.toggle("ativo", i.dataset.alvo === id);
      // reinicia o pulso do marco quando ele acaba de ficar ativo
      if (!era && i.dataset.alvo === id) { i.classList.remove("chegou"); void i.offsetWidth; i.classList.add("chegou"); }
    }
    const alvo = itens.find((i) => i.dataset.alvo === id);
    if (alvo?.classList.contains("extra") && !bloco.querySelector("[data-trilha]")?.classList.contains("aberta")) (bloco.querySelector("[data-mais]") as HTMLButtonElement | null)?.click();
    medir();
  };
  // Botão "Mais": mostra e esconde os cursos livres
  const trilha = bloco.querySelector<HTMLElement>("[data-trilha]");
  const mais = bloco.querySelector<HTMLButtonElement>("[data-mais]");
  if (trilha && mais) {
    trilha.classList.add("recolhivel");
    mais.addEventListener("click", () => {
      const aberta = trilha.classList.toggle("aberta");
      mais.setAttribute("aria-expanded", String(aberta));
      mais.setAttribute("aria-label", (aberta ? mais.dataset.rotuloMenos : mais.dataset.rotuloMais) ?? "");
      requestAnimationFrame(medir);
    });
  }
  requestAnimationFrame(medir);
  addEventListener("resize", medir);

  for (const p of picos) {
    p.querySelector("[data-pico]")?.addEventListener("click", () => ativar(p.dataset.id ?? ""));
  }
  // No celular a montanha fica escondida: os logos da lista deixam de ser botões que levam até ela.
  const celular = matchMedia("(max-width: 639px)");
  const botoesVer = [...bloco.querySelectorAll<HTMLButtonElement>("[data-ver]")];
  const ajustarCelular = () => {
    for (const b of botoesVer) {
      if (celular.matches) { b.tabIndex = -1; b.setAttribute("aria-hidden", "true"); }
      else { b.removeAttribute("tabindex"); b.removeAttribute("aria-hidden"); }
    }
  };
  ajustarCelular();
  celular.addEventListener("change", ajustarCelular);
  for (const b of botoesVer) {
    b.addEventListener("click", () => {
      if (celular.matches) return;
      const id = b.dataset.ver ?? "";
      ativar(id);
      const pico = picos.find((p) => p.dataset.id === id);
      if (pico) {
        rolagem.scrollIntoView({ behavior: "smooth", block: "center" });
        centralizar(pico);
      }
    });
  }

  const inicial = picos.find((p) => p.querySelector('[aria-pressed="true"]'));
  if (inicial) {
    ativar(inicial.dataset.id ?? "");
    if (rolagem.scrollWidth > rolagem.clientWidth) {
      const caixa = rolagem.getBoundingClientRect();
      const alvo = inicial.getBoundingClientRect();
      rolagem.scrollLeft += alvo.left - caixa.left - (caixa.width - alvo.width) / 2;
    }
  }
}
export {};

// Visualizador de certificados: imagem e PDF abrem numa janela dentro da página.
// Onde o navegador não mostra PDF embutido (a maioria dos celulares), aparece um botão para abrir o arquivo.
for (const visor of document.querySelectorAll<HTMLDialogElement>("[data-cert-visor]")) {
  const corpo = visor.querySelector<HTMLElement>("[data-cert-corpo]")!;
  const nome = visor.querySelector<HTMLElement>("[data-cert-nome]")!;
  const aba = visor.querySelector<HTMLAnchorElement>("[data-cert-aba]")!;
  const baixar = visor.querySelector<HTMLAnchorElement>("[data-cert-baixar]")!;
  const semVisor = visor.querySelector<HTMLTemplateElement>("[data-cert-sem-visor]")!;
  let origem: HTMLElement | null = null;

  const abrir = (url: string, tipo: string, titulo: string) => {
    nome.textContent = titulo;
    aba.href = url;
    baixar.href = url;
    corpo.replaceChildren();
    if (tipo === "imagem") {
      const img = document.createElement("img");
      img.src = url;
      img.alt = titulo;
      corpo.append(img);
    } else if (navigator.pdfViewerEnabled && !matchMedia("(pointer: coarse), (max-width: 767px)").matches) {
      const quadro = document.createElement("iframe");
      quadro.src = `${url}#view=FitH`;
      quadro.title = titulo;
      corpo.append(quadro);
    } else {
      const aviso = semVisor.content.cloneNode(true) as DocumentFragment;
      aviso.querySelector<HTMLAnchorElement>("[data-cert-pdf]")!.href = url;
      corpo.append(aviso);
    }
    visor.showModal();
  };

  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-cert-url]")) {
    b.addEventListener("click", () => {
      origem = b;
      abrir(b.dataset.certUrl ?? "", b.dataset.certTipo ?? "pdf", b.dataset.certTitulo ?? "");
    });
  }
  visor.querySelector("[data-cert-fechar]")?.addEventListener("click", () => visor.close());
  // Clique fora da janela fecha
  visor.addEventListener("click", (ev) => { if (ev.target === visor) visor.close(); });
  visor.addEventListener("close", () => { corpo.replaceChildren(); origem?.focus(); });
}

// Torna as montanhas intuitivas: um sinal varre os picos quando a seção aparece,
// a dica some depois do primeiro toque e as setas do teclado andam entre os picos.
for (const bloco of document.querySelectorAll<HTMLElement>(".trajetoria")) {
  const palco = bloco.querySelector<HTMLElement>(".trajetoria-palco");
  const dica = bloco.querySelector<HTMLElement>("[data-dica]");
  const cartoes = [...bloco.querySelectorAll<HTMLButtonElement>("[data-pico]")];
  if (!palco) continue;
  const usado = () => { bloco.classList.add("explorado"); try { localStorage.setItem("trilha-explorada", "1"); } catch {} };
  try { if (localStorage.getItem("trilha-explorada")) bloco.classList.add("explorado"); } catch {}
  for (const c of cartoes) c.addEventListener("click", usado);
  const obs = new IntersectionObserver((entradas) => {
    if (!entradas.some((e) => e.isIntersecting)) return;
    obs.disconnect();
    setTimeout(() => palco.classList.add("sondar"), 1800);
  }, { threshold: 0.4 });
  obs.observe(palco);
  // Setas esquerda e direita trocam de pico
  palco.addEventListener("keydown", (ev) => {
    if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
    const i = cartoes.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    ev.preventDefault();
    const prox = cartoes[(i + (ev.key === "ArrowRight" ? 1 : -1) + cartoes.length) % cartoes.length];
    prox.focus(); prox.click();
  });
  dica?.classList.add("pronta");
}

// Selos de concluído e em andamento: a dica aparece ao passar o mouse; no toque aparece e some sozinha
{
  const selos = [...document.querySelectorAll<HTMLElement>(".selo-ok[data-dica], .selo-andamento[data-dica]")];
  let tempoSelo: ReturnType<typeof setTimeout> | undefined;
  for (const s of selos) {
    s.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") s.classList.add("pairar"); });
    s.addEventListener("pointerleave", () => s.classList.remove("pairar"));
    s.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse") return;
      selos.forEach((o) => o.classList.remove("toca"));
      s.classList.add("toca");
      clearTimeout(tempoSelo);
      tempoSelo = setTimeout(() => { s.classList.remove("toca"); s.blur(); }, 1800);
    });
  }
}
