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
      name: "Cal Sans",
      cssVariable: "--f-cal-sans",
      provider: fontProviders.google(),
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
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
  // O site não tem blocos de código, e o Shiki usa estilos inline que a CSP barra
  markdown: { syntaxHighlight: false },
  // CSP em meta tag com hash de cada script e estilo do próprio site.
  // De fora, só o script do Umami.
  security: {
    csp: {
      scriptDirective: { resources: ["'self'", "https://cloud.umami.is"] },
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://cloud.umami.is https://api-gateway.umami.dev",
        "base-uri 'self'",
        "form-action 'none'",
      ],
    },
  },
  integrations: [
    sitemap({ filter: (pagina) => !pagina.includes("/404") }),
    checarPendente(),
  ],
});
