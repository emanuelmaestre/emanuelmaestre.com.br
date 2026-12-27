// Entrada das certificações: a subida da cordilheira e o encaixe das peças.

const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Cordilheira: posiciona os pinos na crista e solta a subida quando ela aparece.
const monte = document.querySelector<HTMLElement>("[data-monte]");
if (monte) {
  monte.querySelectorAll<HTMLElement>(".pino").forEach((p, i) => {
    p.style.setProperty("--x", p.dataset.x ?? "0");
    p.style.setProperty("--y", p.dataset.y ?? "0");
    p.style.setProperty("--n", p.dataset.andar ?? "0");
    p.style.setProperty("--i", String(i));
    // Os logos chegam antes da subida; no celular a montanha não existe e eles nem são baixados.
    const logo = p.querySelector("img");
    if (logo && matchMedia("(width >= 940px)").matches) logo.loading = "eager";
  });
  if (!calmo) {
    monte.classList.add("espera");
    const ve = new IntersectionObserver((avisos) => {
      if (!avisos.some((a) => a.isIntersecting)) return;
      ve.disconnect();
      monte.classList.replace("espera", "sobe");
    }, { threshold: 0.45 });
    ve.observe(monte);
  }
}

const face = document.querySelector<HTMLElement>("[data-certificacoes] .face");
if (face) {
  const pecas = [...face.querySelectorAll<HTMLElement>(".peca")];
  if (!calmo && matchMedia("(min-width: 1000px)").matches) {
    // Cada peça parte para fora do centro da face e volta ao lugar.
    pecas.forEach((p, i) => {
      const cx = (i % 3) - 1, cy = Math.floor(i / 3) - 1;
      p.style.setProperty("--dx", `${cx * 70}px`);
      p.style.setProperty("--dy", `${cy * 50 + 30}px`);
      p.style.setProperty("--giro", `${cx * 5 + cy * 2}deg`);
      p.style.setProperty("--espera", `${(Math.abs(cx) + Math.abs(cy)) * 90}ms`);
    });
    face.classList.add("solta");
    const ve = new IntersectionObserver((avisos) => {
      if (!avisos.some((a) => a.isIntersecting)) return;
      ve.disconnect();
      face.classList.add("encaixa");
      face.classList.remove("solta");
      setTimeout(() => face.classList.remove("encaixa"), 1300);
    }, { threshold: 0.12 });
    ve.observe(face);
  }
}
export {};
