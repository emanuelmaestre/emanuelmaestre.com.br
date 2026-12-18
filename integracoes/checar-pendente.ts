import type { AstroIntegration } from "astro";
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { acharPendentes } from "../src/lib/pendente.ts";

// Procura [PENDENTE] no HTML gerado. Com SITE_PRODUCAO=1 o build falha;
// fora disso, só avisa (o marcador aparece na página, como nos wireframes).
export default function checarPendente(): AstroIntegration {
  return {
    name: "checar-pendente",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const raiz = fileURLToPath(dir);
        const arquivos = (await readdir(raiz, { recursive: true }))
          .filter((a) => a.endsWith(".html"))
          .map((a) => join(raiz, a));
        // Agrupa por marcador: cada pendência aparece uma vez, com as páginas onde está
        const achados = new Map<string, string[]>();
        for (const arquivo of arquivos) {
          const html = await readFile(arquivo, "utf-8");
          const pagina = "/" + relative(raiz, arquivo).replace(/\\/g, "/").replace(/index\.html$/, "");
          for (const trecho of acharPendentes(html)) {
            achados.set(trecho, [...(achados.get(trecho) ?? []), pagina]);
          }
        }
        if (achados.size === 0) {
          logger.info("Nenhum [PENDENTE] no site.");
          return;
        }
        const lista = [...achados].map(([trecho, paginas]) => `${trecho} em ${paginas.length} página(s): ${paginas.sort().join(", ")}`).join("\n  ");
        if (process.env.SITE_PRODUCAO === "1") {
          throw new Error(`O site de produção tem dados pendentes:\n  ${lista}`);
        }
        logger.warn(`Dados pendentes (bloqueiam a publicação):\n  ${lista}`);
      },
    },
  };
}
