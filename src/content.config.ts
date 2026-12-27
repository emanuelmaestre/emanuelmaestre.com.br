import { defineCollection } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

// Texto nas duas línguas
const bi = z.object({ pt: z.string(), en: z.string() });

// Certificado de um curso: link de validação, PDF ou imagem.
// PDF e imagem ficam em public/certificados/ e nunca são o original com CPF, RG ou data de nascimento.
const certificado = z.object({
  tipo: z.enum(["link", "pdf", "imagem"]),
  url: z.string(),
});

// Seus dados: um arquivo por seção em src/content/perfil/. Fonte única para Home, Sobre, Currículo e PDF.
const formacao = defineCollection({
  loader: file("src/content/perfil/formacao.yaml"),
  schema: z.object({
    ordem: z.number(),
    curso: bi,
    nivel: z.enum(["graduacao", "pos"]).default("pos"),
    instituicao: z.string(),
    // Arquivo SVG oficial em public/logos/, quando houver
    logo: z.string().optional(),
    detalhe: bi.optional(),
    periodo: bi,
    resumo: bi,
    nota: bi.optional(),
    atual: z.boolean().default(false),
    certificado: certificado.optional(),
  }),
});

const experiencia = defineCollection({
  loader: file("src/content/perfil/experiencia.yaml"),
  schema: z.object({
    ordem: z.number(),
    cargo: bi,
    empresa: z.string(),
    logo: z.string().optional(),
    periodo: bi,
    atual: z.boolean().default(false),
    sintese: bi.optional(),
  }),
});

// Casos da carreira em antes e depois, ligados a um cargo de experiencia.yaml
const casos = defineCollection({
  loader: file("src/content/perfil/casos.yaml"),
  schema: z.object({
    cargo: z.string(),
    ordem: z.number(),
    area: bi,
    titulo: bi,
    // Unidade dos valores, quando são números
    unidade: bi.optional(),
    // Só quando a unidade do depois é outra
    unidadeDepois: bi.optional(),
    antes: bi,
    depois: bi,
    // Situação, Tarefa, Ação e Resultado, na página de casos
    star: z.object({ s: bi, t: bi, a: bi, r: bi }),
    // Como a conta foi feita, quando o valor é estimado
    nota: bi.optional(),
  }),
});

const cursos = defineCollection({
  loader: file("src/content/perfil/cursos.yaml"),
  schema: z.object({
    ordem: z.number(),
    tipo: z.enum(["curso", "idioma"]).optional(),
    nome: bi,
    instituicao: z.string(),
    logo: z.string().optional(),
    periodo: bi,
    certificado: certificado.optional(),
  }),
});

const certificados = defineCollection({
  loader: file("src/content/perfil/certificados.yaml"),
  schema: z.object({
    ordem: z.number(),
    nome: bi,
    detalhe: bi,
    ano: z.string(),
    // Link oficial de validação. Os certificados originais não vão ao ar.
    validacao: z.string(),
  }),
});

const idiomas = defineCollection({
  loader: file("src/content/perfil/idiomas.yaml"),
  schema: z.object({
    ordem: z.number(),
    nome: bi,
    nivel: bi,
  }),
});

const habilidades = defineCollection({
  loader: file("src/content/perfil/habilidades.yaml"),
  schema: z.object({
    ordem: z.number(),
    grupo: bi,
    itens: z.array(bi.extend({ href: z.string().optional() })),
  }),
});

// Projetos: um arquivo por idioma, com o mesmo nome nas duas pastas. Não há página por projeto:
// o cartão leva direto ao site publicado ou ao código.
const projetos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projetos" }),
  schema: z.object({
    titulo: z.string(),
    tituloQuebra: z.string().optional(),
    tipo: z.enum(["academico", "pessoal", "open-source", "cliente"]),
    ano: z.string(),
    resumo: z.string(),
    tecnologias: z.array(z.string()),
    links: z.object({ repositorio: z.url().optional(), site: z.url().optional(), video: z.url().optional() }).default({}),
    capturas: z.object({ claro: z.string(), escuro: z.string() }).optional(),
    fatos: z.array(z.object({ valor: z.string(), rotulo: z.string() })).optional(),
    destaque: z.boolean().default(false),
    ordem: z.number().default(100),
    rascunho: z.boolean().default(false),
  }),
});

export const collections = { formacao, experiencia, casos, cursos, certificados, idiomas, habilidades, projetos };
