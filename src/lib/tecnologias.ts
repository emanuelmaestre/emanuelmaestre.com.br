// Liga o nome de uma tecnologia ao logo dela no sprite (src/components/Icones.astro).
// Logos da biblioteca Simple Icons (CC0). Tecnologia sem logo aparece só com o nome.
const LOGOS: Record<string, string> = {
  python: "python",
  javascript: "javascript",
  java: "java",
  mysql: "mysql",
  git: "git",
  "git e github": "github",
  "git and github": "github",
  github: "github",
  astro: "astro",
  typescript: "typescript",
  vercel: "vercel",
  cloudflare: "cloudflare",
  umami: "umami",
  "prática no leetcode": "leetcode",
  "practice on leetcode": "leetcode",
  leetcode: "leetcode",
};

export function logoDe(nome: string): string | undefined {
  const chave = nome.trim().toLowerCase();
  if (LOGOS[chave]) return LOGOS[chave];
  if (chave.startsWith("css")) return "css";
  return undefined;
}

// Ícone de cada grupo de habilidades (desenhados para o site)
export const ICONE_GRUPO: Record<string, string> = {
  linguagens: "codigo",
  ia: "ia",
  dados: "dados",
  ferramentas: "ferramentas",
  algoritmos: "algoritmos",
};
