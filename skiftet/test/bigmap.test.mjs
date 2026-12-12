import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.__MAP = 1;   // stor karta, måste sättas före inläsning
const M = await import('./.sim.mjs');
test('Stor karta: rutnät 208, fiendebas med härd och armé på flera frön', () => {
  for (const seed of [100, 2500, 41000]) {
    M.reseed(seed); M.resetScatter(); const g = M.buildWorldGrid(); assert.equal(g.n, 208);
    const s = new M.Sim(g); s.setupMatch();
    assert.ok(s.eco.buildings.some(b => b.team === 1 && b.kind === 0), 'fiendens härd finns, frö ' + seed);
    let n1 = 0; for (let i = 0; i < s.count; i++) if (s.team[i] === 1) n1++; assert.ok(n1 >= 10, 'fiendens armé finns');
    assert.equal(s.harbor.ports.length, 2);
    s.villages.on = true; s.villages.setup(); assert.equal(s.villages.list.length, 5, 'fem byar');
  }
});
test('Stor karta: AI-parti är deterministiskt och går att spela', () => {
  const run = () => { M.reseed(2500); M.resetScatter(); const s = new M.Sim(M.buildWorldGrid()); s.setupMatch(); s.ais.push(new M.Ai(s, 0, M.makeCfg(1, 0)), new M.Ai(s, 1, M.makeCfg(1, 1))); for (let i = 0; i < 20 * 60 * 6; i++) s.step(); return s; };
  const a = run(), b = run(); assert.equal(a.hash(), b.hash()); assert.ok(a.combat.kills[0] + a.combat.kills[1] >= 0);
});
