import type { Sim } from './sim';
import { FX, expand } from './sim';
import { genScatter } from '../scatter';
import { PLACES, FOOT, ENEMY_SITE, footprintBlocked } from '../world';
import { BHP } from './combat';
import { MAP_SIZE } from '../mapsize';

/** Ekonomilagret: resurser, fyndigheter, byggnader, arbetarnas jobb och träningskö. Rent heltal i tillstånd, deterministiskt. */
export const RES = ['Mat', 'Virke', 'Malm'] as const;
export type NodeKind = 'cyp' | 'oli' | 'pin' | 'bus' | 'ore' | 'field' | 'reed' | 'sapl';
export interface RNode { x: number; z: number; type: 0 | 1 | 2 | 3; kind: NodeKind; idx: number; amt: number; alive: boolean; reach: number; bld: number }
export const NT_MAT = 0, NT_WOOD = 1, NT_ORE = 2, NT_FIELD = 3;
const GT = [14, 16, 18, 20];            // ticks per bärd enhet; råtakt 85, 75, 67 och 60 per minut, nettot efter gång blir nära 50 per minut
export const CARRY = 10;
export const FIELD_SLOTS = 5;

export const BK = { hearth: 0, house: 1, store: 2, field: 3, barracks: 4, tower: 5, camp: 6, market: 7, beacon: 8 } as const;
export const BNAME = ['Hjärta', 'Hus', 'Lager', 'Åker', 'Kasern', 'Torn', 'Läger', 'Marknad', 'Fyr'];
/** Folkens egna byggnader: Torn (A), Läger (B), Marknad (C). */
export const FOLK_BUILD: Record<number, number> = { 5: 0, 6: 1, 7: 2, 8: 3 };
export const BCOST: number[][] = [[0, 0, 0], [0, 40, 0], [0, 60, 0], [0, 60, 0], [0, 100, 0], [0, 100, 60], [0, 110, 0], [0, 120, 0], [0, 100, 40]];
export const BTIME = [0, 500, 600, 400, 1000, 700, 600, 700, 600];              // ticks med en byggare
export const BSIZE: [number, number][] = [[6.6, 5.2], [2.3, 2.2], [4.4, 3.3], [3.0, 2.5], [6.3, 3.5], [2.9, 2.9], [3.6, 3.2], [3.8, 3.0], [2.4, 2.4]];
export const POP_HOUSE = 8, POP_BASE = 20, POP_MAX = 150;
export const UCOST: number[][] = [[50, 0, 0], [60, 40, 0], [40, 50, 0], [70, 0, 30], [200, 0, 150], [0, 85, 50], [100, 40, 60], [0, 0, 40], [45, 25, 35], [60, 20, 25], [90, 30, 60], [0, 0, 85], [40, 40, 25]];
export const UTIME = [300, 400, 400, 440, 800, 620, 510, 220, 470, 510, 540, 450, 440];
export const UNAMES = ['Arbetare', 'Hållare', 'Kastare', 'Löpare', 'Hövding', 'Murbrytare', 'Ryttare', 'Hyrling', 'Stormbärare', 'Pansarvakt', 'Pilryttare', 'Livvakt', 'Vågbrytare'];
export const TRAINS: number[][] = [[0], [], [], [], [1, 2, 3], [], [0, 1, 2], []];
/** Folkens egna enheter och var de tränas: [byggnadstyp, enhet]. */
export const FOLK_UNITS: number[][][] = [[[4, 5], [4, 9]], [[4, 6], [6, 6], [6, 10]], [[7, 7], [7, 11]], [[4, 8], [4, 12]]];
export const HIRE_TICKS = 20 * 60 * 5;   // vilka enheter varje byggnadstyp tränar (per kind)
const PROG = [0, 10, 17, 23, 28, 32, 36, 40];

export interface Bld {
  id: number; kind: number; team: number; x: number; z: number; c: number; s: number; hw: number; hd: number; cz: number;
  prog: number; total: number; done: boolean; dead?: boolean; queue: number[]; timer: number; rx: number; rz: number; rnode: number; hp: number;
}
export interface Ev { kind: 'msg' | 'depleted' | 'built' | 'trained' | 'shot' | 'died' | 'destroyed' | 'shift' | 'node'; text?: string; node?: number; bld?: number; unit?: number }

export class Eco {
  nodes: RNode[] = []; buildings: Bld[] = []; res = new Int32Array(6); events: Ev[] = [];
  job: Uint8Array; jnode: Int32Array; carry: Uint8Array; ctype: Uint8Array; jtimer: Uint16Array; jtry: Uint8Array;
  constructor(private sim: Sim) {
    const c = sim.cap; this.job = new Uint8Array(c); this.jnode = new Int32Array(c).fill(-1); this.carry = new Uint8Array(c); this.ctype = new Uint8Array(c); this.jtimer = new Uint16Array(c); this.jtry = new Uint8Array(c);
  }
  grow(size: number) {
    this.job = expand(this.job, size); this.jnode = expand(this.jnode, size, -1);
    this.carry = expand(this.carry, size); this.ctype = expand(this.ctype, size);
    this.jtimer = expand(this.jtimer, size); this.jtry = expand(this.jtry, size);
    this.jbld = expand(this.jbld, size);
  }
  // Ett hus äger exakt de rutor som togs i anspråk när det byggdes.
  private cells = new Map<number, number[]>();
  private occupancy = new Uint16Array(this.sim.grid.n ** 2);
  occupied(k: number) { return this.occupancy[k] > 0; }
  private occupy(id: number, cells: number[]) {
    this.cells.set(id, cells);
    for (const k of cells) { this.occupancy[k]++; this.sim.grid.blocked[k] = 1; }
  }
  /** Startläge: byn, fyndigheter och startresurser för lag 0 och 1. */
  setupWorld(cos: (a: number) => number, sin: (a: number) => number) {
    const sc = genScatter();
    const hub = { x: 4, z: 0 }; const E = this.findEnemySite(); this.enemy = E;
    const dh = (a: { x: number; z: number }, h: { x: number; z: number }) => (a.x - h.x) ** 2 + (a.z - h.z) ** 2;
    const d2 = (a: { x: number; z: number }) => E ? Math.min(dh(a, hub), dh(a, E)) : dh(a, hub);
    const addTrees = (list: { x: number; z: number }[], kind: NodeKind) => list.forEach((t, idx) => { if (d2(t) < (MAP_SIZE ? 68 : 55) ** 2) this.nodes.push({ x: t.x, z: t.z, type: NT_WOOD, kind, idx, amt: 40, alive: true, reach: 2.7, bld: -1 }); });
    addTrees(sc.cyp, 'cyp'); addTrees(sc.oli, 'oli'); addTrees(sc.pin, 'pin');
    sc.bus.forEach((t, idx) => { if (d2(t) < (MAP_SIZE ? 46 : 38) ** 2) this.nodes.push({ x: t.x, z: t.z, type: NT_MAT, kind: 'bus', idx, amt: 150, alive: true, reach: 1.7, bld: -1 }); });
    const bigRocks = sc.rocks.map((r, idx) => ({ r, idx })).filter(o => o.r.s > 1.2);
    const pick = (h: { x: number; z: number }) => bigRocks.filter(o => dh(o.r, h) < 70 * 70).sort((a, b) => dh(a.r, h) - dh(b.r, h) || a.idx - b.idx).slice(0, MAP_SIZE ? 10 : 8);
    const oreSet = new Map<number, { r: { x: number; z: number; s: number }; idx: number }>(); for (const o of pick(hub)) oreSet.set(o.idx, o); if (E) for (const o of pick(E)) oreSet.set(o.idx, o);
    const ores = [...oreSet.values()].sort((a, b) => a.idx - b.idx);
    for (const o of ores) this.nodes.push({ x: o.r.x, z: o.r.z, type: NT_ORE, kind: 'ore', idx: o.idx, amt: 400, alive: true, reach: o.r.s * 0.85 + 2.2, bld: -1 });
    // byn som redan står
    const pid = (id: string) => PLACES.find(p => p.id === id)!;
    for (const f of FOOT) {
      const p = pid(f.id); const kind = f.id === 'hearth' ? 0 : f.id.startsWith('house') ? 1 : f.id === 'store' ? 2 : f.id === 'barracks' ? 4 : 5;
      const hw = f.r ?? f.hw, hd = f.r ?? f.hd;
      const g = this.sim.grid, cells: number[] = [];
      const r = Math.ceil(hw + hd + Math.abs(f.cz) + 1);
      for (let j = Math.floor(p.z - g.oz) - r; j <= p.z - g.oz + r; j++)
        for (let i = Math.floor(p.x - g.ox) - r; i <= p.x - g.ox + r; i++)
          if (i >= 0 && j >= 0 && i < g.n && j < g.n && footprintBlocked(g.ox + i + 0.5, g.oz + j + 0.5, 0.1, f.id)) cells.push(j * g.n + i);
      this.occupy(this.buildings.length, cells);
      this.buildings.push({ id: this.buildings.length, kind, team: 0, x: p.x, z: p.z, c: cos(p.rot), s: sin(p.rot), hw, hd, cz: f.cz, prog: 1, total: 1, done: true, queue: [], timer: 0, rx: p.x, rz: p.z + 8, rnode: -1, hp: BHP[kind] });
    }
    for (const id of ['field1', 'field2']) { const p = pid(id); this.addField(p.x, p.z, true); }
    if (E) this.buildEnemyBase(E);
    this.startSites = [0, 1].map(t => {
      const h = this.buildings.find(b => b.team === t && b.kind === BK.hearth);
      return h && { x: h.x, z: h.z };
    });
    for (let t = 0; t < 2; t++) { this.res[t * 3] = 250; this.res[t * 3 + 1] = 250; this.res[t * 3 + 2] = 60; }
  }
  startSites: ({ x: number; z: number } | undefined)[] = [];
  enemy: { x: number; z: number } | null = null;
  /** Nåbar plats långt från byn där en hel bas ryms. */
  private findEnemySite(): { x: number; z: number } | null { return ENEMY_SITE; }
  private buildEnemyBase(E: { x: number; z: number }) {
    for (let r = 0; r < 14 && !this.buildings.some(b => b.team === 1 && b.kind === 0); r += 2) for (let a = 0; a < (r ? 6.3 : 0.1) && !this.buildings.some(b => b.team === 1 && b.kind === 0); a += 0.6) this.placeBuilding(0, 1, Math.round((E.x + Math.cos(a) * r) * 2) / 2, Math.round((E.z + Math.sin(a) * r) * 2) / 2);
    const want = [2, 4, 1, 1, 1, 3, 3];
    for (const kind of want) { let ok = false; for (let r = 9; r < 30 && !ok; r += 2.5) for (let a = 0; a < 6.3 && !ok; a += 0.5) ok = !!this.placeBuilding(kind, 1, Math.round((E.x + Math.cos(a) * r) * 2) / 2, Math.round((E.z + Math.sin(a) * r) * 2) / 2); }
  }
  private addField(x: number, z: number, done: boolean, team = 0) {
    const [hw, hd] = BSIZE[BK.field];
    const b: Bld = { id: this.buildings.length, kind: BK.field, team, x, z, c: 1, s: 0, hw, hd, cz: 0, prog: done ? 1 : 0, total: BTIME[BK.field] * 10, done, queue: [], timer: 0, rx: x, rz: z, rnode: -1, hp: BHP[BK.field] };
    this.buildings.push(b);
    this.nodes.push({ x, z, type: NT_FIELD, kind: 'field', idx: b.id, amt: 1 << 28, alive: done, reach: 2.2, bld: b.id });
    return b;
  }
  popCap(team: number) { let c = POP_BASE; for (const b of this.buildings) if (b.team === team && b.done && !b.dead && b.kind === BK.house) c += POP_HOUSE + 2 * this.sim.research.levels[team][1]; else if (b.team === team && b.done && !b.dead && b.kind === BK.camp) c += 4; return Math.min(POP_MAX, c); }
  pop(team: number, withQueue = true) { let n = 0; const s = this.sim; for (let i = 0; i < s.count; i++) if (s.team[i] === team && s.combat.alive[i]) n++; if (withQueue) for (const b of this.buildings) if (b.team === team && !b.dead) n += b.queue.length; return n; }
  nodeOfField(bi: number) { return this.nodes.findIndex(n => n.bld === bi); }

  // --- geometri
  private local(b: Bld, x: number, z: number) { const dx = x - b.x, dz = z - b.z; return { lx: dx * b.c - dz * b.s, lz: dx * b.s + dz * b.c - b.cz }; }
  distToBld(b: Bld, x: number, z: number) { const { lx, lz } = this.local(b, x, z); const ex = Math.max(Math.abs(lx) - b.hw, 0), ez = Math.max(Math.abs(lz) - b.hd, 0); return Math.sqrt(ex * ex + ez * ez); }
  /** Punkt vid byggnadens kant närmast (x,z). */
  edgePoint(b: Bld, x: number, z: number) {
    const { lx, lz } = this.local(b, x, z); const m = 0.9;
    const ex = Math.max(-(b.hw + m), Math.min(b.hw + m, lx)), ez = Math.max(-(b.hd + m), Math.min(b.hd + m, lz));
    let px = ex, pz = ez;
    if (Math.abs(lx) <= b.hw + m && Math.abs(lz) <= b.hd + m) { if (b.hd - Math.abs(lz) < b.hw - Math.abs(lx)) pz = lz >= 0 ? b.hd + m : -b.hd - m; else px = lx >= 0 ? b.hw + m : -b.hw - m; }
    const zz = pz + b.cz;
    return { x: b.x + px * b.c + zz * b.s, z: b.z - px * b.s + zz * b.c };
  }
  canPlace(kind: number, x: number, z: number, team: number): string | null {
    const [hw, hd] = BSIZE[kind]; const s = this.sim, g = s.grid;
    for (const b of this.buildings) { if (b.dead) continue; if (b.kind === BK.field && kind !== BK.field) continue; const ex = Math.abs(x - b.x) - (hw + b.hw), ez = Math.abs(z - b.z) - (hd + b.hd); if (b.c === 1 && ex < 0.2 && ez < 0.2) return 'Något står i vägen'; if (b.c !== 1 && Math.hypot(x - b.x, z - b.z) < b.hw + b.hd + Math.max(hw, hd) * 0.5) return 'Något står i vägen'; }
    const i0 = Math.floor(x - hw - 0.2 - g.ox), i1 = Math.floor(x + hw + 0.2 - g.ox), j0 = Math.floor(z - hd - 0.2 - g.oz), j1 = Math.floor(z + hd + 0.2 - g.oz);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { if (i < 0 || j < 0 || i >= g.n || j >= g.n || g.blocked[j * g.n + i] || s.harbor.reserved(g.ox+i+.5,g.oz+j+.5)) return 'Marken går inte att bygga på'; }
    for (let i = 0; i < s.count; i++) { if (!s.combat.alive[i]) continue; const ux = s.x[i] / FX, uz = s.z[i] / FX; const col = Math.floor(ux - g.ox), row = Math.floor(uz - g.oz);
      // En byggnad spärrar även de delar av yttersta rutan som ligger utanför modellen.
      if ((Math.abs(ux - x) < hw + 0.5 && Math.abs(uz - z) < hd + 0.5) ||
          (kind !== BK.field && col >= i0 && col <= i1 && row >= j0 && row <= j1)) return 'Något står i vägen';
    }
    void team; return null;
  }
  private stamp(b: Bld) {
    const g = this.sim.grid; const i0 = Math.floor(b.x - b.hw - 0.2 - g.ox), i1 = Math.floor(b.x + b.hw + 0.2 - g.ox), j0 = Math.floor(b.z - b.hd - 0.2 - g.oz), j1 = Math.floor(b.z + b.hd + 0.2 - g.oz);
    const cells: number[] = [];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) cells.push(j * g.n + i);
    this.occupy(b.id, cells);
    this.sim.invalidateFlows();
  }

  // --- kommandon
  msg(t: string, team: number) { if (team === 0) this.events.push({ kind: 'msg', text: t }); }
  private canAfford(team: number, c: number[]) { for (let k = 0; k < 3; k++) if (this.res[team * 3 + k] < c[k]) return k; return -1; }
  private pay(team: number, c: number[], sign: number) { for (let k = 0; k < 3; k++) this.res[team * 3 + k] -= sign * c[k]; }
  clear(id: number) { this.job[id] = 0; this.jnode[id] = -1; }
  private workers(ids: number[]) { const s = this.sim; return ids.filter(i => i >= 0 && i < s.count && s.type[i] === 0).sort((a, b) => a - b); }
  gather(ids: number[], node: number, manual = false) {
    const n = this.nodes[node]; if (!n || !n.alive) return; const s = this.sim;
    for (const i of this.workers(ids)) {
      if (n.type === NT_FIELD && this.fieldCount(node, i) >= FIELD_SLOTS) { this.msg('Åkern är full', s.team[i]); continue; }
      if (manual && s.team[i] === 0) s.progress.gathered = true;
      if (this.ctype[i] !== n.type) this.carry[i] = 0; this.ctype[i] = n.type;
      this.job[i] = 1; this.jnode[i] = node; this.jtry[i] = 0; this.orderTo(i, n.x, n.z);
    }
  }
  private fieldCount(node: number, except = -1) { let c = 0; for (let i = 0; i < this.sim.count; i++) if (i !== except && this.job[i] >= 1 && this.job[i] <= 3 && this.jnode[i] === node) c++; return c; }
  private orderTo(i: number, x: number, z: number) { this.sim.orderMove([i], x, z); }
  build(ids: number[], kind: number, x: number, z: number) {
    const ws = this.workers(ids); if (!ws.length) return; const team = this.sim.team[ws[0]];
    if (kind < 1 || kind > 8) return; if (FOLK_BUILD[kind] !== undefined && FOLK_BUILD[kind] !== this.sim.folk[team]) { this.msg('Inte ditt folks byggnad', team); return; }
    const why = this.canPlace(kind, x, z, team); if (why) { this.msg(why, team); return; }
    const lack = this.canAfford(team, BCOST[kind]); if (lack >= 0) { this.msg('För lite ' + RES[lack], team); return; }
    this.pay(team, BCOST[kind], 1);
    let b: Bld;
    if (kind === BK.field) b = this.addField(x, z, false, team);
    else { const [hw, hd] = BSIZE[kind]; b = { id: this.buildings.length, kind, team, x, z, c: 1, s: 0, hw, hd, cz: 0, prog: 0, total: BTIME[kind] * 10, done: false, queue: [], timer: 0, rx: x, rz: z + hd + 2, rnode: -1, hp: BHP[kind] }; this.buildings.push(b); this.stamp(b); }
    this.assist(ws, b.id);
  }
  assist(ids: number[], bi: number) {
    const b = this.buildings[bi]; if (!b || b.done || b.dead) return;
    for (const i of this.workers(ids)) { this.job[i] = 4; this.jnode[i] = bi; this.jtry[i] = 0; const p = this.edgePoint(b, this.sim.x[i] / FX, this.sim.z[i] / FX); this.orderTo(i, p.x, p.z); }
  }
  train(bi: number, ut: number) {
    const b = this.buildings[bi]; if (!b || !b.done || b.dead) return;
    if (!this.trainable(b).includes(ut)) return;
    if (b.queue.length >= 5) { this.msg('Kön är full', b.team); return; }
    if (ut === 3 && this.sim.skifte.level[b.team] < 1) { this.msg('Löpare kräver Skifte I', b.team); return; }
    const lack = this.canAfford(b.team, UCOST[ut]); if (lack >= 0) { this.msg('För lite ' + RES[lack], b.team); return; }
    if (this.pop(b.team) >= this.popCap(b.team)) { this.msg('Bygg fler hus', b.team); return; }
    this.pay(b.team, UCOST[ut], 1); b.queue.push(ut); if (b.queue.length === 1) b.timer = UTIME[ut];
  }
  /** Vad en byggnad kan träna, inklusive folkets egna enheter. */
  trainable(b: Bld): number[] {
    const out = (TRAINS[b.kind] ?? []).slice(); for (const [k, u] of FOLK_UNITS[this.sim.folk[b.team]] ?? []) if (k === b.kind && !out.includes(u)) out.push(u); return out;
  }
  /** Hamnstäderna: växla 100 av en resurs mot 75 av en annan vid Marknad. kind = från * 3 + till. */
  trade(team: number, kind: number) {
    if (this.sim.folk[team] !== 2) return; const from = Math.floor(kind / 3), to = kind % 3; if (from === to || from > 2 || to > 2) return;
    if (!this.buildings.some(b => b.team === team && b.kind === BK.market && b.done && !b.dead)) { this.msg('Du behöver en Marknad', team); return; }
    if (this.res[team * 3 + from] < 100) { this.msg('För lite ' + RES[from], team); return; }
    this.res[team * 3 + from] -= 100; this.res[team * 3 + to] += 75;
  }
  /** Stäppvandrarna: packa ett Läger och få tillbaka 50 Virke, så att det kan byggas om någon annanstans. */
  pack(bi: number, team: number) {
    const b = this.buildings[bi]; if (!b || b.dead || b.team !== team || b.kind !== BK.camp || !b.done) return;
    this.destroy(bi); this.res[team * 3 + 1] += 50; this.msg('Lägret packat, 50 Virke tillbaka', team);
  }
  cancel(bi: number, slot: number) {
    const b = this.buildings[bi]; if (!b || slot < 0 || slot >= b.queue.length) return;
    this.pay(b.team, UCOST[b.queue[slot]], -1); b.queue.splice(slot, 1); if (slot === 0 && b.queue.length) b.timer = UTIME[b.queue[0]];
  }
  rally(bi: number, x: number, z: number, node: number) { const b = this.buildings[bi]; if (!b) return; b.rx = x; b.rz = z; b.rnode = node; }

  // --- tick
  nearestNode(type: number, x: number, z: number, maxD: number, from: number): number {
    let best = -1, bd = maxD * maxD;
    for (let k = 0; k < this.nodes.length; k++) { const n = this.nodes[k]; if (!n.alive || n.type !== type) continue; const d = (n.x - x) ** 2 + (n.z - z) ** 2; if (d < bd || (d === bd && best >= 0 && k < best)) { if (type === NT_FIELD && this.fieldCount(k, from) >= FIELD_SLOTS) continue; bd = d; best = k; } }
    return best;
  }
  private dropoffFor(team: number, x: number, z: number): number {
    let best = -1, bd = 1e18;
    for (const b of this.buildings) { if (b.dead || b.team !== team || !b.done || (b.kind !== BK.hearth && b.kind !== BK.store && b.kind !== BK.camp)) continue; const d = this.distToBld(b, x, z); if (d < bd) { bd = d; best = b.id; } }
    return best;
  }
  step() {
    const s = this.sim; const cnt = new Int32Array(this.buildings.length);
    for (let i = 0; i < s.count; i++) {
      if (!s.combat.alive[i]) continue;
      const j = this.job[i]; if (!j) continue;
      const ux = s.x[i] / FX, uz = s.z[i] / FX;
      if (j === 1) {
        let n = this.nodes[this.jnode[i]];
        if (!n || !n.alive) { const k = n ? this.nearestNode(n.type, n.x, n.z, 12, i) : -1; if (k < 0) { this.job[i] = this.carry[i] ? 0 : 0; this.jnode[i] = -1; if (this.carry[i]) this.toDrop(i); continue; } this.jnode[i] = k; n = this.nodes[k]; this.orderTo(i, n.x, n.z); this.jtry[i] = 0; continue; }
        if (s.ord[i] === 0) {
          if (Math.sqrt((n.x - ux) ** 2 + (n.z - uz) ** 2) <= n.reach) { this.job[i] = 2; this.jtimer[i] = 0; }
          else if (this.jtry[i]++ < 8) this.orderTo(i, n.x, n.z); else this.clear(i);
        }
      } else if (j === 2) {
        const n = this.nodes[this.jnode[i]];
        if (!n || !n.alive) { if (this.carry[i]) this.toDrop(i); else this.job[i] = 1; continue; }
        if (++this.jtimer[i] * this.gatherPct(i) >= GT[n.type] * 100) {
          this.jtimer[i] = 0; this.carry[i]++; this.ctype[i] = n.type === NT_FIELD ? NT_MAT : n.type;
          if (n.type !== NT_FIELD && --n.amt <= 0) { n.alive = false; this.events.push({ kind: 'depleted', node: this.jnode[i] }); }
          if (this.carry[i] >= CARRY + 2 * s.research.levels[s.team[i]][0]) this.toDrop(i);
        }
      } else if (j === 3) {
        const b = this.buildings[this.jbld[i]];
        if (!b || b.dead) { this.toDrop(i); continue; }
        if (s.ord[i] === 0) {
          if (this.distToBld(b, ux, uz) <= 1.9) {
            const rk = this.ctype[i] === NT_FIELD ? 0 : this.ctype[i]; this.res[s.team[i] * 3 + rk] += this.carry[i]; this.carry[i] = 0;
            if (s.hasNext(i)) { this.clear(i); continue; }
            const n = this.nodes[this.jnode[i]]; this.job[i] = 1; this.jtry[i] = 0;
            if (n && n.alive) this.orderTo(i, n.x, n.z); else { const k = n ? this.nearestNode(n.type, n.x, n.z, 12, i) : -1; if (k >= 0) { this.jnode[i] = k; this.orderTo(i, this.nodes[k].x, this.nodes[k].z); } else this.clear(i); }
          } else if (this.jtry[i]++ < 8) { const p = this.edgePoint(b, ux, uz); this.orderTo(i, p.x, p.z); } else this.clear(i);
        }
      } else if (j === 4) {
        const b = this.buildings[this.jnode[i]]; if (!b || b.done || b.dead) { this.finishBuilder(i, b); continue; }
        if (s.ord[i] === 0) { if (this.distToBld(b, ux, uz) <= 1.9) this.job[i] = 5; else if (this.jtry[i]++ < 8) { const p = this.edgePoint(b, ux, uz); this.orderTo(i, p.x, p.z); } else this.clear(i); }
      } else if (j === 5) {
        const b = this.buildings[this.jnode[i]]; if (!b || b.done || b.dead) { this.finishBuilder(i, b); continue; }
        cnt[b.id]++;
      }
    }
    for (const b of this.buildings) {
      if (b.dead) continue;
      if (!b.done && cnt[b.id]) {
        b.prog += PROG[Math.min(cnt[b.id], 7)];
        if (b.prog >= b.total) { b.done = true; b.prog = b.total; if (b.team === 0) s.progress.built[b.kind]++; if (b.kind === BK.field) { const k = this.nodeOfField(b.id); if (k >= 0) this.nodes[k].alive = true; } this.events.push({ kind: 'built', bld: b.id }); }
      }
      if (b.done && b.queue.length) {
        if (--b.timer <= 0) {
          const ut = b.queue[0], id = this.spawnAt(b, ut);
          if (id < 0) { b.timer = 1; continue; }
          b.queue.shift();
          if (b.team === 0) s.progress.trained[ut === 0 ? 0 : 1]++;
          if (b.queue.length) b.timer = UTIME[b.queue[0]];
          if (id >= 0) { this.events.push({ kind: 'trained', unit: id, bld: b.id }); if (b.rnode >= 0 && ut === 0 && this.nodes[b.rnode]?.alive) this.gather([id], b.rnode); else if (b.rx !== b.x || b.rz !== b.z) this.sim.orderMove([id], b.rx, b.rz); }
        }
      }
    }
  }
  jbld = new Int32Array(this.sim.cap);
  /** Skördefart i procent: Palatsfolkets närhetsbonus när arbetaren är nära det egna Hjärtat. */
  private gatherPct(i: number): number {
    const s = this.sim, t = s.team[i]; if (s.folk[t] === 2) return 114; if (s.folk[t] === 3) return 116; if (s.folk[t] !== 0) return 100;
    if (s.skifte.sea > 0.4) return 100;   // Palatsfolket tappar sin skördebonus när kartan är Vått
    const h = this.buildings.find(b => b.team === t && b.kind === BK.hearth && !b.dead); if (!h) return 100;
    const dx = s.x[i] / FX - h.x, dz = s.z[i] / FX - h.z; return dx * dx + dz * dz < 20 * 20 ? 120 : 100;
  }
  private toDrop(i: number) {
    const s = this.sim; const ux = s.x[i] / FX, uz = s.z[i] / FX; const bi = this.dropoffFor(s.team[i], ux, uz);
    if (bi < 0) { this.job[i] = 0; return; }
    this.job[i] = 3; this.jbld[i] = bi; this.jtry[i] = 0; const p = this.edgePoint(this.buildings[bi], ux, uz); this.orderTo(i, p.x, p.z);
  }
  private finishBuilder(i: number, b: Bld | undefined) {
    this.job[i] = 0;
    if (b && b.kind === BK.field && b.done) { const k = this.nodeOfField(b.id); if (k >= 0) this.gather([i], k); }
  }
  /** Förstör en byggnad: frigör rutorna och stoppar produktion. */
  destroy(bi: number) {
    const b = this.buildings[bi]; if (!b || b.dead) return; b.dead = true; b.queue.length = 0; b.hp = 0;
    const g = this.sim.grid;
    if (b.kind !== BK.field) {
      for (const k of this.cells.get(b.id) ?? []) {
        this.occupancy[k]--;
        g.blocked[k] = this.occupied(k) || g.terrain?.[k] || g.water?.[k] ? 1 : 0;
      }
      this.cells.delete(b.id);
      this.sim.invalidateFlows();
    } else { const k = this.nodeOfField(bi); if (k >= 0) this.nodes[k].alive = false; }
    this.events.push({ kind: 'destroyed', bld: bi });
  }
  /** Sätter ut en färdig byggnad direkt (utposter, AI-baser). */
  placeBuilding(kind: number, team: number, x: number, z: number): Bld | null {
    if (this.canPlace(kind, x, z, team)) return null;
    const [hw, hd] = BSIZE[kind]; const b: Bld = { id: this.buildings.length, kind, team, x, z, c: 1, s: 0, hw, hd, cz: 0, prog: 1, total: 1, done: true, queue: [], timer: 0, rx: x, rz: z + hd + 2, rnode: -1, hp: BHP[kind] };
    if (kind === BK.field) { this.buildings.push(b); this.nodes.push({ x, z, type: NT_FIELD, kind: 'field', idx: b.id, amt: 1 << 28, alive: true, reach: 2.2, bld: b.id }); return b; }
    this.buildings.push(b); this.stamp(b); return b;
  }
  private spawnAt(b: Bld, ut: number): number {
    const s = this.sim; const p = this.edgePoint(b, b.x + b.s * 20 + 0, b.z + b.c * 20);   // framsidan
    const c = s.cellOf(p.x, p.z); const cell = s.freeCell(c.i, c.j); const g = s.grid;
    if (g.blocked[cell]) return -1;
    return s.spawn(ut as 0, b.team, g.ox + (cell % g.n) + 0.5, g.oz + ((cell / g.n) | 0) + 0.5);
  }
  /** Startjobb: två arbetare per åker, resten på närmaste träd. */
  autoStart(team: number) {
    const s = this.sim; const ws: number[] = []; for (let i = 0; i < s.count; i++) if (s.team[i] === team && s.type[i] === 0) ws.push(i);
    const hub = this.buildings.find(b => b.team === team && b.kind === BK.hearth); if (!hub) return;
    const fields = this.nodes.map((n, k) => ({ n, k })).filter(o => o.n.kind === 'field' && o.n.alive && this.buildings[o.n.bld].team === team).sort((a, b) => ((a.n.x - hub.x) ** 2 + (a.n.z - hub.z) ** 2) - ((b.n.x - hub.x) ** 2 + (b.n.z - hub.z) ** 2));
    let w = 0; for (const f of fields.slice(0, 2)) { this.gather(ws.slice(w, w + 2), f.k); w += 2; }
    const tk = this.nearestNode(NT_WOOD, hub.x, hub.z, 60, -1); if (tk >= 0) this.gather(ws.slice(w), tk);
  }
  idleWorkers(team: number): number[] { const r: number[] = []; const s = this.sim; for (let i = 0; i < s.count; i++) if (s.team[i] === team && s.combat.alive[i] && s.type[i] === 0 && this.job[i] === 0 && s.ord[i] === 0) r.push(i); return r; }
  hash(mix: (v: number) => void) {
    for (let k = 0; k < 6; k++) mix(this.res[k]);
    for (const b of this.buildings) mix(b.hp);
    for (const n of this.nodes) { mix(n.amt); mix(n.alive ? 1 : 0); }
    for (const b of this.buildings) { mix(b.prog); mix(b.done ? 1 : 0); mix(b.queue.length); mix(b.timer); }
    for (let i = 0; i < this.sim.count; i++) { mix(this.job[i]); mix(this.carry[i]); mix(this.jnode[i]); }
  }
}
