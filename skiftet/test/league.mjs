// npm run league > league.csv  (efter testbygget kan även node test/league.mjs köras direkt)
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { Ai, Sim, FOLK, PERSONAS, LEVELS, makeCfg, reseed, resetScatter, buildWorldGrid } from './.sim.mjs';
const seeds = [7, 42, 123, 58, 91, 2500, 100, 41000];
if (isMainThread) {
  console.log('Frö;Nivå;Personlighet;Sida 0;Sida 1;Vinnarsida;Tick;Avgörande;Skiften');
  const results = await Promise.all(LEVELS.map((_, level) => new Promise((resolve, reject) => {
    const w = new Worker(new URL(import.meta.url), { workerData: level });
    w.on('message', resolve);
    w.on('error', reject);
    w.on('exit', code => { if (code) reject(new Error('Avbruten simulering ' + level)); });
  })));
  for (const lines of results) console.log(lines.join('\n'));
} else {
  const level = workerData, lines = [];
  for (const [j, seed] of seeds.entries()) {
    const id = reseed(seed);
    resetScatter();
    const grid = buildWorldGrid(), persona = (j + level) % PERSONAS.length;
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
      const s = new Sim(grid);
      s.setupMatch();
      s.folk = [a, b];
      s.ais = [0, 1].map(t => new Ai(s, t, makeCfg(level, persona)));
      while (s.winner < 0 && s.tick < 25 * 1200) { s.step(); s.eco.events.length = 0; }
      lines.push([id, LEVELS[level].name, PERSONAS[persona], FOLK[a].name, FOLK[b].name, s.winner, s.tick, s.reason, s.skifte.stage].join(';'));
    }
    console.error(LEVELS[level].name, id, lines.length);
  }
  parentPort.postMessage(lines);
}
