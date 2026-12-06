import type { Sim } from './sim';
import { FX } from './sim';
import { BK, BCOST, UCOST, NT_MAT, NT_WOOD, NT_ORE, NT_FIELD, FIELD_SLOTS } from './eco';

/** Datorn: spelar med samma regler och kommandon som spelaren, ingen resursfusk. Beslut var period:e tick. */
export interface AiCfg { name: string; workers: number; wave0: number; waveGrow: number; grace: number; period: number; barracks: number }
export const LEVELS: AiCfg[] = [
  { name: 'Lärling', workers: 14, wave0: 11, waveGrow: 3, grace: 20 * 60 * 5, period: 24, barracks: 1 },
  { name: 'Gesäll', workers: 22, wave0: 14, waveGrow: 4, grace: 20 * 60 * 3.5, period: 12, barracks: 2 },
  { name: 'Mästare', workers: 30, wave0: 18, waveGrow: 5, grace: 20 * 60 * 2.5, period: 6, barracks: 3 },
];

/** Personligheter: Vargen pressar tidigt med små vågor, Bonden bygger ekonomi och kommer sent med stora vågor. */
export const PERSONAS = ['Vargen', 'Bonden'];
export function makeCfg(level: number, persona: number): AiCfg {
  const b = LEVELS[level]; if (persona === 0) return { ...b, name: b.name + ' (Vargen)', workers: b.workers - 4, wave0: Math.max(7, b.wave0 - 4), waveGrow: b.waveGrow - 1, grace: Math.round(b.grace * 0.7), barracks: b.barracks + 1 };
  return { ...b, name: b.name + ' (Bonden)', workers: b.workers + 6, wave0: b.wave0 + 6, waveGrow: b.waveGrow + 2, grace: Math.round(b.grace * 1.25) };
}

export class Ai {
  private thr: number; private waving = false; private launched = 0;
  constructor(private sim: Sim, public team: number, public cfg: AiCfg) { this.thr = cfg.wave0; }
  private persona() { return this.cfg.name.includes('Bonden') ? 1 : 0; }
  /** Skiften: leder när kartan ändras första gången efter 4,5 min och andra efter 9 min; följer annars efter ledaren. */
  private saving = false;
  private skifte() {
    this.saving = false;
    const s = this.sim, sk = s.skifte, t = this.team; const c = sk.cost(t); if (!c || sk.follow[t] >= 0) return;
    const e = s.eco, afford = [0, 1, 2].every(k => e.res[t * 3 + k] >= c[k] + 40);
    if (sk.level[t] < sk.stage) { if (afford) this.cmd({ type: 'shift', ids: [], kind: 0 }); else this.saving = true; return; }
    const when = sk.stage === 0 ? 20 * 60 * 4.5 : 20 * 60 * 9; if (s.tick < when) return; if (!afford) { this.saving = true; return; }
    this.cmd({ type: 'shift', ids: [], kind: sk.stage === 0 ? this.persona() : 1 - (sk.variants[0] ?? 0) });
  }
  private cmd(c: Parameters<Sim['command']>[0]) { this.sim.command({ ...c, ai: true, team: this.team }); }
  private spot(kind: number, hx: number, hz: number): { x: number; z: number } | null {
    const e = this.sim.eco;
    for (let r = 9; r < 34; r += 2.5) for (let a = 0; a < 6.3; a += 0.45) { const x = Math.round((hx + Math.cos(a) * r) * 2) / 2, z = Math.round((hz + Math.sin(a) * r) * 2) / 2; if (!e.canPlace(kind, x, z, this.team)) return { x, z }; }
    return null;
  }
  step() {
    const s = this.sim, e = s.eco, t = this.team, cfg = this.cfg;
    if ((s.tick + t * 3) % cfg.period !== 0) return;
    this.skifte();
    const hearth = e.buildings.find(b => b.team === t && b.kind === BK.hearth && b.done && !b.dead);
    const res = (k: number) => e.res[t * 3 + k];
    const afford = (c: number[]) => res(0) >= c[0] && res(1) >= c[1] && res(2) >= c[2];
    const ws: number[] = [], sol: number[] = []; const cnt = [0, 0, 0, 0]; const types = [0, 0, 0, 0, 0];
    for (let i = 0; i < s.count; i++) { if (s.team[i] !== t || !s.combat.alive[i]) continue; types[s.type[i]]++; if (s.type[i] === 0) { ws.push(i); const j = e.job[i]; if (j >= 1 && j <= 3 && e.jnode[i] >= 0) cnt[e.nodes[e.jnode[i]].type]++; } else sol.push(i); }
    const idle = ws.filter(i => e.job[i] === 0 && s.ord[i] === 0);
    const bars = e.buildings.filter(b => b.team === t && b.kind === BK.barracks && !b.dead);
    const home = hearth ?? bars[0]; const hx = home ? home.x : 0, hz = home ? home.z : 0;
    const building = e.buildings.some(b => b.team === t && !b.done && !b.dead && b.kind !== BK.field);
    // --- arbetare in
    if (hearth && ws.length + hearth.queue.length < cfg.workers && hearth.queue.length < 2 && afford(UCOST[0]) && e.pop(t) < e.popCap(t)) this.cmd({ type: 'train', ids: [], bld: hearth.id, utype: 0 });
    // --- bygg: hus, kasern, åker
    const needHouse = e.pop(t) + 4 >= e.popCap(t) && e.popCap(t) < 150;
    const builder = () => idle[0] ?? ws.find(i => e.job[i] === 1 || e.job[i] === 2);
    if (!building && home && ws.length && !(this.saving && !needHouse)) {
      if (needHouse && res(1) >= BCOST[BK.house][1]) { const p = this.spot(BK.house, hx, hz), b = builder(); if (p && b !== undefined) { this.cmd({ type: 'build', ids: ws.filter(i => i === b || (e.job[i] === 2 && Math.hypot(s.x[i] / FX - p.x, s.z[i] / FX - p.z) < 20)).slice(0, 3), kind: BK.house, x: p.x, z: p.z }); } }
      else if (bars.length < cfg.barracks && res(1) >= BCOST[BK.barracks][1] + 20 && ws.length >= 8) { const p = this.spot(BK.barracks, hx, hz), b = builder(); if (p && b !== undefined) this.cmd({ type: 'build', ids: [b, ws[ws.length - 1]], kind: BK.barracks, x: p.x, z: p.z }); }
    }
    const nField = e.buildings.filter(b => b.team === t && b.kind === BK.field && !b.dead).length;
    if (!building && !this.saving && home && res(1) >= 60 && cnt[NT_MAT] + cnt[NT_FIELD] > nField * FIELD_SLOTS - 1 && ws.length >= 8) { const p = this.spot(BK.field, hx, hz), b = builder(); if (p && b !== undefined && nField < 6) this.cmd({ type: 'build', ids: [b], kind: BK.field, x: p.x, z: p.z }); }
    // lager nära långväga fyndigheter, som en människa skulle bygga
    const stores = e.buildings.filter(b => b.team === t && b.kind === BK.store && !b.dead).length;
    if (!building && !this.saving && res(1) >= 60 && stores < 4 && ws.length >= 8) {
      let far = -1, fd = 15; for (const w of ws) { const j = e.job[w]; if (j < 1 || j > 3) continue; const nd = e.nodes[e.jnode[w]]; if (!nd || nd.type === NT_ORE) continue; let dmin = 1e9; for (const b of e.buildings) if (b.team === t && !b.dead && b.done && (b.kind === BK.hearth || b.kind === BK.store)) dmin = Math.min(dmin, e.distToBld(b, nd.x, nd.z)); if (dmin > fd) { fd = dmin; far = e.jnode[w]; } }
      if (far >= 0) { const nd = e.nodes[far]; let placed = false; for (let r = 4; r < 11 && !placed; r += 1.5) for (let a = 0; a < 6.3 && !placed; a += 0.5) { const x = Math.round((nd.x + Math.cos(a) * r) * 2) / 2, z = Math.round((nd.z + Math.sin(a) * r) * 2) / 2; if (!e.canPlace(BK.store, x, z, t)) { const near = ws.filter(i => (e.job[i] === 1 || e.job[i] === 2) && Math.hypot(s.x[i] / FX - nd.x, s.z[i] / FX - nd.z) < 14).slice(0, 2); if (near.length) { this.cmd({ type: 'build', ids: near, kind: BK.store, x, z }); placed = true; } } } }
    }
    // --- lediga arbetare får jobb
    const total = Math.max(1, ws.length); const want = this.saving ? [0.4, 0.5, 0.1] : [0.6, 0.28, 0.12];
    for (const w of idle) {
      let bt = NT_MAT, bd = -9; for (const ty of [NT_MAT, NT_WOOD, NT_ORE]) { if (ty === NT_ORE && bars.length === 0) continue; const def = want[ty] * total - (cnt[ty] + (ty === NT_MAT ? cnt[NT_FIELD] : 0)); if (def > bd) { bd = def; bt = ty; } }
      let k = bt === NT_MAT ? e.nearestNode(NT_FIELD, hx, hz, 40, w) : -1;       const bush = bt === NT_MAT ? e.nearestNode(NT_MAT, hx, hz, 45, w) : -1; if (bt === NT_MAT && bush >= 0 && (k < 0 || (cnt[NT_FIELD] > cnt[NT_MAT]))) k = bush;
      if (bt !== NT_MAT) k = e.nearestNode(bt, hx, hz, 70, w);
      if (k < 0) k = e.nearestNode(NT_WOOD, hx, hz, 80, w);
      if (k >= 0) { this.cmd({ type: 'gather', ids: [w], node: k }); cnt[e.nodes[k].type]++; }
    }
    // --- armé
    for (const b of bars) {
      if (!b.done || b.queue.length >= 2 || (this.saving && e.pop(t) > 14)) continue;
      const order = types[1] * 0.5 <= types[2] * 0.83 ? [1, 2, 3] : [2, 1, 3]; if (types[3] * 5 > (types[1] + types[2] + 3) * 1.5) order.splice(order.indexOf(3), 1);
      for (const u of order) if (afford(UCOST[u]) && e.pop(t) < e.popCap(t) && (ws.length >= Math.min(cfg.workers, 12) || res(0) > 250)) { this.cmd({ type: 'train', ids: [], bld: b.id, utype: u }); types[u]++; break; }
    }
    // --- försvar och anfall
    const foes = this.sim.eco.buildings.filter(b => b.team !== t && !b.dead && b.kind !== BK.field);
    let threat = -1; const mine = e.buildings.filter(b => b.team === t && !b.dead && b.kind !== BK.field); if (mine.length) for (let i = 0; i < s.count && threat < 0; i++) { if (s.team[i] === t || !s.combat.alive[i]) continue; for (const b of mine) if (Math.hypot(s.x[i] / FX - b.x, s.z[i] / FX - b.z) < 18) { threat = i; break; } }
    const free = sol.filter(i => s.combat.tgt[i] < 0 && s.combat.tgtB[i] < 0 && s.ord[i] !== 2);
    if (threat >= 0) { const ids = free.filter(i => !s.combat.amove[i] || s.ord[i] === 0); if (ids.length) this.cmd({ type: 'move', ids, x: s.x[threat] / FX, z: s.z[threat] / FX, amove: true }); return; }
    const known = s.tick > 20 * 60 * 3.5 || foes.some(b => s.fog.at(t, b.x, b.z) > 0);
    if (!this.waving && sol.length >= Math.max(5, this.thr - Math.max(0, Math.floor((s.tick - cfg.grace) / (20 * 60 * 2))) * 2) && s.tick >= cfg.grace && known && foes.length) { this.waving = true; this.launched = sol.length; this.thr += cfg.waveGrow; }
    if (this.waving) {
      if (sol.length < Math.max(3, this.launched * 0.3) || !foes.length) { this.waving = false; return; }
      let cx = 0, cz = 0; for (const i of sol) { cx += s.x[i] / FX; cz += s.z[i] / FX; } cx /= sol.length; cz /= sol.length;
      let best = foes[0], bd = 1e18; for (const b of foes) { const d = (b.x - cx) ** 2 + (b.z - cz) ** 2 - (b.kind === BK.hearth ? 400 : 0); if (d < bd) { bd = d; best = b; } }
      const ids = free.filter(i => s.ord[i] === 0 || !s.combat.amove[i]); if (ids.length) this.cmd({ type: 'move', ids, x: best.x, z: best.z, amove: true });
    }
  }
}
