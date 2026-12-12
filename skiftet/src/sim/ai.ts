import { price, protects } from './harbor';
import type { Sim } from './sim';
import { FX } from './sim';
import { BK, BCOST, UCOST, NT_MAT, NT_WOOD, NT_ORE, NT_FIELD, FIELD_SLOTS } from './eco';

/** Datorn: spelar med samma regler och kommandon som spelaren, ingen resursfusk. Beslut var period:e tick. */
export interface AiCfg { name: string; persona?: number; workers: number; wave0: number; waveGrow: number; grace: number; period: number; barracks: number; armyCap?: number }
export const LEVELS: AiCfg[] = [
  { name: 'Lärling', workers: 9, wave0: 6, waveGrow: 2, grace: 20 * 60 * 8, period: 40, barracks: 1, armyCap: 7 },
  { name: 'Gesäll', workers: 20, wave0: 16, waveGrow: 3, grace: 20 * 60 * 5.5, period: 14, barracks: 2, armyCap: 24 },
  { name: 'Mästare', workers: 34, wave0: 24, waveGrow: 6, grace: 20 * 60 * 4, period: 6, barracks: 3 },
  { name: 'Veteran', workers: 44, wave0: 26, waveGrow: 6, grace: 20 * 60 * 4.5, period: 4, barracks: 5 },
];

/** Personligheter: Vargen pressar tidigt med små vågor, Bonden bygger ekonomi och kommer sent med stora vågor. */
export const PERSONAS = ['Vargen', 'Bonden', 'Skuggan', 'Förbundaren'];
export function makeCfg(level: number, persona: number): AiCfg {
  const b = { ...LEVELS[level], persona };
  if (persona === 1) return { ...b, name: b.name + ' (Bonden)', workers: b.workers + 4,
    wave0: Math.min(b.armyCap ?? 100, b.wave0 + 4), grace: b.grace + 1200 };
  if (persona === 2) return { ...b, name: b.name + ' (Skuggan)', wave0: Math.max(7, b.wave0 - 5), grace: b.grace - 20 * 30 };
  if (persona === 3) return { ...b, name: b.name + ' (Förbundaren)', wave0: b.wave0 + 3 };
  return { ...b, name: b.name + ' (Vargen)' };
}

export class Ai {
  private thr: number; private waving = false; private launched = 0;
  constructor(private sim: Sim, public team: number, public cfg: AiCfg, v = 0) { this.thr = cfg.wave0 + (v % 4) - 1; if (v) this.cfg = { ...cfg, workers: cfg.workers + (v % 3) * 2 - 2, grace: cfg.grace + ((v * 7) % 5 - 2) * 400 }; }
  private phase = 0; private stageT = 0; private stuck = new Map<number, { p: number; t: number }>();
  private persona() { return this.cfg.persona ?? 0; }
  private deadlines = new Map<string, number>();
  private due(task: string, interval: number) {
    if (this.sim.tick < (this.deadlines.get(task) ?? 0)) return false;
    this.deadlines.set(task, this.sim.tick + interval);
    return true;
  }
  // Minns bara byggnader som verkligen observerats. Alla ser startlägen på minikartan.
  private sightings = new Map<number, { kind: number; x: number; z: number }>();
  private scan() {
    const s = this.sim;
    for (const b of s.eco.buildings) {
      if (b.team === this.team || b.kind === BK.field || s.fog.at(this.team, b.x, b.z) !== 2) continue;
      if (b.dead) this.sightings.delete(b.id);
      else this.sightings.set(b.id, { kind: b.kind, x: b.x, z: b.z });
    }
    return [...this.sightings.values()];
  }
  private saveCost: number[] = [0, 0, 0]; private saving = false; private saveStart = -1; private saveCool = 0; private oreLack = false;
  private save(c: number[]) {
    const s = this.sim, t = this.team; if (this.saveStart < 0) this.saveStart = s.tick;
    if (s.tick - this.saveStart > 20 * 60 * 6) { this.saveStart = -1; this.saveCool = s.tick + 20 * 60 * 3; return; }
    this.saving = true; this.saveCost = c; this.oreLack = s.eco.res[t * 3 + 2] < c[2] + 40;
  }
  private skifte() {
    this.saving = false; this.oreLack = false; if (this.sim.tick < this.saveCool) return;
    const s = this.sim, sk = s.skifte, t = this.team; const c = sk.cost(t); if (!c || sk.follow[t] >= 0) return;
    if (s.scn?.shifts.some(a => !a.done)) return;
    const e = s.eco, afford = [0, 1, 2].every(k => e.res[t * 3 + k] >= c[k] + 40);
    if (sk.level[t] < sk.stage) { if (afford) { this.saveStart = -1; this.cmd({ type: 'shift', ids: [], kind: 0 }); } else this.save(c); return; }
    const when = 20 * 60 * [3.5, 7, 11, 15][sk.stage]; if (s.tick < when) return; if (!afford) { this.save(c); return; } this.saveStart = -1;
    const exposed = e.buildings.filter(b => b.team === t && !b.dead && sk.threatened(0, b.x, b.z));
    const floodEnemy = [...this.sightings.values()].some(b => sk.threatened(0, b.x, b.z));
    const storm = s.folk[t] === 3 && (sk.stage === 2 || e.res[t * 3 + 1] < 100);
    const wet = !exposed.length && (floodEnemy || (sk.sea < 0 && s.folk[t] !== 0));
    this.cmd({ type: 'shift', ids: [], kind: storm ? 2 : wet ? 0 : 1 });
  }
  private cmd(c: Parameters<Sim['command']>[0]) { this.sim.command({ ...c, ai: true, team: this.team }); }
  private spot(kind: number, hx: number, hz: number): { x: number; z: number } | null {
    const e = this.sim.eco;
    for (let r = 9; r < 34; r += 2.5) for (let a = 0; a < 6.3; a += 0.45) { const x = Math.round((hx + Math.cos(a) * r) * 2) / 2, z = Math.round((hz + Math.sin(a) * r) * 2) / 2; if (!e.canPlace(kind, x, z, this.team)) return { x, z }; }
    return null;
  }
  private shipping() {
    const s = this.sim, t = this.team, p = s.harbor.ports[t];
    if (!p || s.tick < 20 * (this.persona() === 0 ? 50 : 18) || !this.due('harbor', 80)) return;
    const wood = s.eco.res[t * 3 + 1], food = s.eco.res[t * 3], ore = s.eco.res[t * 3 + 2];
    const order = (kind: number) => this.cmd({ type:'harbor', ids:[], kind });
    const build = (k: number, keep = 35) => {
      if (s.harbor.reason(t, k) || wood < price(s,t,k) + keep) return false;
      order(k); return true;
    };
    if (!p.done[0]) { if (!this.saving) build(0); return; }
    const sk = s.skifte;
    const change = sk.revealed(t) ? sk.pending!.variant : -1;
    const sea = sk.sea + (change === 0 ? 1.5 : change === 1 ? -1.2 : 0);
    if (!protects(p,sea) && !p.done[6] && build(s.folk[t]===3 && sea<=1.5 ? 5 : 6, 0)) return;
    if (sea < 0 && !p.done[4] && build(4, 0)) return;
    if (p.pledge===1 && !s.harbor.reason(t,8)) { order(8); return; }
    if (food<35 && p.order) { order(11); return; }
    if (food>95) {
      const want = ore<100 && wood>130 ? 2 : 1;
      if (p.order!==want) { order(want+8); return; }
    }
    if (this.saving || p.blocked || p.cut) return;
    if (!p.pledge && food>170 && p.work!==6 && protects(p,sk.sea) && (sk.sea>=0 || p.done[4])) { order(7); return; }
    if (!p.done[1] && build(1)) return;
    if (this.persona()!==0 && !p.done[4] && build(4,130)) return;
    if (p.done[4] && !p.done[3]) build(3,180);
  }
  step() {
    const s = this.sim, e = s.eco, t = this.team, cfg = this.cfg;
    if ((s.tick + t * 3) % cfg.period !== 0) return;
    if (s.research.available(t) > 0) {
      const order = this.persona() === 3 && s.villages.on ? [1, 0, 2] : this.persona() === 1 ? [0, 2, 1] : [2, 0, 1];
      const kind = order.find(k => s.research.levels[t][k] < 2);
      if (kind !== undefined) this.cmd({ type: 'research', ids: [], kind });
    }
    this.skifte();
    this.shipping();
    const hearth = e.buildings.find(b => b.team === t && b.kind === BK.hearth && b.done && !b.dead);
    const res = (k: number) => e.res[t * 3 + k];
    const afford = (c: number[]) => res(0) >= c[0] && res(1) >= c[1] && res(2) >= c[2];
    const ws: number[] = [], sol: number[] = []; const cnt = [0, 0, 0, 0]; const types = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; const folk = s.folk[t];
    for (let i = 0; i < s.count; i++) { if (s.team[i] !== t || !s.combat.alive[i]) continue; types[s.type[i]]++; if (s.type[i] === 0) { ws.push(i); const j = e.job[i]; if (j >= 1 && j <= 3 && e.jnode[i] >= 0) cnt[e.nodes[e.jnode[i]].type]++; } else sol.push(i); }
    const idle = ws.filter(i => e.job[i] === 0 && s.ord[i] === 0);
    const bars = e.buildings.filter(b => b.team === t && b.kind === BK.barracks && !b.dead);
    const home = hearth ?? bars[0]; const hx = home ? home.x : 0, hz = home ? home.z : 0;
    // byggen som fastnat får hjälp, och glöms efter 90 s så att de inte blockerar allt annat
    for (const b of e.buildings) { if (b.team !== t || b.done || b.dead || b.kind === BK.field) continue; const m = this.stuck.get(b.id); if (!m || m.p !== b.prog) { this.stuck.set(b.id, { p: b.prog, t: s.tick }); continue; }
      if (s.tick - m.t > 600 && ws.length && this.due('assist' + b.id, 100)) { const near = ws.slice().sort((x, y) => Math.hypot(s.x[x] / FX - b.x, s.z[x] / FX - b.z) - Math.hypot(s.x[y] / FX - b.x, s.z[y] / FX - b.z)).slice(0, 3); this.cmd({ type: 'assist', ids: near, bld: b.id }); } }
    const building = e.buildings.some(b => b.team === t && !b.done && !b.dead && b.kind !== BK.field && !(this.stuck.has(b.id) && s.tick - this.stuck.get(b.id)!.t > 1800));
    // --- arbetare in
    if (hearth && ws.length + hearth.queue.length < cfg.workers && hearth.queue.length < 2 && !(this.saving && ws.length >= 14) && afford(UCOST[0]) && e.pop(t) < e.popCap(t)) this.cmd({ type: 'train', ids: [], bld: hearth.id, utype: 0 });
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
    const stores = e.buildings.filter(b => b.team === t && (b.kind === BK.store || b.kind === BK.camp) && !b.dead).length;
    if (!building && !this.saving && res(1) >= 60 && stores < 4 && ws.length >= 8) {
      let far = -1, fd = 15; for (const w of ws) { const j = e.job[w]; if (j < 1 || j > 3) continue; const nd = e.nodes[e.jnode[w]]; if (!nd || nd.type === NT_ORE) continue; let dmin = 1e9; for (const b of e.buildings) if (b.team === t && !b.dead && b.done && (b.kind === BK.hearth || b.kind === BK.store || b.kind === BK.camp)) dmin = Math.min(dmin, e.distToBld(b, nd.x, nd.z)); if (dmin > fd) { fd = dmin; far = e.jnode[w]; } }
      if (far >= 0) { const nd = e.nodes[far]; let placed = false; for (let r = 4; r < 11 && !placed; r += 1.5) for (let a = 0; a < 6.3 && !placed; a += 0.5) { const x = Math.round((nd.x + Math.cos(a) * r) * 2) / 2, z = Math.round((nd.z + Math.sin(a) * r) * 2) / 2; if (!e.canPlace(folk === 1 ? BK.camp : BK.store, x, z, t)) { const near = ws.filter(i => (e.job[i] === 1 || e.job[i] === 2) && Math.hypot(s.x[i] / FX - nd.x, s.z[i] / FX - nd.z) < 14).slice(0, 2); if (near.length) { this.cmd({ type: 'build', ids: near, kind: folk === 1 ? BK.camp : BK.store, x, z }); placed = true; } } } }
    }
    // --- lediga arbetare får jobb
    const total = Math.max(1, ws.length);
    // omfördela: överskott av en resurs och brist på en annan flyttar några arbetare
    if (ws.length >= 10) for (let k = 0; k < 3; k++) if (res(k) > 250) { let need = -1, lowest = 120; for (let q = 0; q < 3; q++) if (q !== k && res(q) < lowest && !(q === 2 && bars.length === 0)) { lowest = res(q); need = q; }
      if (need >= 0) { const mv = ws.filter(i => { const j = e.job[i]; return (j === 1 || j === 2) && e.jnode[i] >= 0 && (e.nodes[e.jnode[i]].type === k || (k === 0 && e.nodes[e.jnode[i]].type === NT_FIELD)); }).slice(0, 2); const tn = need === 0 ? NT_FIELD : need === 1 ? NT_WOOD : NT_ORE; for (const w of mv) { const nk = e.nearestNode(tn, hx, hz, 70, w); if (nk >= 0) this.cmd({ type: 'gather', ids: [w], node: nk }); } } }
    const want = this.saving ? (this.oreLack ? [0.4, 0.3, 0.3] : [0.4, 0.5, 0.1]) : [0.6, 0.28, 0.12];
    for (const w of idle) {
      let bt = NT_MAT, bd = -9; for (const ty of [NT_MAT, NT_WOOD, NT_ORE]) { if (ty === NT_ORE && bars.length === 0) continue; const def = want[ty] * total - (cnt[ty] + (ty === NT_MAT ? cnt[NT_FIELD] : 0)); if (def > bd) { bd = def; bt = ty; } }
      let k = bt === NT_MAT ? e.nearestNode(NT_FIELD, hx, hz, 40, w) : -1;       const bush = bt === NT_MAT ? e.nearestNode(NT_MAT, hx, hz, 45, w) : -1; if (bt === NT_MAT && bush >= 0 && (k < 0 || (cnt[NT_FIELD] > cnt[NT_MAT]))) k = bush;
      if (bt !== NT_MAT) k = e.nearestNode(bt, hx, hz, 70, w);
      if (k < 0) k = e.nearestNode(NT_WOOD, hx, hz, 80, w);
      if (k >= 0) { this.cmd({ type: 'gather', ids: [w], node: k }); cnt[e.nodes[k].type]++; }
    }
    // --- Förbund: försörj byar nära hemmet och släpp aldrig försörjningen om maten är tunn
    const vil = s.villages; if (vil.on && home && this.due('villages', cfg.period * (this.persona() === 3 ? 3 : 5))) {
      const mineN = vil.list.filter(v => v.owner === t).length;
      if (mineN < (this.persona() === 3 ? 5 : 4) && res(0) >= 60 + 140) { let bi = -1, bd = 1e9; vil.list.forEach((v, k) => { if (v.owner === t || (v.owner >= 0 && v.trust >= 25)) return; const d = Math.hypot(v.x - hx, v.z - hz); if (d < bd) { bd = d; bi = k; } }); if (bi >= 0) this.cmd({ type: 'feed', ids: [], kind: bi }); }
    }
    // --- folkens egna system
    if (home && !building && !this.saving) {
      if (folk === 1 && res(1) >= BCOST[BK.camp][1] && ws.length >= 8 && !e.buildings.some(b => b.team === t && b.kind === BK.camp && !b.dead)) {
        const p = this.spot(BK.camp, hx, hz), b = builder();
        if (p && b !== undefined) this.cmd({ type: 'build', ids: [b], kind: BK.camp, x: p.x, z: p.z });
      }
      if (folk === 0 && e.buildings.filter(b => b.team === t && b.kind === BK.tower && !b.dead).length < Math.min(1, Math.floor(s.tick / (20 * 60 * 3))) && res(1) >= 100 && res(2) >= 60) { const p = this.spot(BK.tower, hx, hz), b = builder(); if (p && b !== undefined) this.cmd({ type: 'build', ids: [b], kind: BK.tower, x: p.x, z: p.z }); }
      if (folk === 2 && !e.buildings.some(b => b.team === t && b.kind === BK.market && !b.dead) && res(1) >= 140 && ws.length >= 10) { const p = this.spot(BK.market, hx, hz), b = builder(); if (p && b !== undefined) this.cmd({ type: 'build', ids: [b], kind: BK.market, x: p.x, z: p.z }); }
    }
    if (folk === 2 && this.due('market', 400) && e.buildings.some(b => b.team === t && b.kind === BK.market && b.done && !b.dead)) {
      let hi = 0, lo = 0; for (let k = 1; k < 3; k++) { if (res(k) > res(hi)) hi = k; if (res(k) < res(lo)) lo = k; }
      if (res(hi) >= 450 && res(lo) < 130 && hi !== lo) this.cmd({ type: 'trade', ids: [], kind: hi * 3 + lo });
      const mk = e.buildings.find(b => b.team === t && b.kind === BK.market && b.done && !b.dead);
      if (mk && mk.queue.length < 2 && types[11] < 4 && sol.length >= 8 && afford(UCOST[11]) && e.pop(t) < e.popCap(t) && s.tick > 20 * 60 * 4) this.cmd({ type: 'train', ids: [], bld: mk.id, utype: 11 });
      if (mk && mk.queue.length < 2 && types[7] < 6 && sol.length >= this.thr - 8 && afford(UCOST[7]) && e.pop(t) < e.popCap(t) && s.tick >= cfg.grace - 20 * 60) this.cmd({ type: 'train', ids: [], bld: mk.id, utype: 7 });
    }
    if (folk === 1) { const cp = e.buildings.find(b => b.team === t && b.kind === BK.camp && b.done && !b.dead); if (cp && cp.queue.length < 2 && types[10] < 4 && sol.length >= 8 && afford(UCOST[10]) && e.pop(t) < e.popCap(t) && s.tick > 20 * 60 * 4 && this.due('camp', 100)) this.cmd({ type: 'train', ids: [], bld: cp.id, utype: 10 }); }
    if (folk === 3 && home && !building && !this.saving && s.tick > 20 * 60 * 4 && !e.buildings.some(b => b.team === t && b.kind === BK.beacon && !b.dead) && res(1) >= 130 && res(2) >= 50) { const p = this.spot(BK.beacon, hx, hz), b = builder(); if (p && b !== undefined) this.cmd({ type: 'build', ids: [b], kind: BK.beacon, x: p.x, z: p.z }); }
    // --- armé
    const affordU = (c: number[]) => afford(c) && (c !== UCOST[3] || s.skifte.level[t] > 0) && (!this.saving || [0, 1, 2].every(k => c[k] === 0 || res(k) >= this.saveCost[k] + 40));
    for (const b of bars) {
      if (!b.done || b.queue.length >= 2 || sol.length >= (cfg.armyCap ?? 999)) continue;
      const u2 = folk === 0 ? 9 : folk === 3 ? 12 : -1;
      if (u2 >= 0 && types[u2] < 4 && sol.length >= 8 && affordU(UCOST[u2]) && e.pop(t) < e.popCap(t) && s.tick > 20 * 60 * 4) { this.cmd({ type: 'train', ids: [], bld: b.id, utype: u2 }); types[u2]++; continue; }
      const uq = folk === 0 ? 5 : folk === 1 ? 6 : folk === 3 ? 8 : -1; const ucap = uq === 5 ? 1 : uq === 6 ? 7 : 5;
      if (uq >= 0 && types[uq] < ucap && sol.length >= 5 && affordU(UCOST[uq]) && e.pop(t) < e.popCap(t) && s.tick > 20 * 60 * 3) { this.cmd({ type: 'train', ids: [], bld: b.id, utype: uq }); types[uq]++; continue; }
      const order = types[1] * 0.5 <= types[2] * 0.83 ? [1, 2, 3] : [2, 1, 3]; if ((this.persona() === 0 || this.persona() === 2) && types[3] < (types[1] + types[2]) * 0.7) order.splice(0, 0, ...order.splice(order.indexOf(3), 1)); else if (types[3] * 5 > (types[1] + types[2] + 3) * 1.5) order.splice(order.indexOf(3), 1);
      for (const u of order) if (affordU(UCOST[u]) && e.pop(t) < e.popCap(t) && (ws.length >= Math.min(cfg.workers, 12) || res(0) > 250)) { this.cmd({ type: 'train', ids: [], bld: b.id, utype: u }); types[u]++; break; }
    }
    // --- försvar och anfall
    const foes = this.scan();
    let threat = -1; const mine = e.buildings.filter(b => b.team === t && !b.dead && b.kind !== BK.field); if (mine.length) for (let i = 0; i < s.count && threat < 0; i++) { if (s.team[i] === t || !s.combat.alive[i] || s.fog.at(t, s.wx(i), s.wz(i)) !== 2) continue; for (const b of mine) if (Math.hypot(s.x[i] / FX - b.x, s.z[i] / FX - b.z) < 18) { threat = i; break; } }
    const free = sol.filter(i => s.combat.tgt[i] < 0 && s.combat.tgtB[i] < 0 && s.ord[i] !== 2);
    if (threat >= 0) { const ids = free.filter(i => !s.combat.amove[i] || s.ord[i] === 0); if (ids.length) this.cmd({ type: 'move', ids, x: s.x[threat] / FX, z: s.z[threat] / FX, amove: true }); return; }
    const port=s.harbor.ports[t], rival=s.harbor.ports[1-t];
    if (port?.blocked && free.length && this.due('relief',180)) {
      this.cmd({type:'move',ids:free.slice(0,6),x:port.x+5,z:port.z+3,amove:true}); return;
    }
    // Kustlägen är allmänt kända. Endast en synlig kaj får utlösa en riktad räd.
    if (rival && this.persona()===2 && s.tick>=cfg.grace && free.length>=5 && this.due('harborScout',1100)) {
      const seen=s.fog.at(t,rival.x+3,rival.z)===2;
      if (!seen || rival.done[0]) {
        this.cmd({type:'move',ids:free.slice(0,seen?5:3),x:rival.x+5,z:rival.z+3,amove:true}); return;
      }
    }
    if (!foes.length && s.tick >= cfg.grace && free.length && this.due('scout', 400)) {
      const start = s.eco.startSites[1 - t];
      if (start) {
        const scouts = free.filter(i => !s.ord[i]).sort((a, b) => Number(s.type[b] === 3) - Number(s.type[a] === 3));
        const angle = Math.floor(s.tick / 400) * 2.4;
        const radius = s.fog.at(t, start.x, start.z) ? 16 : 0;
        if (scouts.length) this.cmd({ type: 'move', ids: scouts.slice(0, 2), x: start.x + Math.cos(angle) * radius, z: start.z + Math.sin(angle) * radius, amove: true });
      }
    }
    if (!this.waving && sol.length >= Math.max(5, this.thr - Math.max(0, Math.floor((s.tick - cfg.grace) / (20 * 60 * 2))) * 2) && s.tick >= cfg.grace && foes.length) { this.waving = true; this.phase = 0; this.stageT = s.tick; this.launched = sol.length; this.thr += cfg.waveGrow; }
    if (this.waving) {
      if (sol.length < Math.max(3, this.launched * (0.3)) || !foes.length) { this.waving = false; if (home) this.cmd({ type: 'move', ids: sol, x: hx + 4, z: hz + 4 }); return; }
      let cx = 0, cz = 0; for (const i of sol) { cx += s.x[i] / FX; cz += s.z[i] / FX; } cx /= sol.length; cz /= sol.length;
      let best = foes[0], bd = 1e18;
      if (s.villages.on) { const tv = s.villages.list.filter(v => v.owner >= 0 && v.owner !== t && v.trust >= 30).sort((a, b) => Math.hypot(a.x - cx, a.z - cz) - Math.hypot(b.x - cx, b.z - cz))[0]; if (tv && (this.persona() === 2 || s.tick % 2400 < 1500)) { const ids2 = free.filter(i => s.ord[i] === 0 || !s.combat.amove[i]); if (ids2.length) this.cmd({ type: 'move', ids: ids2, x: tv.x, z: tv.z, amove: true }); return; } } for (const b of foes) { const raid = this.persona() === 2 && (b.kind === BK.store || b.kind === BK.house || b.kind === BK.market) ? 900 : 0; const d = (b.x - cx) ** 2 + (b.z - cz) ** 2 - (b.kind === BK.hearth && !raid ? 400 : 0) - raid; if (d < bd) { bd = d; best = b; } }
      // samla styrkan på ett uppställningsställe 24 bort från målet innan anfallet, så att den kommer fram samtidigt
      if (this.phase === 0 && home) {
        const dx = hx - best.x, dz = hz - best.z, dl = Math.hypot(dx, dz) || 1, px = best.x + dx / dl * 24, pz = best.z + dz / dl * 24;
        let near = 0; for (const i of sol) if (Math.hypot(s.x[i] / FX - px, s.z[i] / FX - pz) < 11) near++;
        if (near >= sol.length * 0.8 || s.tick - this.stageT > 20 * 50) this.phase = 1;
        else { const ids0 = sol.filter(i => s.combat.tgt[i] < 0 && s.combat.tgtB[i] < 0 && Math.hypot(s.x[i] / FX - px, s.z[i] / FX - pz) > 9); if (ids0.length && (s.tick - this.stageT) % (cfg.period * 6) < cfg.period) this.cmd({ type: 'move', ids: ids0, x: px, z: pz, amove: true }); return; }
      }
      const ids = free.filter(i => s.ord[i] === 0 || !s.combat.amove[i]); if (ids.length) this.cmd({ type: 'move', ids, x: best.x, z: best.z, amove: true });
    }
  }
}
