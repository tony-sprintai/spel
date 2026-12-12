import test from 'node:test';
import assert from 'node:assert/strict';
import { Ai, BK, LEVELS, Sim, buildWorldGrid, emptyGrid, isWaterAt, makeCfg, restore, snapshot } from './.sim.mjs';
const grid = buildWorldGrid();
function match(cap = 1200) {
  const s = new Sim(grid, cap);
  s.setupMatch();
  return s;
}
function run(s, ticks) { for (let i = 0; i < ticks; i++) s.step(); }

test('Båda lagen försörjer byar på alla nivåer utan att köpa samma by i en slinga', () => {
  for (const level of LEVELS.keys()) {
    const s = match();
    s.villages.on = true;
    s.villages.setup();
    s.eco.res.fill(2500);
    s.ais = [0, 1].map(t => new Ai(s, t, makeCfg(level, 3)));
    run(s, 1200);
    for (const team of [0, 1]) {
      assert.ok(s.villages.list.some(v => v.owner === team));
      assert.ok(s.log.filter(c => c.type === 'feed' && c.team === team).length <= 5);
    }
  }
});

test('Marknad, pilryttare och byggassistans kan utföras även av lag 1', () => {
  for (const level of LEVELS.keys()) for (const folk of [1, 2]) {
    const s = match(), e = s.eco;
    s.folk[1] = folk;
    const kind = folk === 1 ? BK.camp : BK.market;
    let b;
    for (let x = -70; !b && x <= 70; x += 2)
      for (let z = -70; !b && z <= 70; z += 2) b = e.placeBuilding(kind, 1, x, z);
    assert.ok(b);
    s.tick = 6000;
    s.skifte.stage = s.skifte.level[1] = 4;
    s.ais = [new Ai(s, 1, makeCfg(level, 0))];
    e.res.set([800, 100, 600], 3);
    const house = e.buildings.find(o => o.team === 1 && o.kind === BK.house);
    house.done = false;
    run(s, 900);
    const orders = s.log.filter(c => c.team === 1);
    assert.ok(orders.some(c => c.type === 'train' && c.utype === (folk === 1 ? 10 : 11)));
    if (folk === 2) assert.ok(orders.some(c => c.type === 'trade'));
    assert.ok(orders.some(c => c.type === 'assist' && c.bld === house.id));
  }
});

test('Hus lämnar inga hörn och en rivning ändrar inte andra hinder', () => {
  const s = new Sim(emptyGrid(40));
  s.grid.blocked[0] = 1;
  const before = s.grid.blocked.slice();
  const house = s.eco.placeBuilding(BK.house, 0, 0, 0);
  s.eco.destroy(house.id);
  assert.deepEqual(s.grid.blocked, before);
});

test('Prognos och terräng är överens även när hus rasar i vatten', () => {
  const s = match(), g = s.grid;
  s.eco.res.fill(5000);
  for (const variant of [0, 0, 1, 1]) {
    const before = g.water.slice(), forecast = s.skifte.forecast(variant);
    const atRisk = s.eco.buildings.filter(b => !b.dead && s.skifte.threatened(variant, b.x, b.z));
    s.skifte.start(0, variant);
    run(s, 1202);
    assert.ok(atRisk.every(b => b.dead));
    for (let k = 0; k < g.blocked.length; k++) {
      const water = isWaterAt(g.ox + k % g.n + 0.5, g.oz + Math.floor(k / g.n) + 0.5, s.skifte.sea);
      assert.equal(before[k] + forecast[k], +water);
      assert.equal(g.blocked[k], +(water || !!g.terrain[k] || s.eco.occupied(k)));
    }
  }
});

test('Enhetslagring växer och en betald order väntar om utgången är blockerad', () => {
  const s = match(28), e = s.eco, h = e.buildings[0];
  e.train(h.id, 0);
  const old = s.grid.blocked.slice();
  s.grid.blocked.fill(1);
  h.timer = 1;
  e.step();
  assert.deepEqual(h.queue, [0]);
  s.grid.blocked.set(old);
  e.step();
  assert.equal(s.count, 29);
  assert.equal(s.combat.alive[28], 1);
  assert.deepEqual(h.queue, []);
  assert.equal(s.progress.trained[0], 1);
  for (let i = 0; i < 1300; i++) s.combat.kill(s.spawn(1, 1, 0, 0), -1);
  assert.equal(s.combat.alive[28], 1);
  assert.equal(s.eco.jbld.length, s.cap);
});

test('Underkända försök ger inga avklarade handledningssteg', () => {
  const s = match();
  s.eco.res.fill(0);
  s.command({ type: 'train', ids: [], bld: 0, utype: 0 });
  s.command({ type: 'build', ids: [0], kind: BK.house, x: 0, z: 0 });
  s.command({ type: 'gather', ids: [0], node: -1 });
  s.step();
  assert.equal(s.progress.gathered, false);
  assert.equal(s.progress.trained[0] + s.progress.built[BK.house], 0);
});

test('Orderkö följer vägpunkter och stopp tar bort resterande order', () => {
  const s = new Sim(emptyGrid(60)), i = s.spawn(1, 0, 0, 0);
  const move = (x, append) => s.command({ type: 'move', ids: [i], x, z: 0, append });
  move(5, false); move(13, true);
  s.step();
  assert.ok(s.tx[i] / 256 < 6);
  run(s, 240);
  assert.ok(s.wx(i) > 11);
  move(0, false); move(20, true);
  s.command({ type: 'stop', ids: [i] });
  run(s, 100);
  assert.equal(s.ord[i], 0);
  assert.ok(s.wx(i) < 15);
});

test('Forskning kräver ett inlärt Skifte och är begränsad till två steg per val', () => {
  const s = match(), r = s.research, cap = s.eco.popCap(0);
  r.choose(0, 1);
  assert.equal(r.levels[0][1], 0);
  s.skifte.stage = s.skifte.level[0] = 3;
  const cost = s.skifte.cost(0);
  for (const k of [1, 1, 1, 2, 0]) r.choose(0, k);
  assert.deepEqual(r.levels[0], [0, 2, 1]);
  assert.ok(s.eco.popCap(0) > cap);
  assert.ok(s.skifte.cost(0)[0] < cost[0]);
});

test('Sparfil återställer AI, byar, pågående Skifte och köer utan att spela om partiet', () => {
  const a = match();
  a.villages.on = true; a.villages.setup();
  a.ais = [new Ai(a, 1, makeCfg(1, 3))];
  a.eco.res.fill(3000);
  a.skifte.start(0, 1); run(a, 1300);
  a.skifte.start(0, 0);
  a.command({ type: 'research', ids: [], kind: 1 });
  a.command({ type: 'move', ids: [6], x: 10, z: 25, append: true });
  const raw = snapshot(a);
  const b = restore(grid, raw);
  assert.equal(a.hash(), b.hash());
  run(a, 2800); run(b, 2800);
  assert.equal(a.hash(), b.hash());
  assert.deepEqual(a.grid.blocked, b.grid.blocked);
  assert.deepEqual(a.villages.list, b.villages.list);
  assert.throws(() => restore(grid, JSON.stringify({ ...JSON.parse(raw), v: -1 })));
});
