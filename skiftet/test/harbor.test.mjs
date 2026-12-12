import test from 'node:test';
import assert from 'node:assert/strict';
import {
  Ai,
  Sim,
  makeCfg,
  buildWorldGrid,
  closure,
  price,
  snapshot,
  restore,
  setupMission,
  MISSIONS,
  reseed,
  resetScatter,
} from './.sim.mjs';
const grid = buildWorldGrid();
function game() {
  const s = new Sim(grid);
  s.setupMatch();
  s.eco.res.fill(1500);
  return s;
}
function until(s, tick) {
  while (s.tick < tick && s.winner < 0) s.step();
}
function order(s, kind, team = 0) {
  s.command({ type: 'harbor', ids: [], kind, team });
  s.step();
}
function build(s, kind) {
  const p = s.harbor.ports[0];
  assert.equal(s.harbor.reason(0, kind), '');
  order(s, kind);
  until(s, p.ready + 1);
  assert.ok(p.done[kind]);
}

test('hamnen använder byns resurser, väntar på byggen och låser priset vid avfärd', () => {
  const s = game(),
    p = s.harbor.ports[0];
  s.folk[0] = 2;
  assert.equal(price(s, 0, 0), 40);
  order(s, 0);
  assert.equal(s.eco.res[1], 1460);
  order(s, 0);
  order(s, 1);
  order(s, 7);
  assert.equal(p.pledge, 0);
  assert.equal(s.eco.res[1], 1460);
  assert.equal(p.work, 0);
  until(s, p.ready + 1);
  assert.equal(p.cargo, 1);
  assert.equal(p.amount, 32);
  order(s, 7);
  order(s, 8);
  order(s, 10);
  assert.equal(p.trust, 80);
  assert.equal(price(s, 0, 1), 32);
  assert.equal(p.cargo, 1);
  assert.equal(p.amount, 32);
  until(s, p.opening + 601);
  assert.equal(p.deliveries, 1);
  assert.equal(p.cargo, 0);
  s.step();
  assert.equal(p.cargo, 2);
  assert.equal(p.amount, 32);
  assert.equal(p.order, 2);
});
test('brutet löfte ger en enda prishöjning och kan inte levereras för sent', () => {
  const s = game(),
    p = s.harbor.ports[0];
  build(s, 0);
  order(s, 7);
  until(s, p.deadline);
  order(s, 8);
  assert.equal(p.pledge, 3);
  assert.equal(p.trust, 20);
  assert.equal(price(s, 0, 1), 57);
  assert.match(s.harbor.reason(0, 7), /redan/);
});
test('överläge vid kajen stoppar färja och fiske, förstärkning återupptar samma last', () => {
  const s = game(),
    p = s.harbor.ports[0];
  build(s, 0);
  build(s, 1);
  const troops = [];
  for (const dz of [2, 3]) troops.push(s.spawn(1, 1, p.x + 6, p.z + dz));
  until(s, s.tick + 22);
  assert.equal(p.blocked, true);
  const progress = p.journey,
    fish = p.fish;
  until(s, s.tick + 220);
  assert.equal(p.journey, progress);
  assert.equal(p.fish, fish);
  s.spawn(1, 0, p.x + 5, p.z + 2);
  until(s, s.tick + 21);
  assert.equal(p.blocked, false);
  assert.ok(p.journey > progress);
});
test('kanalen flyttar undan enheter, bron öppnar passagen och överlever flera Skiften', () => {
  const s = game(),
    p = s.harbor.ports[0];
  build(s, 0);
  order(s, 4);
  until(s, p.ready);
  const x = p.x + 6,
    z = p.z;
  assert.ok(!s.isBlocked(x, z));
  const id = s.spawn(1, 0, x, z);
  s.step();
  assert.ok(s.isBlocked(x, z));
  assert.ok(!s.isBlocked(s.wx(id), s.wz(id)));
  build(s, 3);
  assert.ok(!s.isBlocked(x, z));
  const unit = s.spawn(1, 0, x, z - 2);
  s.command({ type: 'move', ids: [unit], x, z: z + 3 });
  until(s, s.tick + 150);
  assert.ok(s.wz(unit) > z + 1);
  for (const variant of [0, 1, 1]) {
    s.skifte.script(variant);
    until(s, s.skifte.pending.at + 1);
    assert.ok(!s.isBlocked(x, z));
    assert.ok(s.isBlocked(p.x + 3, z));
    assert.equal(s.inBlocked(), 0);
  }
  assert.equal(closure(p, s.skifte.sea), '');
});
test('lågvatten kräver kanal och högvatten kräver ett skydd', () => {
  const s = game(),
    p = s.harbor.ports[0];
  build(s, 0);
  s.skifte.script(1);
  until(s, s.skifte.pending.at + 1);
  assert.equal(closure(p, s.skifte.sea), 'Lågvatten');
  build(s, 4);
  assert.equal(closure(p, s.skifte.sea), '');
  s.skifte.script(0);
  until(s, s.skifte.pending.at + 1);
  assert.equal(closure(p, s.skifte.sea), 'Översvämmat');
  build(s, 6);
  assert.equal(closure(p, s.skifte.sea), '');
});
test('sparning mitt i färjetur med pågående bygge, avtal och köad order', () => {
  const s = game();
  build(s, 0);
  build(s, 4);
  order(s, 7);
  order(s, 3);
  s.command({ type: 'harbor', ids: [], kind: 10 });
  assert.ok(s.harbor.ports[0].journey > 0);
  const b = restore(grid, snapshot(s));
  assert.deepEqual(b.harbor.ports, s.harbor.ports);
  until(s, 4100);
  until(b, 4100);
  assert.equal(b.hash(), s.hash());
  assert.deepEqual(b.grid.blocked, s.grid.blocked);
});
test('tidigare format 5 utan hamn får hamnplatser vid laddning', () => {
  const s = game();
  s.harbor.ports = [];
  const d = JSON.parse(snapshot(s));
  delete d.harbor;
  const b = restore(grid, JSON.stringify(d));
  assert.equal(b.harbor.ports.length, 2);
});
test('sjöhandelsuppdraget använder samma kommandon som fri match', () => {
  const s = game(),
    cfg = setupMission(
      s,
      MISSIONS.findIndex((m) => m.goal === 'harbor'),
    );
  s.ais = [new Ai(s, 1, cfg)];
  build(s, 0);
  order(s, 7);
  order(s, 8);
  build(s, 6);
  until(s, 5900);
  assert.equal(s.winner, 0);
  assert.equal(s.reason, 'sjöhandel');
  assert.ok(s.harbor.ports[1].deliveries > 0);
  assert.ok(s.harbor.ports[0].afterFlood >= 2);
});
test('datorn använder sjöhandel på båda startsidorna utan extra startresurser', () => {
  const s = new Sim(grid);
  s.setupMatch();
  s.ais = [new Ai(s, 0, makeCfg(1, 1)), new Ai(s, 1, makeCfg(1, 3))];
  until(s, 3400);
  for (const p of s.harbor.ports) {
    assert.ok(p.done[0]);
    assert.ok(p.deliveries > 0);
  }
  assert.ok([...s.eco.res].every((n) => n >= 0));
});
test('tidigare felaktiga baslägen har nu två härdar och två hamnlägen', () => {
  for (const seed of [19, 35, 98]) {
    reseed(seed);
    resetScatter();
    const s = new Sim(buildWorldGrid());
    s.setupMatch();
    assert.ok(s.eco.startSites[1]);
    assert.equal(s.count, 28);
    assert.equal(s.harbor.ports.length, 2);
  }
});
test('lager får inte spärra en ruta med en enhet precis utanför modellen', () => {
  reseed(7);
  resetScatter();
  const s = new Sim(buildWorldGrid());
  s.setupMatch();
  assert.equal(s.eco.canPlace(2, -22, 71, 1), null);
  s.spawn(1, 1, -20.9609375, 74.87109375);
  assert.equal(s.eco.canPlace(2, -22, 71, 1), 'Något står i vägen');
});
