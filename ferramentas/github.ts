// Atualiza src/dados/github.json com o calendário público de contribuições do GitHub.
// Roda antes do build. Sem GITHUB_TOKEN, mantém o arquivo que já está no repositório.
import { writeFileSync } from "node:fs";

const USUARIO = "emanuelmaestre";
const token = process.env.GITHUB_TOKEN;

if (!token) {
  console.log("GitHub: sem GITHUB_TOKEN, usando os dados salvos no repositório.");
} else {
  const query = `query { user(login: "${USUARIO}") { contributionsCollection { contributionCalendar {
    totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }`;
  try {
    const r = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "portfolio-build" },
      body: JSON.stringify({ query }),
    });
    const json = await r.json();
    const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!r.ok || !cal) throw new Error(`resposta inesperada (${r.status})`);
    writeFileSync(new URL("../src/dados/github.json", import.meta.url), JSON.stringify({ atualizado: new Date().toISOString().slice(0, 10), ...cal }));
    console.log(`GitHub: ${cal.totalContributions} contribuições atualizadas.`);
  } catch (e) {
    console.warn(`Aviso: não deu para atualizar o GitHub (${(e as Error).message}); usando os dados salvos.`);
  }
}
