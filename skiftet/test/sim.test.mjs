import test from 'node:test';
import assert from 'node:assert/strict';
import { Sim, buildWorldGrid, emptyGrid, FX } from './.sim.mjs';

const grid = buildWorldGrid();
const free = (sim, x, z) => { for (let r = 0; r < 30; r += 0.7) for (let a = 0; a < 6.3; a += 0.5) { const px = x + r * Math.cos(a), pz = z + r * Math.sin(a); if (!sim.isBlocked(px, pz)) return [px, pz]; } throw new Error('no free'); };
const HUB = [4, 9];   // framför palatset

function scenario(sim) {
  const ids = [];
  for (let k = 0; k < 120; k++) { const [x, z] = free(sim, HUB[0] - 6 + (k % 12) * 1.0, HUB[1] + 2 + Math.floor(k / 12) * 1.0); const t = [1, 1, 2, 3, 4][k % 5]; ids.push(sim.spawn(t, k % 2, x, z)); }
  return ids;
}
function run(sim, ids, cmds, ticks) {
  for (let t = 0; t < ticks; t++) { for (const c of cmds) if (c.tick === sim.tick) sim.command({ type: c.type, ids: c.ids, x: c.x, z: c.z }); sim.step(); }
}

test('samma start och kommandon ger samma hash', () => {
  const mk = () => { const s = new Sim(grid); const ids = scenario(s); run(s, ids, [{ tick: 5, type: 'move', ids: ids.slice(0, 80), x: 20, z: 20 }, { tick: 300, type: 'move', ids, x: -12, z: 6 }, { tick: 500, type: 'stop', ids: ids.slice(0, 10) }], 1000); return s; };
  const a = mk(), b = mk();
  assert.equal(a.hash(), b.hash());
});

test('replay ur kommandologg ger identisk hash', () => {
  const s1 = new Sim(grid); const ids = scenario(s1);
  run(s1, ids, [{ tick: 3, type: 'move', ids, x: 28, z: 12 }, { tick: 400, type: 'move', ids: ids.slice(20, 90), x: -14, z: 8 }], 900);
  const s2 = new Sim(grid); scenario(s2);
  run(s2, ids, s1.log, 900);
  assert.equal(s2.hash(), s1.hash());
});

test('ingen enhet hamnar i ett hinder', () => {
  const s = new Sim(grid); const ids = scenario(s);
  run(s, ids, [{ tick: 3, type: 'move', ids, x: 30, z: -10 }, { tick: 500, type: 'move', ids, x: -20, z: 22 }], 1200);
  assert.equal(s.inBlocked(), 0);
});

test('en enhet hittar fram runt dammen och husen', () => {
  const s = new Sim(grid); const [sx, sz] = free(s, -16, 14); const id = s.spawn(1, 0, sx, sz);
  const [tx, tz] = free(s, 40, -8);
  s.command({ type: 'move', ids: [id], x: tx, z: tz });
  s.step();
  for (let t = 0; t < 3000 && s.ord[id]; t++) s.step();
  const d = Math.hypot(s.wx(id) - tx, s.wz(id) - tz);
  assert.ok(d < 2, 'kom inte fram, avstånd ' + d.toFixed(1));
});

test('400 enheter: prestanda och framkomst', () => {
  const s = new Sim(grid); const ids = [];
  const base = free(s, 8, 32);
  for (let k = 0; k < 400; k++) { const [x, z] = free(s, base[0] - 10 + (k % 20) * 1.0, base[1] - 10 + Math.floor(k / 20) * 1.0); ids.push(s.spawn([1, 2, 3][k % 3], k % 2, x, z)); }
  const [tx, tz] = free(s, -12, -10);
  s.command({ type: 'move', ids, x: tx, z: tz });
  const ms = [];
  for (let t = 0; t < 2400; t++) { const a = performance.now(); s.step(); ms.push(performance.now() - a); if (!s.moving()) break; }
  ms.sort((a, b) => a - b);
  const p50 = ms[Math.floor(ms.length * 0.5)], p95 = ms[Math.floor(ms.length * 0.95)];
  let near = 0; for (const id of ids) if (Math.hypot(s.wx(id) - tx, s.wz(id) - tz) < 19) near++;
  console.log(`  400 enheter: p50 ${p50.toFixed(2)} ms, p95 ${p95.toFixed(2)} ms, ticks ${s.tick}, framme ${near}/400, flödesbyggen ${s.stats.flowBuilds}`);
  assert.ok(p95 < 10, 'för långsam tick: ' + p95);
  assert.ok(near >= 370, 'för få framme: ' + near);
  assert.equal(s.inBlocked(), 0);
});

test('trång passage: 150 enheter genom en lucka på två rutor', () => {
  const g = emptyGrid(64);
  for (let j = 0; j < 64; j++) if (j < 30 || j > 31) for (let i = 31; i <= 32; i++) g.blocked[j * 64 + i] = 1;
  const s = new Sim(g); const ids = [];
  for (let k = 0; k < 150; k++) ids.push(s.spawn(1, 0, -30 + (k % 10) * 1.0 + 2, -8 + Math.floor(k / 10) * 1.0));
  s.command({ type: 'move', ids, x: 24, z: 0 });
  for (let t = 0; t < 4800; t++) { s.step(); if (!s.moving()) break; }
  let across = 0; for (const id of ids) if (s.wx(id) > 1) across++;
  console.log(`  passage: ${across}/150 över, ticks ${s.tick}`);
  assert.ok(across >= 140, 'för få över: ' + across);
});
