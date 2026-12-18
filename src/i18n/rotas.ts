export type Idioma = "pt" | "en";
export const IDIOMAS: Idioma[] = ["pt", "en"];

export const LANG_HTML: Record<Idioma, string> = { pt: "pt-BR", en: "en" };

/** Par de rotas de cada página. O Astro não traduz nomes de rota, então o mapa fica aqui. */
export const ROTAS = {
  inicio: { pt: "/", en: "/en/" },
  projetos: { pt: "/projetos/", en: "/en/projects/" },
  sobre: { pt: "/sobre/", en: "/en/about/" },
  curriculo: { pt: "/curriculo/", en: "/en/resume/" },
  contato: { pt: "/contato/", en: "/en/contact/" },
  privacidade: { pt: "/privacidade/", en: "/en/privacy/" },
} as const satisfies Record<string, Record<Idioma, string>>;

export type Pagina = keyof typeof ROTAS;

/** Endereço de uma página no idioma pedido. */
export function rota(pagina: Pagina, idioma: Idioma): string {
  return ROTAS[pagina][idioma];
}

export const outroIdioma = (idioma: Idioma): Idioma => (idioma === "pt" ? "en" : "pt");
