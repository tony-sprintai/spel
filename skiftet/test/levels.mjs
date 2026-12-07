// Nivåtest: vinner högre nivå mot lägre? Skriver andel vunna av den högre nivån per folk. Användning: node test/levels.mjs <folk> [flera folk...]
import { Sim, buildWorldGrid, Ai, LEVELS } from './.sim.mjs';
const grid = buildWorldGrid(); let won = 0, n = 0, draws = 0, len = 0; const pw = {};
for (const fa of process.argv.slice(2).map(Number)) for (const [hi, lo] of [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2]]) for (const side of [0, 1]) {
  const s = new Sim(grid); s.folk = [fa, fa]; s.setupMatch(); const l = side ? [lo, hi] : [hi, lo]; s.ais.push(new Ai(s, 0, LEVELS[l[0]]), new Ai(s, 1, LEVELS[l[1]]));
  let i = 0; for (; i < 20 * 60 * 25 && s.winner < 0; i++) s.step(); n++; len += i / 1200; if (s.winner < 0) draws++; else if (l[s.winner] === hi) { won++; pw[hi + 'v' + lo] = (pw[hi + 'v' + lo] ?? 0) + 1; }
}
console.log(JSON.stringify(pw)); console.log(`folk ${process.argv.slice(2)}: högre nivå vann ${won} av ${n}, oavgjort ${draws}, snittlängd ${(len / n).toFixed(1)} min`);
