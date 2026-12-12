import { Harbors } from './harbor';
import { Research } from './research';
import type { Grid } from './grid';
import { Eco } from './eco';
import { Combat } from './combat';
import { Fog } from './fog';
import { Villages } from './villages';
import { Skifte } from './skifte';
import { evalMission } from './missions';

/** Deterministisk simulering. Inga DOM-beroenden, inga Math.random, Date eller trigonometri. */
export const TICK_HZ = 20;
export const DT = 1 / TICK_HZ;
export const FX = 256;

export type UType = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;   // 0 arbetare, 1 hållare, 2 kastare, 3 löpare, 4 hövding
export const SPEED = [1.4, 1.7, 1.9, 2.8, 1.9, 1.3, 3.3, 2.5, 1.8, 1.5, 3.2, 2.2, 1.9];
export const TYPE_NAMES = ['worker', 'holder', 'slinger', 'runner', 'chief'] as const;

export interface Cmd { type: 'move' | 'stop' | 'gather' | 'build' | 'assist' | 'train' | 'cancel' | 'rally' | 'attack' | 'shift' | 'trade' | 'pack' | 'feed' | 'research' | 'harbor'; ids: number[]; append?: boolean; formation?: number; x?: number; z?: number; node?: number; kind?: number; bld?: number; utype?: number; slot?: number; target?: number; tbld?: number; amove?: boolean; ai?: boolean; team?: number }
export interface LoggedCmd extends Cmd { tick: number }

interface Flow { dir: Uint8Array; cost: Int32Array; key: number }
const DX = [1, 1, 0, -1, -1, -1, 0, 1], DZ = [0, 1, 1, 1, 0, -1, -1, -1];
const DC = [10, 14, 10, 14, 10, 14, 10, 14];
const VX = [1, 0.70710678, 0, -0.70710678, -1, -0.70710678, 0, 0.70710678], VZ = [0, 0.70710678, 1, 0.70710678, 0, -0.70710678, -1, -0.70710678];

export function expand<T extends Int32Array | Uint8Array | Uint16Array>(a: T, size: number, fill = 0): T {
  const Ctor = a.constructor as new (length: number) => T;
  const out = new Ctor(size);
  if (fill) out.fill(fill);
  out.set(a);
  return out;
}

export class Sim {
  research = new Research(this);
  harbor = new Harbors(this);
  tick = 0; count = 0; cap: number;
  x: Int32Array; z: Int32Array; px: Int32Array; pz: Int32Array; vx: Int32Array; vz: Int32Array;
  tx: Int32Array; tz: Int32Array; type: Uint8Array; team: Uint8Array; ord: Uint8Array; flowId: Int32Array; stall: Uint16Array; los: Uint8Array; lx: Int32Array; lz: Int32Array;
  log: LoggedCmd[] = []; private queue: Cmd[] = [];
  private flows = new Map<number, Flow>(); private flowOrder: number[] = [];
  private head: Int32Array; private next: Int32Array; private hn: number;
  private near: Uint8Array;
  stats = { flowBuilds: 0, flowMs: 0 };
  eco: Eco; combat: Combat; fog: Fog; skifte: Skifte; villages: Villages; ais: { step(): void; team: number }[] = []; winner = -1; endTick = 0;
  grid: Grid;
  /** Folk per lag: 0 Palatsfolket, 1 Stäppvandrarna, 2 Hamnstäderna, 3 Havsvandrarna. */
  folk = [0, 0]; born: Int32Array; scn: { idx: number; shifts: { tick: number; variant: number; done: boolean }[]; baseHouses: number; baseStores: number } | null = null;
  constructor(gridIn: Grid, cap = 1200) {
    const grid: Grid = { n: gridIn.n, ox: gridIn.ox, oz: gridIn.oz, blocked: gridIn.blocked.slice(), terrain: gridIn.terrain?.slice(), water: gridIn.water?.slice() }; this.grid = grid;   // simen äger sin egen kopia, byggnader ändrar den
    this.cap = cap; const n = grid.n; this.eco = new Eco(this); this.combat = new Combat(this); this.fog = new Fog(this); this.skifte = new Skifte(this); this.villages = new Villages(this);
    const mk = () => new Int32Array(cap);
    this.x = mk(); this.z = mk(); this.px = mk(); this.pz = mk(); this.vx = mk(); this.vz = mk(); this.tx = mk(); this.tz = mk(); this.flowId = mk(); this.lx = mk(); this.lz = mk();
    this.born = new Int32Array(cap); this.type = new Uint8Array(cap); this.team = new Uint8Array(cap); this.ord = new Uint8Array(cap); this.stall = new Uint16Array(cap); this.los = new Uint8Array(cap);
    this.hn = (n >> 1) + 1; this.head = new Int32Array(this.hn * this.hn); this.next = new Int32Array(cap);
    this.near = new Uint8Array(n * n);
    this.refreshEdges();
  }
  private refreshEdges() {
    const grid = this.grid, n = grid.n;
    this.near.fill(0);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      if (grid.blocked[j * n + i]) continue;
      for (let d = 0; d < 8; d++) { const a = i + DX[d], b = j + DZ[d]; if (a < 0 || b < 0 || a >= n || b >= n || grid.blocked[b * n + a]) { this.near[j * n + i] = 1; break; } }
    }
  }
  // --- rutnät
  cellOf(wx: number, wz: number) { const g = this.grid; return { i: Math.floor(wx - g.ox), j: Math.floor(wz - g.oz) }; }
  isBlocked(wx: number, wz: number) { const g = this.grid, i = Math.floor(wx - g.ox), j = Math.floor(wz - g.oz); if (i < 0 || j < 0 || i >= g.n || j >= g.n) return true; return g.blocked[j * g.n + i] === 1; }
  blockedFx(fx: number, fz: number) { const g = this.grid, i = (fx >> 8) - g.ox, j = (fz >> 8) - g.oz; if (i < 0 || j < 0 || i >= g.n || j >= g.n) return true; return g.blocked[j * g.n + i] === 1; }
  private nearestFree(i: number, j: number): number {
    const g = this.grid, n = g.n;
    i = Math.min(n - 1, Math.max(0, i)); j = Math.min(n - 1, Math.max(0, j));
    if (!g.blocked[j * n + i]) return j * n + i;
    for (let r = 1; r < 40; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
      if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
      const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= n || b >= n) continue;
      if (!g.blocked[b * n + a]) return b * n + a;
    }
    return j * n + i;
  }
  // --- enheter
  /** Hel match: byar och startenheter för båda lag. */
  setupMatch() {
    this.setupVillage(); const e = this.eco;
    const mine = e.buildings.find(b => b.team === 0 && b.kind === 4)!; const theirs = e.buildings.find(b => b.team === 1 && b.kind === 0);
    const army: UType[] = [0, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 2, 2, 3];
    const put = (team: number, cx: number, cz: number) => army.forEach((t, k) => { const c = this.cellOf(cx - 4 + (k % 5) * 1.6, cz + Math.floor(k / 5) * 1.6); const cell = this.nearestFree(c.i, c.j); this.spawn(t, team, this.grid.ox + (cell % this.grid.n) + 0.5, this.grid.oz + ((cell / this.grid.n) | 0) + 0.5); });
    put(0, mine.x + Math.sin(-0.4) * 8.5, mine.z + Math.cos(-0.4) * 8.5);
    if (theirs) put(1, theirs.x, theirs.z + 9);
    e.autoStart(0); e.autoStart(1); this.harbor.setup();
  }
  setupVillage() { this.eco.setupWorld(cosA, sinA); }
  // Stabila enhets-id:n även när en lång match passerar den första allokeringen.
  private grow() {
    const size = Math.max(32, this.cap * 2);
    this.x = expand(this.x, size); this.z = expand(this.z, size);
    this.px = expand(this.px, size); this.pz = expand(this.pz, size);
    this.vx = expand(this.vx, size); this.vz = expand(this.vz, size);
    this.tx = expand(this.tx, size); this.tz = expand(this.tz, size);
    this.lx = expand(this.lx, size); this.lz = expand(this.lz, size);
    this.born = expand(this.born, size); this.flowId = expand(this.flowId, size);
    this.type = expand(this.type, size); this.team = expand(this.team, size);
    this.stall = expand(this.stall, size); this.ord = expand(this.ord, size);
    this.los = expand(this.los, size); this.next = expand(this.next, size);
    this.combat.grow(size); this.eco.grow(size); this.cap = size;
  }
  spawn(type: UType, team: number, wx: number, wz: number): number {
    if (this.count >= this.cap) this.grow();
    const id = this.count++;
    this.x[id] = this.px[id] = Math.round(wx * FX); this.z[id] = this.pz[id] = Math.round(wz * FX);
    this.type[id] = type; this.team[id] = team; this.born[id] = this.tick; this.combat.init(id, type); this.ord[id] = 0; this.flowId[id] = -1; this.vx[id] = this.vz[id] = 0;
    return id;
  }
  wx(id: number) { return this.x[id] / FX; }
  wz(id: number) { return this.z[id] / FX; }
  command(c: Cmd) { this.queue.push(c); }

  // --- flödesfält (Dijkstra från målrutan)
  private flowFor(cell: number): Flow {
    const hit = this.flows.get(cell); if (hit) return hit;
    const g = this.grid, n = g.n, N = n * n, INF = 0x3fffffff;
    const cost = new Int32Array(N).fill(INF);
    const heap = new Int32Array(N * 3); let hs = 0;
    const push = (k: number) => { let i = hs++; heap[i] = k; while (i > 0) { const p = (i - 1) >> 1; if (heap[p] <= heap[i]) break; const t = heap[p]; heap[p] = heap[i]; heap[i] = t; i = p; } };
    const pop = () => { const top = heap[0]; heap[0] = heap[--hs]; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < hs && heap[l] < heap[m]) m = l; if (r < hs && heap[r] < heap[m]) m = r; if (m === i) break; const t = heap[m]; heap[m] = heap[i]; heap[i] = t; i = m; } return top; };
    cost[cell] = 0; push(cell);
    while (hs > 0) {
      const k = pop(); const idx = k & 0xffff, c = k >>> 16; if (c > cost[idx]) continue;
      const i = idx % n, j = (idx / n) | 0;
      for (let d = 0; d < 8; d++) {
        const a = i + DX[d], b = j + DZ[d]; if (a < 0 || b < 0 || a >= n || b >= n) continue;
        const ni = b * n + a; if (g.blocked[ni]) continue;
        if (d & 1) { if (g.blocked[j * n + a] || g.blocked[b * n + i]) continue; }
        const nc = c + DC[d] + (this.near[ni] ? 5 : 0);
        if (nc < cost[ni]) { cost[ni] = nc; push((nc << 16) | ni); }
      }
    }
    const dir = new Uint8Array(N).fill(255);
    for (let idx = 0; idx < N; idx++) {
      if (cost[idx] >= INF || idx === cell) continue;
      const i = idx % n, j = (idx / n) | 0; let best = INF, bd = 255;
      for (let d = 0; d < 8; d++) {
        const a = i + DX[d], b = j + DZ[d]; if (a < 0 || b < 0 || a >= n || b >= n) continue;
        const ni = b * n + a; if (cost[ni] >= INF || g.blocked[ni]) continue;
        if (d & 1) { if (g.blocked[j * n + a] || g.blocked[b * n + i]) continue; }
        if (cost[ni] < best) { best = cost[ni]; bd = d; }
      }
      dir[idx] = bd;
    }
    const f = { dir, cost, key: cell };
    this.flows.set(cell, f); this.flowOrder.push(cell); this.stats.flowBuilds++;
    if (this.flowOrder.length > 24) { const old = this.flowOrder.shift()!; if (!this.activeFlow(old)) this.flows.delete(old); else this.flowOrder.push(old); }
    return f;
  }
  /** Jaktflöde mot målet, grovt rutat så att många jagare delar fält. */
  private chaseFlow(i: number): Flow | undefined {
    const c = this.cellOf(this.tx[i] / FX, this.tz[i] / FX); const q = this.nearestFree((c.i >> 2) << 2, (c.j >> 2) << 2);
    return this.flows.get(q) ?? this.flowFor(q);
  }
  invalidateFlows() { this.refreshEdges(); this.flows.clear(); this.flowOrder.length = 0; }
  freeCell(i: number, j: number) { return this.nearestFree(i, j); }
  private activeFlow(cell: number) { for (let i = 0; i < this.count; i++) if (this.ord[i] && this.flowId[i] === cell) return true; return false; }

  /** Rak sikt över rutnätet (stegar 0,45 ruta). */
  private losClear(x0: number, z0: number, x1: number, z1: number): boolean {
    const dx = x1 - x0, dz = z1 - z0, d = Math.sqrt(dx * dx + dz * dz); if (d < 0.01) return true;
    const steps = Math.ceil(d / 0.45), sx = dx / steps, sz = dz / steps;
    for (let s = 1; s <= steps; s++) if (this.isBlocked(x0 + sx * s, z0 + sz * s)) return false;
    return true;
  }

  private routes = new Map<number, Cmd[]>();
  progress = { gathered: false, marched: false, trained: [0, 0], built: new Array<number>(9).fill(0) };
  hasNext(i: number) { return this.routes.has(i); }
  private busy(i: number) {
    return this.ord[i] || this.eco.job[i] || this.combat.tgt[i] >= 0 || this.combat.tgtB[i] >= 0;
  }
  private dispatch(c: Cmd) {
    if (!c.ids.length) { this.applyCmd(c); return; }
    const ids = c.ids.filter(i => this.combat.alive[i]);
    if (c.append) {
      for (const i of ids) {
        const queue = this.routes.get(i) ?? [];
        queue.push({ ...c, ids: [i], append: false });
        this.routes.set(i, queue);
      }
    } else {
      for (const i of ids) this.routes.delete(i);
      if (ids.length) this.applyCmd({ ...c, ids });
    }
  }
  private advanceRoutes() {
    for (const [i, queue] of this.routes) {
      if (!this.combat.alive[i]) { this.routes.delete(i); continue; }
      if (this.busy(i)) continue;
      this.applyCmd(queue.shift()!);
      if (!queue.length) this.routes.delete(i);
    }
  }
  relocateBlocked() {
    const s = this, e = s.eco, g = s.grid, n = g.n;
    // enheter som hamnat i vatten flyttas till närmaste torra ruta
    for (let i = 0; i < s.count; i++) { if (!s.combat.alive[i]) continue; if (s.blockedFx(s.x[i], s.z[i])) { const c = s.cellOf(s.x[i] / FX, s.z[i] / FX); const cell = s.freeCell(c.i, c.j); s.x[i] = s.px[i] = (g.ox + (cell % n) + 0.5) * FX | 0; s.z[i] = s.pz[i] = (g.oz + ((cell / n) | 0) + 0.5) * FX | 0; s.ord[i] = 0; e.clear(i); } }
  }
  private applyCmd(c: Cmd) {
    if (c.type === 'harbor') { this.harbor.act(c.team ?? 0, c.kind ?? -1); return; }
    const e = this.eco;
    if (c.type === 'research') { this.research.choose(c.team ?? 0, c.kind!); return; }
    if (c.type === 'shift') { this.skifte.start(c.team ?? 0, c.kind ?? 0); return; }
    if (c.type === 'feed') { this.villages.feed(c.team ?? 0, c.kind ?? 0); return; }
    if (c.type === 'trade') { e.trade(c.team ?? 0, c.kind ?? 0); return; }
    if (c.type === 'pack') { e.pack(c.tbld ?? -1, c.team ?? 0); return; }
    if (c.type === 'attack') { this.combat.attack(c.ids, c.target ?? -1, c.tbld ?? -1); return; }
    if (c.type === 'gather') { e.gather(c.ids, c.node!, !c.ai); return; }
    if (c.type === 'build') { e.build(c.ids, c.kind!, c.x!, c.z!); return; }
    if (c.type === 'assist') { e.assist(c.ids, c.bld!); return; }
    if (c.type === 'train') { e.train(c.bld!, c.utype!); return; }
    if (c.type === 'cancel') { e.cancel(c.bld!, c.slot!); return; }
    if (c.type === 'rally') { e.rally(c.bld!, c.x!, c.z!, c.node ?? -1); return; }
    if (c.type === 'stop') { for (const id of c.ids) if (id < this.count) { this.ord[id] = 0; e.clear(id); this.combat.drop(id); this.combat.amove[id] = 0; } return; }
    if (c.type === 'move') {
      for (const id of c.ids) if (id >= 0 && id < this.count) { e.clear(id); this.combat.drop(id); this.combat.amove[id] = 0; }
      this.orderMove(c.ids, c.x!, c.z!, c.formation);
      if (c.amove && !c.ai && c.ids.some(i => this.team[i] === 0 && this.type[i] !== 0 && this.ord[i])) this.progress.marched = true;
      if (c.amove) this.combat.amoveTo(c.ids, c.x!, c.z!);
    }
  }
  /** Flytta enheter (utan att röra jobb). */
  orderMove(idsIn: number[], x: number, z: number, formation = 0) {
    const c = { ids: idsIn, x, z };
    {
      const ids = c.ids.filter(i => i >= 0 && i < this.count).sort((a, b) => a - b);
      if (!ids.length) return;
      const g = this.grid; const cc = this.cellOf(c.x!, c.z!);
      const cell = this.nearestFree(cc.i, cc.j); const ci = cell % g.n, cj = (cell / g.n) | 0;
      const cx = g.ox + ci + 0.5, cz = g.oz + cj + 0.5;
      const flow = this.flowFor(cell);
      // platser i en solrosspiral runt målet (inre platser först); mest närliggande enhet tar innersta platsen
      const n = ids.length; const slots: number[][] = [];
      const GA = 2.399963229728653;
      const bearing = Math.atan2(z - this.wz(ids[0]), x - this.wx(ids[0])) + Math.PI / 2;
      for (let k = 0, tries = 0; slots.length < n && tries < n * 14; tries++, k++) {
        const line = formation === 1 && k < n;
        const r = line ? Math.abs(k - (n - 1) / 2) * 1.15 : (formation === 2 ? 1.65 : 0.855) * Math.sqrt(k + 0.5);
        const a = line ? bearing + (k < (n - 1) / 2 ? Math.PI : 0) : k * GA;
        const sx = x + r * cosA(a), sz = z + r * sinA(a);
        if (this.isBlocked(sx, sz)) continue;
        const sc = this.cellOf(sx, sz); const sci = sc.j * g.n + sc.i;
        if (sc.i < 0 || sc.j < 0 || sc.i >= g.n || sc.j >= g.n) continue;
        if (flow.cost[sci] > Math.round(r * 15 + 40)) continue;   // nåbar utan stor omväg
        slots.push([sx, sz]);
      }
      while (slots.length < n) slots.push([cx, cz]);
      const order = ids.map(id => ({ id, d: (this.x[id] / FX - cx) ** 2 + (this.z[id] / FX - cz) ** 2 })).sort((a, b) => a.d - b.d || a.id - b.id);
      order.forEach((o, k) => { const id = o.id; this.tx[id] = Math.round(slots[k][0] * FX); this.tz[id] = Math.round(slots[k][1] * FX); this.ord[id] = 1; this.flowId[id] = flow.key; this.stall[id] = 0; this.lx[id] = this.x[id]; this.lz[id] = this.z[id]; });
    }
  }

  step() {
    // kommandon
    if (this.queue.length) { for (const c of this.queue) { this.log.push({ ...c, tick: this.tick }); this.dispatch(c); } this.queue.length = 0; }
    if (this.routes.size) this.advanceRoutes();
    this.eco.step(); this.combat.step(); this.skifte.step(); this.harbor.step(); this.villages.step(); if (this.tick % 4 === 0) this.fog.step();
    if (this.winner < 0) { for (const a of this.ais) a.step(); if (this.tick % 20 === 7) this.checkEnd(); }
    const n = this.grid.n, g = this.grid, cnt = this.count;
    // spatialt rutnät (2x2-rutor)
    this.head.fill(-1);
    for (let i = 0; i < cnt; i++) { this.px[i] = this.x[i]; this.pz[i] = this.z[i]; if (!this.combat.alive[i]) continue; const hx = ((this.x[i] >> 8) - g.ox) >> 1, hz = ((this.z[i] >> 8) - g.oz) >> 1; const hi = Math.min(this.hn - 1, Math.max(0, hz)) * this.hn + Math.min(this.hn - 1, Math.max(0, hx)); this.next[i] = this.head[hi]; this.head[hi] = i; }
    const R = 0.85, R2 = R * R;
    for (let i = 0; i < cnt; i++) {
      if (!this.combat.alive[i]) { this.vx[i] = this.vz[i] = 0; continue; }
      const ux = this.x[i] / FX, uz = this.z[i] / FX; const speed = SPEED[this.type[i]];
      // separation
      let sx = 0, sz = 0; const hx = ((this.x[i] >> 8) - g.ox) >> 1, hz = ((this.z[i] >> 8) - g.oz) >> 1;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        const a = hx + di, b = hz + dj; if (a < 0 || b < 0 || a >= this.hn || b >= this.hn) continue;
        for (let j = this.head[b * this.hn + a]; j !== -1; j = this.next[j]) {
          if (j === i) continue;
          const ddx = ux - this.x[j] / FX, ddz = uz - this.z[j] / FX, d2 = ddx * ddx + ddz * ddz;
          if (d2 >= R2) continue;
          let d = Math.sqrt(d2); let nx: number, nz: number;
          if (d < 0.001) { const s = ((i * 2654435761) >>> 0) & 3; nx = s & 1 ? 1 : -1; nz = s & 2 ? 1 : -1; d = 0.001; } else { nx = ddx / d; nz = ddz / d; }
          const w = (R - d) / R * (this.ord[j] ? 0.7 : 1.0) * (this.team[j] === this.team[i] ? 1 : 1.2);
          sx += nx * w; sz += nz * w;
        }
      }
      let mx = 0, mz = 0;
      if (this.ord[i]) {
        const tx = this.tx[i] / FX, tz = this.tz[i] / FX; const dx = tx - ux, dz = tz - uz; const dist = Math.sqrt(dx * dx + dz * dz);
        // framsteg över 10 ticks avgör om enheten sitter fast
        if ((this.tick + i) % 10 === 0) {
          const moved = Math.abs(this.x[i] - this.lx[i]) / FX + Math.abs(this.z[i] - this.lz[i]) / FX; this.lx[i] = this.x[i]; this.lz[i] = this.z[i];
          if (moved < speed * 0.5 * 10 * DT) this.stall[i] += 10; else this.stall[i] = 0;
        }
        const chase = this.ord[i] === 2;
        if ((!chase && (dist < 0.22 || (dist < 3.2 && this.stall[i] >= 30) || this.stall[i] >= 120)) || (chase && this.stall[i] >= 120)) { if (this.stall[i] >= 120 && this.team[i] === 0 && !chase && !this.eco.job[i] && !this.combat.amove[i]) {
            this.eco.msg('Vägen är blockerad. Välj en ny vägpunkt med högerklick.', 0);
          }
          this.ord[i] = 0; this.stall[i] = 0; if (chase) this.combat.drop(i); }
        else {
          if ((this.tick + i) % 4 === 0) this.los[i] = this.losClear(ux, uz, tx, tz) ? 1 : 0;
          let dirx = dx / dist, dirz = dz / dist;
          if (!this.los[i]) {
            const f = this.ord[i] === 2 ? this.chaseFlow(i) : (this.flows.get(this.flowId[i]) ?? this.flowFor(this.flowId[i]));
            if (f) {
              // bilinjär blandning av flödesvektorer runt enheten
              const fx = ux - g.ox - 0.5, fz = uz - g.oz - 0.5, i0 = Math.floor(fx), j0 = Math.floor(fz), tx2 = fx - i0, tz2 = fz - j0;
              let vx = 0, vz = 0, wsum = 0;
              for (let b = 0; b < 2; b++) for (let a = 0; a < 2; a++) {
                const ci = i0 + a, cj = j0 + b; if (ci < 0 || cj < 0 || ci >= n || cj >= n) continue;
                const d = f.dir[cj * n + ci]; if (d === 255) continue;
                const w = (a ? tx2 : 1 - tx2) * (b ? tz2 : 1 - tz2) + 0.001; vx += VX[d] * w; vz += VZ[d] * w; wsum += w;
              }
              if (wsum > 0) { const l = Math.sqrt(vx * vx + vz * vz); if (l > 0.001) { dirx = vx / l; dirz = vz / l; } }
            }
          }
          const sp = Math.min(speed, dist / DT);
          mx = dirx * sp; mz = dirz * sp;
        }
      }
      // separation lägger till (kan flytta även stillastående enheter)
      const sk = this.ord[i] ? 2.2 : 1.6;
      mx += sx * sk; mz += sz * sk;
      const ml = Math.sqrt(mx * mx + mz * mz), cap = speed * 1.25; if (ml > cap) { mx = mx / ml * cap; mz = mz / ml * cap; }
      if (!this.ord[i] && ml < 0.12) { mx = 0; mz = 0; }
      // förflyttning med hinder
      let nxF = Math.round((ux + mx * DT) * FX), nzF = Math.round((uz + mz * DT) * FX);
      if (this.blockedFx(nxF, nzF)) { if (!this.blockedFx(nxF, this.z[i])) nzF = this.z[i]; else if (!this.blockedFx(this.x[i], nzF)) nxF = this.x[i]; else { nxF = this.x[i]; nzF = this.z[i]; } }
      this.vx[i] = nxF - this.x[i]; this.vz[i] = nzF - this.z[i];
      this.x[i] = nxF; this.z[i] = nzF;
    }
    this.tick++;
  }
  private defeated(team: number) { for (const b of this.eco.buildings) if (b.team === team && !b.dead && b.done && (b.kind === 0 || b.kind === 4)) return false; return true; }
  reason = '';
  /** Datorn ger upp när härden är borta, armén nästan slut och tre minuter gått: ingen jakt på gömda arbetare. */
  private capitulates(team: number) {
    if (!this.ais.some(a => a.team === team) || this.tick < 20 * 60 * 3) return false;
    if (this.eco.buildings.some(b => b.team === team && !b.dead && b.done && b.kind === 0)) return false;
    let sol = 0; for (let i = 0; i < this.count; i++) if (this.team[i] === team && this.combat.alive[i] && this.type[i] !== 0) sol++;
    return sol < 3;
  }
  checkEnd() {
    const d0 = this.defeated(0), d1 = this.defeated(1); const end = (w: number, r: string) => { this.winner = w; this.endTick = this.tick; this.reason = r; };
    const mv = evalMission(this); if (mv) { end(mv[0], mv[1]); return; }
    const lw = this.villages.on ? this.villages.winner() : -1; if (lw >= 0) end(lw, 'förbund'); else if (d1) end(0, 'bas'); else if (d0) end(1, 'bas'); else if (this.capitulates(1)) end(0, 'kapitulation'); else if (this.capitulates(0)) end(1, 'kapitulation');
  }
  /** FNV-1a över alla enheters tillstånd. */
  hash(): number {
    let h = 0x811c9dc5;
    const mix = (v: number) => { h ^= v & 0xff; h = Math.imul(h, 16777619); h ^= (v >> 8) & 0xff; h = Math.imul(h, 16777619); h ^= (v >> 16) & 0xff; h = Math.imul(h, 16777619); h ^= (v >> 24) & 0xff; h = Math.imul(h, 16777619); };
    for (const levels of this.research.levels) levels.forEach(mix);
    mix(this.folk[0] * 4 + this.folk[1]); mix(this.tick); mix(this.count); mix(this.winner); this.eco.hash(mix); this.combat.hash(mix); this.fog.hash(mix); this.skifte.hash(mix); this.villages.hash(mix); this.harbor.hash(mix);
    for (let i = 0; i < this.count; i++) { mix(this.x[i]); mix(this.z[i]); mix(this.ord[i]); mix(this.tx[i]); mix(this.tz[i]); }
    return h >>> 0;
  }
  /** Antal enheter som står i ett hinder just nu. */
  inBlocked(): number { let c = 0; for (let i = 0; i < this.count; i++) if (this.combat.alive[i] && this.isBlocked(this.x[i] / FX, this.z[i] / FX)) c++; return c; }
  moving(): number { let c = 0; for (let i = 0; i < this.count; i++) if (this.combat.alive[i] && this.ord[i]) c++; return c; }
}

// Trigonometri utan Math.sin/cos: solrosspiralens vinklar tas ur en tabell så att simuleringen är bitexakt överallt.
const TBL = 1024; const COS = new Float64Array(TBL), SIN = new Float64Array(TBL);
(() => { // Taylor-serier med fast antal termer, bara + - * /
  const TWO_PI = 6.283185307179586;
  for (let i = 0; i < TBL; i++) {
    let a = i / TBL * TWO_PI; if (a > 3.141592653589793) a -= TWO_PI;
    let s = 0, c = 0, ts = a, tc = 1;
    for (let k = 0; k < 14; k++) { s += ts; c += tc; ts = -ts * a * a / ((2 * k + 2) * (2 * k + 3)); tc = -tc * a * a / ((2 * k + 1) * (2 * k + 2)); }
    SIN[i] = s; COS[i] = c;
  }
})();
function idxOf(a: number) { const t = a / 6.283185307179586; const f = t - Math.floor(t); return Math.floor(f * TBL) & (TBL - 1); }
function cosA(a: number) { return COS[idxOf(a)]; }
function sinA(a: number) { return SIN[idxOf(a)]; }
