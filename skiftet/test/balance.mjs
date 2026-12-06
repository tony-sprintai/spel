// Balans: dator mot dator, alla folkpar, flera partier per par. Skriver tabell med vinstprocent och partilängd.
import { Sim, buildWorldGrid, Ai, makeCfg } from './.sim.mjs';
import { writeFileSync } from 'node:fs';
const grid = buildWorldGrid(); const level = +(process.argv[2] ?? 1), N = +(process.argv[3] ?? 4), cap = +(process.argv[4] ?? 25);
const names = ['A Palats', 'B Stäpp', 'C Hamn', 'D Hav'];
const wins = Array.from({ length: 4 }, () => Array(4).fill(0)), games = Array.from({ length: 4 }, () => Array(4).fill(0)), len = [], draws = { n: 0 };
const folkW = [0, 0, 0, 0], folkG = [0, 0, 0, 0]; const persW = [0, 0], persG = [0, 0]; const rows = [];
for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let g = 0; g < N; g++) {
  const s = new Sim(grid); s.folk = [a, b]; s.setupMatch(); const pa = g % 2, pb = (g >> 1) % 2;
  s.ais.push(new Ai(s, 0, makeCfg(level, pa), g), new Ai(s, 1, makeCfg(level, pb), g + 3));
  let i = 0; for (; i < 20 * 60 * cap && s.winner < 0; i++) s.step();
  games[a][b]++; len.push(i / 1200); folkG[a]++; folkG[b]++; persG[pa]++; persG[pb]++;
  if (s.winner < 0) draws.n++; else { const w = s.winner === 0 ? a : b; wins[a][b] += s.winner === 0 ? 1 : 0; folkW[w] += 1; persW[s.winner === 0 ? pa : pb]++; }
  rows.push(`${names[a]} vs ${names[b]} p${pa}${pb}: ${s.winner < 0 ? 'ingen' : s.winner === 0 ? 'A-sidan' : 'B-sidan'} ${(i / 1200).toFixed(1)} min`);
}
const avg = len.reduce((x, y) => x + y, 0) / len.length, max = Math.max(...len);
let out = `Nivå ${level}, ${N} partier per ordnat par (${4 * 4 * N} partier), tak ${cap} min\n\nFolk | vinstprocent (av alla partier de spelade)\n`;
for (let f = 0; f < 4; f++) out += `${names[f]} | ${(100 * folkW[f] / folkG[f]).toFixed(0)} %\n`;
out += `\nPersonlighet: Vargen ${(100 * persW[0] / persG[0]).toFixed(0)} %, Bonden ${(100 * persW[1] / persG[1]).toFixed(0)} %\n`;
out += `Partilängd: snitt ${avg.toFixed(1)} min, längst ${max.toFixed(1)} min, utan avgörande ${draws.n} av ${len.length}\n\nPar (rad = folk på sida 1, kolumn = sida 2), andel vunna av sida 1:\n      ` + names.map(n => n.padEnd(9)).join('') + '\n';
for (let a = 0; a < 4; a++) out += names[a].padEnd(9) + wins[a].map((w, b) => `${(100 * w / games[a][b]).toFixed(0)}%`.padEnd(9)).join('') + '\n';
console.log(out); writeFileSync(process.argv[5] ?? '/tmp/balans.txt', out + '\n' + rows.join('\n'));
