// Gera as imagens de compartilhamento (1200 x 630) em public/, uma por idioma.
// Rode só quando o texto mudar: "pnpm og". As imagens ficam no repositório.
import { chromium } from "@playwright/test";

const TEXTOS = {
  pt: { linha: "Engenheiro da Computação · IA e Automação · Dados", entrada: "Seu problema,", saida: "meu código." },
  en: { linha: "Computer Engineer · AI & Automation · Data", entrada: "Your problem,", saida: "my code." },
};

const onda = (() => {
  // Ruído à esquerda que passa pelo filtro e sai como sinal limpo à direita, como na Home
  let semente = 7;
  const aleatorio = () => ((semente = (semente * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const pontos: string[] = [];
  for (let x = 0; x <= 520; x += 4) {
    const k = x < 230 ? 1 - x / 230 : 0;
    const limpo = Math.sin((x / 520) * Math.PI * 2 * 2.5) * 32;
    pontos.push(`${x} ${(60 - limpo * (1 - k * 0.7) - aleatorio() * 34 * k).toFixed(1)}`);
  }
  return "M" + pontos.join(" L");
})();

const html = (t: (typeof TEXTOS)["pt"]) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Geist:wght@400;500&family=Geist+Mono&display=block" rel="stylesheet">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; background: #171A21; color: #F5F7FA; font-family: Geist, sans-serif; padding: 72px 80px; display: flex; flex-direction: column; justify-content: space-between; }
  h1 { font: 400 128px/0.92 Anton, sans-serif; text-transform: uppercase; letter-spacing: 0.005em; }
  .linha { margin-top: 20px; font-size: 30px; color: #A8B0BE; }
  .sinal { display: grid; grid-template-columns: max-content 1fr max-content; align-items: center; gap: 28px; font: 400 56px/1 Anton, sans-serif; text-transform: uppercase; }
  .sinal span:first-child { color: #A8B0BE; }
  svg { width: 100%; height: 120px; }
  .rodape { font: 24px "Geist Mono", monospace; color: #A8B0BE; }
</style></head><body>
  <div><h1>Emanuel Maestre</h1><p class="linha">${t.linha}</p></div>
  <div class="sinal"><span>${t.entrada}</span>
    <svg viewBox="0 0 530 120" preserveAspectRatio="none"><defs><linearGradient id="g" x2="1"><stop offset="0" stop-color="#A8B0BE"/><stop offset="0.45" stop-color="#7A96F0"/></linearGradient></defs><path d="${onda}" fill="none" stroke="url(#g)" stroke-width="4" stroke-linejoin="round"/><circle cx="520" cy="${(60 - Math.sin(Math.PI * 2 * 2.5) * 32).toFixed(1)}" r="8" fill="#22D3EE"/></svg>
    <span>${t.saida}</span></div>
  <p class="rodape">emanuelmaestre.com.br</p>
</body></html>`;

const navegador = await chromium.launch(process.env.CI ? {} : { channel: "msedge" });
try {
  const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
  for (const idioma of ["pt", "en"] as const) {
    await pagina.setContent(html(TEXTOS[idioma]), { waitUntil: "networkidle" });
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.screenshot({ path: `public/og-${idioma}.png` });
    console.log(`Imagem gerada: public/og-${idioma}.png`);
  }
} finally {
  await navegador.close();
}
