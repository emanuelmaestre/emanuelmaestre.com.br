// Servidor estático mínimo para a pasta do build, usado pelo gerador de PDF.
import { createServer, type Server } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const TIPOS: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
};

export async function servir(pasta: string): Promise<{ url: string; fechar: () => Promise<void> }> {
  const servidor: Server = createServer(async (req, res) => {
    try {
      const caminho = normalize(decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname)).replace(/^([/\\])+/, "");
      let arquivo = join(pasta, caminho);
      if (!arquivo.startsWith(pasta)) throw new Error("fora da pasta");
      if ((await stat(arquivo).catch(() => null))?.isDirectory()) arquivo = join(arquivo, "index.html");
      const corpo = await readFile(arquivo);
      res.writeHead(200, { "content-type": TIPOS[extname(arquivo)] ?? "application/octet-stream" });
      res.end(corpo);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise<void>((ok) => servidor.listen(0, "127.0.0.1", ok));
  const endereco = servidor.address();
  const porta = typeof endereco === "object" && endereco ? endereco.port : 0;
  return { url: `http://127.0.0.1:${porta}`, fechar: () => new Promise((ok) => servidor.close(() => ok())) };
}
