// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import checarPendente from "./integracoes/checar-pendente.ts";

export default defineConfig({
  site: "https://emanuelmaestre.com.br",
  i18n: {
    locales: ["pt-br", "en"],
    defaultLocale: "pt-br",
    routing: { prefixDefaultLocale: false },
  },
  fonts: [
    {
      name: "Anton",
      cssVariable: "--f-anton",
      provider: fontProviders.google(),
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Impact", "sans-serif"],
    },
    {
      name: "Geist",
      cssVariable: "--f-geist",
      provider: fontProviders.google(),
      weights: [400, 500, 600],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      name: "Geist Mono",
      cssVariable: "--f-geist-mono",
      provider: fontProviders.google(),
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-monospace", "monospace"],
    },
  ],
  env: {
    schema: {
      // Número do WhatsApp só com dígitos, no formato internacional. Nunca vai para o repositório.
      TELEFONE_CONTATO: envField.string({ context: "server", access: "secret", optional: true }),
      PUBLIC_UMAMI_ID: envField.string({ context: "client", access: "public", optional: true }),
    },
  },
  integrations: [
    sitemap({ filter: (pagina) => !pagina.includes("/404") }),
    checarPendente(),
  ],
});
