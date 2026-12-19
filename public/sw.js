// Service worker do site: quando a internet cai, mostra a página com o minijogo em vez do erro do navegador.
// Não guarda dados de ninguém; só copia a página 404 e os arquivos dela.
const CACHE = "offline-v1";
const PAGINA = "/404.html";

self.addEventListener("install", (evento) => {
  evento.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const resposta = await fetch(PAGINA, { cache: "reload" });
    const html = await resposta.clone().text();
    await cache.put(PAGINA, resposta);
    // Também guarda o CSS, o JavaScript e as fontes usados pela página
    const arquivos = [...new Set([...html.matchAll(/(?:href|src)="(\/_astro\/[^"]+|\/fontes\/[^"]+)"/g)].map((m) => m[1]))];
    await Promise.all(arquivos.map((u) => cache.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil((async () => {
    for (const nome of await caches.keys()) if (nome !== CACHE) await caches.delete(nome);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (evento) => {
  const { request } = evento;
  if (request.method !== "GET") return;
  if (request.mode === "navigate") {
    evento.respondWith(fetch(request).catch(async () => (await caches.match(PAGINA)) || Response.error()));
    return;
  }
  // Arquivos da página offline: tenta a rede e, sem ela, usa a cópia
  if (new URL(request.url).origin === location.origin) {
    evento.respondWith(fetch(request).catch(async () => (await caches.match(request)) || Response.error()));
  }
});
