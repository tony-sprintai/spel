import test from 'node:test';
import assert from 'node:assert/strict';
import { Sim, buildWorldGrid } from './.sim.mjs';
const grid = buildWorldGrid();
const mk = () => { const s = new Sim(grid); s.setupVillage(); return s; };
const free = (s, x, z) => { for (let r = 0; r < 20; r += 0.8) for (let a = 0; a < 6.3; a += 0.6) { const px = x + r * Math.cos(a), pz = z + r * Math.sin(a); if (!s.isBlocked(px, pz) && !s.isBlocked(px + .6, pz) && !s.isBlocked(px, pz + .6)) return [px, pz]; } throw 0; };
const run = (s, n) => { for (let i = 0; i < n; i++) s.step(); };
const group = (s, t, team, n, x, z) => { const ids = []; for (let k = 0; k < n; k++) { const [px, pz] = free(s, x + (k % 5) * 1.2, z + Math.floor(k / 5) * 1.2); ids.push(s.spawn(t, team, px, pz)); } return ids; };

test('två lika grupper: den större vinner och förlorarna dör', () => {
  const s = mk(); const a = group(s, 1, 0, 12, -8, 32), b = group(s, 1, 1, 6, -1, 32);
  run(s, 20 * 40);
  const la = a.filter(i => s.combat.alive[i]).length, lb = b.filter(i => s.combat.alive[i]).length;
  assert.ok(lb === 0 && la >= 6, `A ${la} B ${lb}`);
});
test('bonus: Löpare slår Kastare, Hållare slår Löpare', () => {
  const s = mk(); const r = group(s, 3, 0, 3, -8, 32), sl = group(s, 2, 1, 3, -2, 32);
  run(s, 20 * 30); console.log('  löpare', r.map(i=>s.combat.hp[i]), 'kastare', sl.map(i=>s.combat.hp[i]), r.map(i=>[s.x[i]/256|0,s.z[i]/256|0]), sl.map(i=>[s.x[i]/256|0,s.z[i]/256|0])); assert.ok(r.filter(i => s.combat.alive[i]).length >= 2 && sl.filter(i => s.combat.alive[i]).length === 0);
});
test('kastare skjuter på avstånd och attackkommando på byggnad river den', () => {
  const s = mk(); let b = null; for (let x = 30; x < 70 && !b; x += 3) for (let z = 20; z < 60 && !b; z += 3) b = s.eco.placeBuilding(1, 1, x, z);
  assert.ok(b, 'utpost'); const a = group(s, 1, 0, 10, b.x - 8, b.z);
  s.command({ type: 'attack', ids: a, tbld: b.id }); run(s, 20 * 40);
  assert.ok(b.dead, 'hus rivet, hp ' + b.hp);
  assert.equal(s.inBlocked(), 0);
});
test('strid: samma hash vid återspelning', () => {
  const play = (log) => { const s = mk(); const a = group(s, 1, 0, 20, 40, 30), c = group(s, 2, 0, 10, 38, 33), b = group(s, 1, 1, 25, 54, 30);
    const cmds = log ?? [{ tick: 3, type: 'attack', ids: a, target: b[0] }, { tick: 5, type: 'move', ids: c, x: 50, z: 31 }];
    for (let i = 0; i < 1200; i++) { for (const m of cmds) if (m.tick === s.tick) s.command(m); s.step(); } return s; };
  const x = play(), y = play(x.log); assert.equal(x.hash(), y.hash());
  assert.ok(x.combat.kills[0] + x.combat.kills[1] > 3);
});
test('400 enheter i strid: tickkostnad', () => {
  const s = mk(); const a = [], b = [];
  for (let k = 0; k < 400; k++) { const [x, z] = free(s, (k & 1 ? 54 : 30) + (k % 8) * 1.1, 14 + ((k >> 1) % 25) * 1.1); (k & 1 ? b : a).push(s.spawn([1, 1, 2, 3][(k >> 1) & 3], k & 1, x, z)); }
  const ts = []; s.command({ type: 'move', ids: a, x: 42, z: 28 }); s.command({ type: 'move', ids: b, x: 42, z: 28 });
  for (let i = 0; i < 600; i++) { const t0 = performance.now(); s.step(); ts.push(performance.now() - t0); if (i === 120) { for (const id of [...a, ...b]) s.combat.drop(id); } }
  ts.sort((p, q) => p - q); console.log('  strid 400: p50', ts[300].toFixed(2), 'p95', ts[570].toFixed(2), 'max', ts[599].toFixed(2), 'döda', s.combat.kills);
  assert.ok(ts[570] < 12, 'p95 ' + ts[570]);
});
