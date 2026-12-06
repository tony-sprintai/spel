import test from 'node:test';
import assert from 'node:assert/strict';
import { Sim, buildWorldGrid } from './.sim.mjs';

const grid = buildWorldGrid();
function world() {
  const s = new Sim(grid); s.setupVillage();
  const ws = []; for (let k = 0; k < 6; k++) { const c = s.cellOf(2 + k, 11); ws.push(s.spawn(0, 0, c.i + grid.ox + 0.5, c.j + grid.oz + 0.5)); }
  return { s, ws };
}
const nearest = (s, type, x, z) => { let b = -1, bd = 1e9; s.eco.nodes.forEach((n, k) => { const d = Math.hypot(n.x - x, n.z - z); if (n.alive && n.type === type && d < bd) { bd = d; b = k; } }); return b; };
const run = (s, n, f) => { for (let i = 0; i < n; i++) { if (f) f(i); s.step(); } };

test('arbetare samlar bär, lämnar och Mat ökar', () => {
  const { s, ws } = world(); const m0 = s.eco.res[0];
  const node = nearest(s, 0, 4, 10);
  s.command({ type: 'gather', ids: ws, node });
  run(s, 20 * 120);
  assert.ok(s.eco.res[0] > m0 + 60, 'Mat ' + m0 + ' till ' + s.eco.res[0]);
});

test('virke: arbetare hugger träd och byter träd när det tar slut', () => {
  const { s, ws } = world(); const v0 = s.eco.res[1];
  const node = nearest(s, 1, 4, 12); s.eco.nodes[node].amt = 6;
  s.command({ type: 'gather', ids: ws.slice(0, 3), node });
  run(s, 20 * 150);
  assert.ok(s.eco.res[1] > v0 + 30, 'Virke ' + v0 + ' till ' + s.eco.res[1]);
  assert.ok(!s.eco.nodes[node].alive);
});

test('bygga hus kostar virke, blir klart och höjer befolkningsgränsen', () => {
  const { s, ws } = world(); const cap0 = s.eco.popCap(0), v0 = s.eco.res[1];
  s.command({ type: 'build', ids: ws.slice(0, 3), kind: 1, x: 12, z: 18 });
  run(s, 2);
  assert.equal(s.eco.res[1], v0 - 40, 'kostnad');
  run(s, 20 * 40);
  const b = s.eco.buildings[s.eco.buildings.length - 1];
  assert.ok(b.done, 'klart, prog ' + b.prog + '/' + b.total);
  assert.equal(s.eco.popCap(0), cap0 + 8);
  assert.equal(s.inBlocked(), 0);
});

test('träning: kostar, tar tid, ger enhet, avbryt ger tillbaka', () => {
  const { s } = world(); const hearth = s.eco.buildings.find(b => b.kind === 0).id; const n0 = s.count, m0 = s.eco.res[0];
  s.command({ type: 'train', ids: [], bld: hearth, utype: 0 }); run(s, 2);
  assert.equal(s.eco.res[0], m0 - 50); assert.equal(s.eco.buildings[hearth].queue.length, 1);
  run(s, 310); assert.equal(s.count, n0 + 1);
  s.command({ type: 'train', ids: [], bld: hearth, utype: 0 }); run(s, 2);
  s.command({ type: 'cancel', ids: [], bld: hearth, slot: 0 }); run(s, 2);
  assert.equal(s.eco.res[0], m0 - 50);
});

test('befolkningsgräns stoppar träning', () => {
  const { s } = world(); const hearth = s.eco.buildings.find(b => b.kind === 0).id;
  s.eco.res[0] = 5000; const cap = s.eco.popCap(0);
  for (let k = s.eco.pop(0); k < cap + 3; k++) { s.command({ type: 'train', ids: [], bld: hearth, utype: 0 }); run(s, 1); }
  assert.ok(s.eco.pop(0) <= cap);
});

test('ekonomi: återspelning ger samma hash', () => {
  const play = (cmds) => { const { s, ws } = world(); const node = nearest(s, 0, 4, 10), tn = nearest(s, 1, 4, 12);
    const plan = cmds ?? [{ tick: 2, type: 'gather', ids: ws.slice(0, 3), node }, { tick: 3, type: 'gather', ids: ws.slice(3), node: tn }, { tick: 100, type: 'build', ids: ws.slice(0, 2), kind: 2, x: -4, z: 24 }, { tick: 200, type: 'train', ids: [], bld: 0, utype: 0 }];
    run(s, 1500, () => { for (const c of plan) if (c.tick === s.tick) s.command(c); }); return s; };
  const a = play(); const b = play(a.log);
  assert.equal(a.hash(), b.hash());
  assert.ok(a.eco.res[0] !== 250 || a.eco.res[1] !== 250);
});
