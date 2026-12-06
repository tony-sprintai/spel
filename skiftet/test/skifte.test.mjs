import test from 'node:test';
import assert from 'node:assert/strict';
import { Sim, buildWorldGrid, Ai, LEVELS, makeCfg } from './.sim.mjs';
const grid = buildWorldGrid();
const mk = () => { const s = new Sim(grid); s.setupMatch(); return s; };
const water = (s) => { let n = 0; for (let k = 0; k < s.grid.blocked.length; k++) n += s.grid.blocked[k]; return n; };

test('Skifte: förvarning 60 s, sedan ändras kartan och löpare låses upp', () => {
  const s = mk(); s.eco.res[0] = 2000; s.eco.res[1] = 2000; s.eco.res[2] = 2000;
  const b0 = water(s); s.command({ type: 'shift', ids: [], kind: 0, team: 0 }); s.step();
  assert.ok(s.skifte.pending, 'förvarning startar'); assert.equal(s.skifte.level[0], 0);
  for (let i = 0; i < 1190; i++) s.step(); assert.equal(s.skifte.stage, 0, 'inte klart före 60 s');
  for (let i = 0; i < 30; i++) s.step();
  assert.equal(s.skifte.stage, 1); assert.equal(s.skifte.level[0], 1); assert.equal(s.skifte.level[1], 0);
  assert.ok(water(s) > b0, 'Vått ökar blockerade rutor'); assert.ok(s.skifte.sea > 0);
  assert.ok(s.eco.nodes.some(n => n.kind === 'reed' && n.alive), 'vass finns');
});
test('Skifte: Torrt ger malm och sjunkande hav; den andre följer billigare', () => {
  const s = mk(); s.eco.res.fill(3000); const n0 = s.eco.nodes.length; s.command({ type: 'shift', ids: [], kind: 1, team: 1 });
  for (let i = 0; i < 1300; i++) s.step();
  assert.ok(s.skifte.sea < 0); assert.ok(s.eco.nodes.length > n0, 'nya fyndigheter');
  const c = s.skifte.cost(0); assert.deepEqual(Array.from(c), [175, 125, 0]);
  const before = s.eco.res[0]; s.command({ type: 'shift', ids: [], kind: 0, team: 0 }); s.step(); assert.equal(before - s.eco.res[0], 175);
  for (let i = 0; i < 1100; i++) s.step(); assert.equal(s.skifte.level[0], 1);
});
test('Skifte är deterministiskt och AI använder det', () => {
  const run = () => { const s = mk(); s.ais.push(new Ai(s, 0, makeCfg(1, 0)), new Ai(s, 1, makeCfg(1, 1))); for (let i = 0; i < 20 * 60 * 12; i++) s.step(); return s; };
  const a = run(), b = run(); assert.equal(a.hash(), b.hash()); assert.ok(a.skifte.stage >= 1, 'AI genomförde Skifte I');
  console.log('  skifte', a.skifte.stage, a.skifte.variants, a.skifte.level, 'hav', a.skifte.sea);
});
test('Datorn kapitulerar utan härd och armé', () => {
  const s = mk(); s.ais.push(new Ai(s, 1, makeCfg(0, 0))); for (let i = 0; i < 20 * 60 * 3 + 5; i++) s.step();
  for (const b of s.eco.buildings) if (b.team === 1 && (b.kind === 0)) s.eco.destroy(b.id);
  for (let i = 0; i < s.count; i++) if (s.team[i] === 1 && s.type[i] !== 0) s.combat.kill(i);
  for (let i = 0; i < 60; i++) s.step(); assert.equal(s.winner, 0); assert.equal(s.reason, 'kapitulation');
});

test('Folk: Bergsfolket har tåligare hållare och snabbare malm, och partiet är deterministiskt', async () => {
  const mk = (f0, f1) => { const s = new Sim(grid); s.folk = [f0, f1]; s.setupMatch(); s.ais.push(new Ai(s, 0, makeCfg(1, 1)), new Ai(s, 1, makeCfg(1, 0))); return s; };
  const s = mk(2, 0); const hp = (t, ty) => { for (let i = 0; i < s.count; i++) if (s.team[i] === t && s.type[i] === ty) return s.combat.hp[i]; };
  assert.equal(hp(0, 1), 150); assert.equal(hp(1, 1), 120);
  const run = () => { const x = mk(3, 1); for (let i = 0; i < 20 * 60 * 5; i++) x.step(); return x.hash(); };
  assert.equal(run(), run());
});
