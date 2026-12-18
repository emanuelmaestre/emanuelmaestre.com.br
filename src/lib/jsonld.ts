import { PERFIS } from "./perfil";
import { EMAIL } from "./contato";

const SITE = "https://emanuelmaestre.com.br";

export const pessoa = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE}/#pessoa`,
  name: "Emanuel Maestre",
  url: `${SITE}/`,
  email: `mailto:${EMAIL}`,
  address: { "@type": "PostalAddress", addressLocality: "Ribeirão Preto", addressRegion: "SP", addressCountry: "BR" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Centro Universitário Estácio de Ribeirão Preto" },
    { "@type": "CollegeOrUniversity", name: "Faculdade de Tecnologia Rocketseat" },
  ],
  knowsAbout: ["Inteligência artificial generativa", "Agentes de IA", "Automação de processos", "Análise de dados"],
  sameAs: [PERFIS.github, PERFIS.linkedin, PERFIS.leetcode],
};

export const site = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Emanuel Maestre",
  url: `${SITE}/`,
  inLanguage: ["pt-BR", "en"],
  author: { "@id": `${SITE}/#pessoa` },
};

export const paginaPerfil = (url: string) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE}${url}`,
  mainEntity: { "@id": `${SITE}/#pessoa` },
});
