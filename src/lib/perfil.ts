import { getCollection, type CollectionEntry } from "astro:content";
import type { Idioma } from "../i18n/rotas";

type ComOrdem = "formacao" | "experiencia" | "casos" | "cursos" | "certificados" | "idiomas" | "habilidades";

/** Itens de uma seção do perfil, na ordem definida no YAML. */
export async function secao<C extends ComOrdem>(nome: C): Promise<(CollectionEntry<C>["data"] & { id: string })[]> {
  const itens = await getCollection(nome);
  return itens.map((i) => ({ ...i.data, id: i.id })).sort((a, b) => a.ordem - b.ordem);
}

/** Projetos publicados num idioma, na ordem definida. O slug é o nome do arquivo. */
export async function projetos(idioma: Idioma) {
  const todos = await getCollection("projetos", (p) => p.id.startsWith(`${idioma}/`) && !p.data.rascunho);
  return todos
    .map((p) => ({ ...p, slug: p.id.slice(idioma.length + 1) }))
    .sort((a, b) => a.data.ordem - b.data.ordem);
}

export const PERFIS = {
  github: "https://github.com/emanuelmaestre",
  linkedin: "https://www.linkedin.com/in/emanuel-maestre",
  leetcode: "https://leetcode.com/u/emanuelmaestre",
  codigo: "https://github.com/emanuelmaestre/emanuelmaestre.com.br",
} as const;

export const PDF = {
  pt: "/Emanuel-Maestre-Curriculo.pdf",
  en: "/Emanuel-Maestre-Resume.pdf",
} as const;

export const CURRICULO_ATUALIZADO = { pt: "18/12/2026", en: "December 18, 2026" } as const;
