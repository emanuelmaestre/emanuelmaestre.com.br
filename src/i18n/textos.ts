import type { Idioma } from "./rotas";

/** Texto nas duas línguas. A tipagem obriga as duas a existirem. */
export type Bilingue = { pt: string; en: string };

export const t = (texto: Bilingue, idioma: Idioma): string => texto[idioma];

const textos = {
  pular: { pt: "Pular para o conteúdo", en: "Skip to content" },
  menuPrincipal: { pt: "Principal", en: "Main" },
  menuInicio: { pt: "Início", en: "Home" },
  menuProjetos: { pt: "Projetos", en: "Projects" },
  menuSobre: { pt: "Sobre", en: "About" },
  menuCurriculo: { pt: "Currículo", en: "Resume" },
  menuContato: { pt: "Contato", en: "Contact" },
  abrirMenu: { pt: "Abrir menu", en: "Open menu" },
  fecharMenu: { pt: "Fechar menu", en: "Close menu" },
  menu: { pt: "Menu", en: "Menu" },
  idioma: { pt: "Idioma", en: "Language" },
  mudarTema: { pt: "Mudar o tema", en: "Change theme" },
  temaClaro: { pt: "Mudar para o tema claro", en: "Switch to light theme" },
  temaEscuro: { pt: "Mudar para o tema escuro", en: "Switch to dark theme" },
  perfis: { pt: "Perfis", en: "Profiles" },
  novaAba: { pt: "abre em nova aba", en: "opens in a new tab" },
  email: { pt: "E-mail", en: "Email" },
  slogan1: { pt: "Seu problema,", en: "Your problem," },
  slogan2: { pt: "meu código.", en: "my code." },
  sloganInteiro: { pt: "Seu problema, meu código.", en: "Your problem, my code." },
  linhaDescritiva1: { pt: "Engenheiro da Computação", en: "Computer Engineer" },
  linhaDescritiva2: { pt: "IA e Automação · Dados", en: "AI & Automation · Data" },
  baixarCurriculo: { pt: "Baixar currículo", en: "Download resume" },
  verProjetos: { pt: "Ver projetos", en: "See projects" },
  emResumo: { pt: "Em resumo", en: "At a glance" },
  chamarWhatsapp: { pt: "Chamar no WhatsApp", en: "Message on WhatsApp" },
  enviarEmail: { pt: "Enviar e-mail", en: "Send an email" },
  copiar: { pt: "Copiar", en: "Copy" },
  copiado: { pt: "E-mail copiado.", en: "Email copied." },
  naoCopiou: {
    pt: "Não deu para copiar. O endereço ficou selecionado: use Ctrl+C ou segure para copiar.",
    en: "Couldn't copy. The address is selected: press Ctrl+C or long-press to copy.",
  },
  semAppEmail: {
    pt: "Nenhum app de e-mail abriu? Escreva pelo navegador:",
    en: "No email app opened? Write from your browser:",
  },
  assuntoEmail: { pt: "Contato pelo portfólio", en: "Contact from your portfolio" },
  mensagemWhatsapp: {
    pt: "Olá, Emanuel. Vi seu portfólio e gostaria de conversar.",
    en: "Hi Emanuel, I saw your portfolio and would like to talk.",
  },
  vamosConversar: { pt: "Vamos conversar?", en: "Let's talk" },
  convite: {
    pt: "Para vagas, projetos ou uma conversa, me chame no WhatsApp ou mande um e-mail.",
    en: "For jobs, projects or just a chat, message me on WhatsApp or send an email.",
  },
  tambemEstouAqui: { pt: "Também estou aqui", en: "You can also find me here" },
  rodapeContato: { pt: "Contato", en: "Contact" },
  rodapePerfis: { pt: "Perfis", en: "Profiles" },
  rodapeSite: { pt: "Site", en: "Site" },
  rodape: { pt: "Rodapé", en: "Footer" },
  privacidade: { pt: "Privacidade", en: "Privacy" },
  codigoDoSite: { pt: "Código deste site", en: "Source code of this site" },
  cidade: { pt: "Ribeirão Preto, SP, Brasil", en: "Ribeirão Preto, SP, Brazil" },
} satisfies Record<string, Bilingue>;

export type ChaveTexto = keyof typeof textos;

/** Texto de interface no idioma pedido. */
export const tx = (chave: ChaveTexto, idioma: Idioma): string => textos[chave][idioma];

/** Textos próprios de uma página: o objeto em inglês precisa ter o mesmo formato do português. */
export const porIdioma = <T,>(textos: { pt: T; en: NoInfer<T> }, idioma: Idioma): T => textos[idioma];
