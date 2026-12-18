// Gera os PDFs do currículo a partir das páginas /curriculo/ e /en/resume/ do build.
// O telefone vem de TELEFONE_CONTATO e só entra no PDF. Rode depois de "astro build".
import { chromium } from "@playwright/test";
import { access } from "node:fs/promises";
import { join, resolve } from "node:path";
import { servir } from "./servidor.ts";
import { formatarTelefone } from "../src/lib/telefone.ts";

const DIST = resolve("dist");
const PDFS = [
  { pagina: "/curriculo/", arquivo: "Emanuel-Maestre-Curriculo.pdf", rotulo: "Telefone e WhatsApp" },
  { pagina: "/en/resume/", arquivo: "Emanuel-Maestre-Resume.pdf", rotulo: "Phone and WhatsApp" },
];

await access(join(DIST, "curriculo", "index.html")).catch(() => {
  throw new Error('Build não encontrado. Rode "pnpm build" antes.');
});

const telefone = process.env.TELEFONE_CONTATO?.trim();
if (!telefone) {
  if (process.env.SITE_PRODUCAO === "1") throw new Error("TELEFONE_CONTATO é obrigatória no build de produção.");
  console.warn("Aviso: sem TELEFONE_CONTATO, o PDF sai sem telefone.");
}

const { url, fechar } = await servir(DIST);
// No CI usa o Chromium do Playwright; no Windows local, o Edge já instalado.
// Local usa o Edge do Windows. No CI e no build da Cloudflare usa o Chromium do Playwright,
// instalado na hora se ainda não existir.
const abrir = () => chromium.launch(process.env.CI || process.platform !== "win32" ? {} : { channel: "msedge" });
let navegador;
try {
  navegador = await abrir();
} catch {
  const { execSync } = await import("node:child_process");
  try {
    execSync("pnpm exec playwright install chromium", { stdio: "inherit" });
    navegador = await abrir();
  } catch (erro) {
    if (process.env.SITE_PRODUCAO === "1") throw erro;
    console.warn("Aviso: sem navegador para gerar os PDFs do currículo neste build.");
    process.exit(0);
  }
}
try {
  const pagina = await navegador.newPage({ colorScheme: "light" });
  for (const pdf of PDFS) {
    await pagina.goto(url + pdf.pagina, { waitUntil: "networkidle" });
    await pagina.emulateMedia({ media: "print", colorScheme: "light" });
    if (telefone) {
      await pagina.evaluate(
        ({ texto, rotulo }) => {
          const li = document.querySelector<HTMLElement>("[data-telefone]");
          if (!li) throw new Error("Linha do telefone não encontrada no currículo.");
          li.hidden = false;
          li.setAttribute("aria-label", rotulo);
          li.textContent = texto;
        },
        { texto: formatarTelefone(telefone), rotulo: pdf.rotulo },
      );
    }
    const texto = await pagina.locator(".cv").innerText();
    if (texto.includes("[PENDENTE") && process.env.SITE_PRODUCAO === "1") {
      throw new Error(`O PDF ${pdf.arquivo} tem dados pendentes.`);
    }
    await pagina.pdf({ path: join(DIST, pdf.arquivo), format: "A4", printBackground: true, preferCSSPageSize: true });
    console.log(`PDF gerado: ${pdf.arquivo}`);
  }
} finally {
  await navegador.close();
  await fechar();
}
