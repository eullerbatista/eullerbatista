// Gera os cards de estatística do README (assets/stats.svg e assets/linguagens.svg).
// Usa o login do gh CLI; nenhum token fica no arquivo. Rode: node scripts/cards.mjs
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const consulta = `{
  viewer {
    login createdAt
    repositories(ownerAffiliations: OWNER, first: 100, isFork: false) {
      totalCount
      nodes { isPrivate languages(first: 10, orderBy: {field: SIZE, direction: DESC}) { edges { size node { name color } } } }
    }
    contributionsCollection { contributionCalendar { totalContributions } totalCommitContributions totalPullRequestContributions }
  }
}`;
const dados = JSON.parse(execFileSync("gh", ["api", "graphql", "-f", `query=${consulta}`], { encoding: "utf8" })).data.viewer;

const linguagens = {};
for (const repo of dados.repositories.nodes.filter((r) => !r.isPrivate))
  for (const { size, node } of repo.languages.edges) {
    linguagens[node.name] ??= { bytes: 0, cor: node.color || "#8b949e" };
    linguagens[node.name].bytes += size;
  }
const total = Object.values(linguagens).reduce((s, l) => s + l.bytes, 0);
const top = Object.entries(linguagens).sort((a, b) => b[1].bytes - a[1].bytes).slice(0, 6);

const fonte = `font-family="Segoe UI, Helvetica, Arial, sans-serif"`;
const moldura = (alt, conteudo) => `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="200" viewBox="0 0 440 200">
  <rect x="0.5" y="0.5" width="439" height="199" rx="12" fill="#0d1117" stroke="#30363d"/>
  <text x="24" y="38" ${fonte} font-size="17" font-weight="600" fill="#58a6ff">${alt}</text>
${conteudo}
</svg>
`;

const c = dados.contributionsCollection;
const linhas = [
  ["Contribuições no último ano", c.contributionCalendar.totalContributions],
  ["Commits no último ano", c.totalCommitContributions],
  ["Repositórios (públicos e privados)", dados.repositories.totalCount],
  ["No GitHub desde", new Date(dados.createdAt).getFullYear()],
];
writeFileSync("assets/stats.svg", moldura("Atividade no GitHub", linhas.map(([rotulo, valor], i) =>
  `  <text x="24" y="${78 + i * 32}" ${fonte} font-size="15" fill="#c9d1d9">${rotulo}</text>
  <text x="416" y="${78 + i * 32}" ${fonte} font-size="15" font-weight="700" fill="#f0f6fc" text-anchor="end">${valor}</text>`).join("\n")));

let x = 24;
const barra = top.map(([, l]) => {
  const w = Math.max(2, (l.bytes / total) * 392);
  const r = `  <rect x="${x.toFixed(1)}" y="56" width="${w.toFixed(1)}" height="10" fill="${l.cor}"/>`;
  x += w;
  return r;
}).join("\n");
const legenda = top.map(([nome, l], i) => {
  const lx = 24 + (i % 2) * 200, ly = 98 + Math.floor(i / 2) * 32;
  return `  <circle cx="${lx + 6}" cy="${ly - 5}" r="6" fill="${l.cor}"/>
  <text x="${lx + 20}" y="${ly}" ${fonte} font-size="15" fill="#c9d1d9">${nome} <tspan fill="#8b949e">${((l.bytes / total) * 100).toFixed(1)}%</tspan></text>`;
}).join("\n");
writeFileSync("assets/linguagens.svg", moldura("Linguagens nos repositórios públicos", `  <clipPath id="b"><rect x="24" y="56" width="392" height="10" rx="5"/></clipPath>
  <g clip-path="url(#b)">
${barra}
  </g>
${legenda}`));

console.log(linhas.map((l) => l.join(": ")).join("\n"));
console.log(top.map(([n, l]) => `${n} ${((l.bytes / total) * 100).toFixed(1)}%`).join(", "));
