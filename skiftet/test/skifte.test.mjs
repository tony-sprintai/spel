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
  const run = () => { const s = mk(); s.ais.push(new Ai(s, 0, { ...makeCfg(1, 0), grace: 1e9 }), new Ai(s, 1, { ...makeCfg(1, 1), grace: 1e9 })); for (let i = 0; i < 20 * 60 * 12; i++) { s.step(); if (s.skifte.stage >= 1) break; } return s; };
  const a = run(), b = run(); assert.equal(a.hash(), b.hash()); assert.ok(a.skifte.stage >= 1, 'AI genomförde Skifte I');
  console.log('  skifte', a.skifte.stage, a.skifte.variants, a.skifte.level, 'hav', a.skifte.sea);
});
test('Datorn kapitulerar utan härd och armé', () => {
  const s = mk(); s.ais.push(new Ai(s, 1, makeCfg(0, 0))); for (let i = 0; i < 20 * 60 * 3 + 5; i++) s.step();
  for (const b of s.eco.buildings) if (b.team === 1 && (b.kind === 0)) s.eco.destroy(b.id);
  for (let i = 0; i < s.count; i++) if (s.team[i] === 1 && s.type[i] !== 0) s.combat.kill(i);
  for (let i = 0; i < 60; i++) s.step(); assert.equal(s.winner, 0); assert.equal(s.reason, 'kapitulation');
});

test('Folk: partier med alla folk är deterministiska, och partiet är deterministiskt', async () => {
  const mk = (f0, f1) => { const s = new Sim(grid); s.folk = [f0, f1]; s.setupMatch(); s.ais.push(new Ai(s, 0, makeCfg(1, 1)), new Ai(s, 1, makeCfg(1, 0))); return s; };
  const s = mk(2, 0); const hp = (t, ty) => { for (let i = 0; i < s.count; i++) if (s.team[i] === t && s.type[i] === ty) return s.combat.hp[i]; };
  assert.equal(hp(0, 1), 120); assert.equal(s.eco.nodes.length > 0, true);
  const run = () => { const x = mk(3, 1); for (let i = 0; i < 20 * 60 * 5; i++) x.step(); return x.hash(); };
  assert.equal(run(), run());
});

import { MISSIONS, setupMission, BK } from './.sim.mjs';
const spot = (s, kind) => { for (let r = 8; r < 40; r += 2) for (let a = 0; a < 6.3; a += 0.4) { const x = Math.round(4 + Math.cos(a) * r) + 0.5, z = Math.round(Math.sin(a) * r) + 0.5; if (!s.eco.canPlace(kind, x, z, 0)) return [x, z]; } };
test('Folkens system: handel, packa Läger, Hyrling försvinner, torn skjuter', () => {
  const s = new Sim(grid); s.folk = [2, 0]; s.setupMatch(); const e = s.eco; e.res.fill(1000);
  assert.ok(e.placeBuilding(BK.market, 0, ...spot(s, BK.market)), 'Marknad placerad'); s.command({ type: 'trade', ids: [], kind: 0 * 3 + 1, team: 0 }); s.step();
  assert.equal(e.res[0], 900); assert.equal(e.res[1], 1075);
  const mk = e.buildings.find(b => b.kind === BK.market); s.command({ type: 'train', ids: [], bld: mk.id, utype: 7 }); for (let i = 0; i < 260; i++) s.step();
  let h = -1; for (let i = 0; i < s.count; i++) if (s.type[i] === 7 && s.team[i] === 0) h = i; assert.ok(h >= 0 && s.combat.alive[h], 'Hyrling tränad');
  for (let i = 0; i < 6100; i++) s.step(); assert.equal(s.combat.alive[h], 0, 'Hyrling försvann efter 5 min');
  const t = new Sim(grid); t.folk = [1, 0]; t.setupMatch(); t.eco.res.fill(1000); assert.ok(t.eco.placeBuilding(BK.camp, 0, ...spot(t, BK.camp))); const camp = t.eco.buildings.find(b => b.kind === BK.camp);
  const before = t.eco.res[1]; t.command({ type: 'pack', ids: [], tbld: camp.id, team: 0 }); t.step(); assert.equal(camp.dead, true); assert.equal(t.eco.res[1], before + 50);
});
test('Byar: försörjning ger trohet, plundring skakar den, Förbund kan vinnas', () => {
  const s = new Sim(grid); s.setupMatch(); s.villages.on = true; s.villages.setup(); assert.ok(s.villages.list.length >= 3, 'byar finns');
  s.eco.res.fill(3000); for (let k = 0; k < 3; k++) s.command({ type: 'feed', ids: [], kind: k, team: 0 }); for (let i = 0; i < 20 * 60 * 6 + 200; i++) { s.step(); if (s.winner >= 0) break; }
  assert.equal(s.winner, 0); assert.equal(s.reason, 'förbund');
});
test('Uppdragen går att starta och är deterministiska', () => {
  for (let i = 0; i < MISSIONS.length; i++) { const run = () => { const s = new Sim(grid); s.setupMatch(); const cfg = setupMission(s, i); s.ais.push(new Ai(s, 1, cfg)); for (let k = 0; k < 20 * 60 * 2; k++) s.step(); return s.hash(); }; assert.equal(run(), run(), MISSIONS[i].name); }
});
