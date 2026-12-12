import test from 'node:test';
import assert from 'node:assert/strict';
import {
  act,
  buildTime,
  cost,
  createCoast,
  duration,
  memoryOf,
  nextFlood,
  outlook,
  reason,
  request,
  route,
  score,
  stepCoast,
  weekId,
} from './.sim.mjs';

function run(s, until = duration) {
  while (!s.end && s.sec < until) stepCoast(s);
  return s;
}

test('Salthamn går inte att lämna åt datorn', () => {
  const s = run(createCoast('solo'));
  assert.equal(s.winner, 1);
  assert.equal(s.broken, 241);
  assert.ok(s.towns[1].done[0]);
  assert.ok(!s.towns[0].done[0]);
});

test('både färja och vall ger seger med verkliga byggtider', () => {
  for (const project of [3, 5]) {
    const s = createCoast('solo');
    if (project === 5) {
      act(s, 0, 1);
      run(s, 50);
      act(s, 0, 0);
    }
    assert.ok(act(s, 0, project));
    assert.equal(route(run(s, 359)), 'Landväg');
    assert.equal(route(run(s, 360)), project === 3 ? 'Färja' : 'Vallväg');
    run(s);
    assert.equal(s.winner, 0);
    assert.ok(s.rescued >= 4);
    assert.equal(s.lostStores, project === 3 ? 1 : 0);
  }
});

test('samspel kräver riktiga order från båda spelarna', () => {
  const s = createCoast('coop');
  for (const i of [0, 1]) {
    assert.ok(act(s, i, 9));
    assert.equal(act(s, i, 3), false);
  }
  run(s, 130);
  assert.equal(s.towns[1].work, -1);
  assert.equal(act(s, 1, 11), false);
  for (const i of [0, 1]) {
    assert.ok(act(s, i, 10));
    assert.ok(act(s, i, 11));
    assert.equal(act(s, i, 11), false);
  }
  assert.ok(act(s, 1, 3));
  assert.equal(run(s).winner, 0);
  assert.equal(s.lostStores, 0);
});

test('löften, priser och skörd följer generationerna', () => {
  const s = createCoast('solo');
  act(s, 0, 3);
  run(s, 90);
  act(s, 0, 10);
  run(s);
  assert.equal(s.towns[0].trust, 20);
  assert.equal(s.towns[0].promise, 3);
  const next = createCoast('solo', 1, 0, memoryOf(s));
  assert.equal(next.towns[0].food, 65);
  assert.equal(next.towns[1].food, 95);
  assert.equal(cost(next.towns[0], 0), 80);
  assert.equal(request(next, 0).amount, 45);
  assert.equal(next.previousRoute, 'Färja');
});

test('folkens rabatter matchar projekten', () => {
  [2, 6, 0, 5].forEach((k, i) => {
    const t = createCoast('coop', 0, i).towns[0];
    assert.equal(cost(t, k), [105, 10, 40, 25][i]);
    assert.equal(buildTime(t, k), [55, 10, 32, 30][i]);
  });
});

test('kanal kräver kaj och öppnar en egen led', () => {
  const s = createCoast('coop');
  assert.match(reason(s, 0, 7), /kaj/);
  act(s, 0, 3);
  act(s, 0, 1);
  run(s, 80);
  act(s, 0, 0);
  assert.ok(act(s, 0, 7));
  run(s, 360);
  assert.equal(route(s), 'Kanal');
  assert.equal(s.towns[1].done[0], false);
});

test('stormfloden bryter vallvägen men högbron klarar båda floderna', () => {
  const s = createCoast('coop', 2);
  s.towns[0].done[2] = true;
  run(s, 240);
  assert.equal(route(s), 'Vallväg');
  assert.equal(nextFlood(s), 540);
  run(s, 420);
  assert.equal(route(s), 'Landväg');
  const copy = structuredClone(s);
  copy.towns[1].done[3] = true;
  assert.equal(route(run(s, 540)), '');
  assert.equal(route(run(copy, 540)), 'Högbro');
  assert.equal(s.lostStores, 1);
});

test('bruten väg stoppar pågående last, fungerande kajer räddar den precis en gång', () => {
  const s = createCoast('coop');
  s.tideAt = 30;
  run(s, 29);
  assert.equal(s.freight.length, 2);
  const saved = structuredClone(s);
  saved.towns.forEach((t) => {
    t.done[0] = true;
  });
  run(s, 36);
  run(saved, 30);
  assert.ok(saved.freight.every((f) => f.route === 'Färja'));
  run(saved, 39);
  assert.deepEqual(
    s.towns.map((t) => t.deliveries),
    [0, 0],
  );
  assert.deepEqual(
    saved.towns.map((t) => t.deliveries),
    [1, 1],
  );
  assert.equal(s.interrupted, 2);
});

test('duell är symmetrisk, lika poäng ger oavgjort, slutresultatet ligger fast', () => {
  const s = createCoast('duel', 0, 1);
  assert.deepEqual(s.towns[0], s.towns[1]);
  assert.equal(act(s, 0, 10), false);
  run(s);
  assert.equal(score(s, 0), score(s, 1));
  assert.equal(s.winner, -1);
  const before = structuredClone(s);
  assert.equal(act(s, 0, 0), false);
  stepCoast(s);
  assert.deepEqual(before, s);
});

test('veckokust har samma villkor och omstart är deterministisk', () => {
  assert.equal(weekId(new Date('2026-01-11T23:59:59Z')), 0);
  assert.equal(weekId(new Date('2026-01-12T00:00:00Z')), 1);
  for (let week = 0; week < 52; week++) {
    const s = createCoast('weekly', 0, 0, undefined, week);
    assert.deepEqual(s, createCoast('weekly', 1, 2, undefined, week));
    act(s, 0, 3);
    run(s, 90);
    act(s, 0, 10);
    act(s, 0, 11);
    act(s, 0, 9);
    run(s, s.tideAt - 60);
    const copy = JSON.parse(JSON.stringify(s));
    assert.deepEqual(run(s), run(copy));
    assert.equal(s.winner, 0);
  }
});

test('prognosen räknar in halvfärdiga projekt och lämnar matchen orörd', () => {
  const s = run(createCoast('solo'), 300);
  const initial = structuredClone(s);
  assert.equal(outlook(s).route, '');
  assert.deepEqual(initial, s);
  act(s, 0, 3);
  assert.equal(outlook(s).route, 'Färja');
  s.towns[0].food = 0;
  act(s, 0, 1);
  assert.ok(outlook(s).shortages[0]);
});

test('en högbro kan bara betalas en gång', () => {
  const s = createCoast('coop');
  for (const t of s.towns) t.wood = 300;
  assert.ok(act(s, 0, 6));
  assert.equal(act(s, 1, 6), false);
  run(s, 80);
  assert.equal(route(s), 'Högbro');
  assert.equal(act(s, 1, 6), false);
  assert.equal(s.towns[1].wood, 308);
});
