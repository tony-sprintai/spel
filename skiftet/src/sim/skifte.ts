import type { Sim } from './sim';
import { FX } from './sim';
import { buildWorldGrid, isWaterAt } from './grid';
import { heightAt } from '../world';
import { BK, NT_MAT, NT_ORE, NT_FIELD, RNode } from './eco';

/** Skiftena: två gånger ändras kartan för alla. Förvarning 60 s, sedan Vått eller Torrt. Den andre får Eftersken (halv kostnad i 90 s). */
export const SHIFT_COST: number[][] = [[350, 250, 0], [600, 0, 400], [900, 500, 500], [1200, 800, 700]];
export const MAXL = 4; export const ROMAN = ['I', 'II', 'III', 'IV'];
export const WARN_TICKS = 20 * 60, FOLLOW_TICKS = 20 * 50, EFTERSKEN = 20 * 90;
export const VARIANT = ['Vått', 'Torrt'];
export const SEA_DELTA = [1.5, -1.2];

export class Skifte {
  diff: Int8Array | null = null; changed: { x: number; z: number }[] = [];
  stage = 0; level = [0, 0]; variants: number[] = []; sea = 0; lastDone = -1e9;
  pending: { team: number; variant: number; at: number } | null = null; follow: number[] = [-1, -1];
  private initWater: Uint8Array | null = null; private base: Uint8Array | null = null; private water: Uint8Array | null = null;
  constructor(private sim: Sim) {}
  private init() {
    if (this.base) return; const g = this.sim.grid, n = g.n; this.base = buildWorldGrid(false).blocked; this.water = new Uint8Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) this.water[j * n + i] = isWaterAt(g.ox + i + 0.5, g.oz + j + 0.5, 0) ? 1 : 0;
    this.initWater = this.water.slice();
  }
  cost(team: number): number[] | null {
    const lv = this.level[team];
    if (lv >= MAXL) return null;
    if (lv === this.stage) { if (this.pending || this.stage >= MAXL) return null; return SHIFT_COST[this.stage]; }
    const c = SHIFT_COST[lv]; const half = this.sim.tick - this.lastDone <= EFTERSKEN; return half ? c.map(v => v >> 1) : c;
  }
  isLeader(team: number) { return this.level[team] === this.stage && this.stage < MAXL && !this.pending; }
  start(team: number, variant: number) {
    const e = this.sim.eco; const c = this.cost(team); if (!c || this.follow[team] >= 0) return;
    for (let k = 0; k < 3; k++) if (e.res[team * 3 + k] < c[k]) { e.msg('För lite ' + ['Mat', 'Virke', 'Malm'][[0, 1, 2].find(q => e.res[team * 3 + q] < c[q])!], team); return; }
    for (let k = 0; k < 3; k++) e.res[team * 3 + k] -= c[k];
    if (this.level[team] === this.stage) { this.pending = { team, variant: variant === 1 ? 1 : 0, at: this.sim.tick + WARN_TICKS }; e.events.push({ kind: 'shift', text: 'warn', node: this.pending.variant, bld: this.stage }); }
    else this.follow[team] = this.sim.tick + FOLLOW_TICKS;
  }
  step() {
    const s = this.sim;
    if (this.pending && s.tick >= this.pending.at) { const p = this.pending; this.pending = null; this.apply(p.variant); this.stage++; this.level[p.team] = this.stage; this.lastDone = s.tick; this.variants.push(p.variant); s.eco.events.push({ kind: 'shift', text: 'done', node: p.variant, bld: this.stage }); }
    for (let t = 0; t < 2; t++) if (this.follow[t] >= 0 && s.tick >= this.follow[t]) { this.follow[t] = -1; this.level[t] = Math.min(this.stage, this.level[t] + 1); s.eco.events.push({ kind: 'shift', text: 'follow', unit: t }); }
  }
  /** Ändrar kartan: havsnivå, vattenrutor, byggnader, fyndigheter och nya fyndigheter. */
  private apply(variant: number) {
    this.init(); const s = this.sim, g = s.grid, n = g.n, e = s.eco; const old = this.water!; const base = this.base!;
    const newSea = Math.max(-2.6, Math.min(3.2, this.sea + SEA_DELTA[variant])); const nw = new Uint8Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) nw[j * n + i] = isWaterAt(g.ox + i + 0.5, g.oz + j + 0.5, newSea) ? 1 : 0;
    const covered = (cx: number, cz: number) => { for (const b of e.buildings) { if (b.dead || b.kind === BK.field) continue; if (e.distToBld(b, cx, cz) < 0.6) return true; } return false; };
    const flooded: number[] = [], dried: number[] = [];
    for (let k = 0; k < n * n; k++) {
      if (old[k] === nw[k]) continue; const cx = g.ox + (k % n) + 0.5, cz = g.oz + ((k / n) | 0) + 0.5;
      if (nw[k]) { g.blocked[k] = 1; flooded.push(k); } else if (!base[k] && !covered(cx, cz)) { g.blocked[k] = 0; dried.push(k); }
    }
    if (!this.diff) this.diff = new Int8Array(n * n);
    for (let k = 0; k < n * n; k++) this.diff[k] = nw[k] === this.initWater![k] ? 0 : nw[k] ? 1 : -1;
    this.changed = [...flooded, ...dried].map(k => ({ x: g.ox + (k % n) + 0.5, z: g.oz + ((k / n) | 0) + 0.5 }));
    this.water = nw; this.sea = newSea; s.invalidateFlows();
    // byggnader i översvämmade rutor rasar
    for (const b of e.buildings) { if (b.dead) continue; const c = s.cellOf(b.x, b.z); if (c.i >= 0 && c.j >= 0 && c.i < n && c.j < n && nw[c.j * n + c.i] && old[c.j * n + c.i] === 0) e.destroy(b.id); }
    // enheter som hamnat i vatten flyttas till närmaste torra ruta
    for (let i = 0; i < s.count; i++) { if (!s.combat.alive[i]) continue; if (s.blockedFx(s.x[i], s.z[i])) { const c = s.cellOf(s.x[i] / FX, s.z[i] / FX); const cell = s.freeCell(c.i, c.j); s.x[i] = s.px[i] = (g.ox + (cell % n) + 0.5) * FX | 0; s.z[i] = s.pz[i] = (g.oz + ((cell / n) | 0) + 0.5) * FX | 0; s.ord[i] = 0; e.clear(i); } }
    // fyndigheter
    e.nodes.forEach((nd, k) => {
      if (!nd.alive || nd.kind === 'field') return; const c = s.cellOf(nd.x, nd.z); const wet = c.i >= 0 && c.j >= 0 && nw[c.j * n + c.i] && !old[c.j * n + c.i];
      const dies = wet || (variant === 1 && nd.kind === 'bus' && nd.idx % 5 < 3) || (variant === 0 && nd.kind === 'ore' && heightAt(nd.x, nd.z) < newSea + 0.9);
      if (dies) { nd.alive = false; e.events.push({ kind: 'depleted', node: k }); }
    });
    const add = (cells: number[], make: (x: number, z: number) => RNode, max: number, gap: number, ok: (k: number) => boolean) => {
      const picked: { x: number; z: number }[] = [];
      for (const k of cells) { if (picked.length >= max) break; if (!ok(k)) continue; const x = g.ox + (k % n) + 0.5, z = g.oz + ((k / n) | 0) + 0.5; if (picked.some(p => Math.hypot(p.x - x, p.z - z) < gap)) continue; picked.push({ x, z }); const nd = make(x, z); e.nodes.push(nd); e.events.push({ kind: 'node', node: e.nodes.length - 1 }); }
    };
    const freeNb = (k: number) => { let c = 0; for (const d of [1, -1, n, -n]) { const q = k + d; if (q >= 0 && q < n * n && !g.blocked[q]) c++; } return c; };
    if (variant === 1) add(dried, (x, z) => ({ x, z, type: NT_ORE, kind: 'ore', idx: -1, amt: 500, alive: true, reach: 2.4, bld: -1 }), 6, 11, k => freeNb(k) >= 3);
    else add(flooded, (x, z) => ({ x, z, type: NT_MAT, kind: 'reed', idx: -1, amt: 250, alive: true, reach: 2.6, bld: -1 }), 14, 7, k => freeNb(k) >= 1);
    void NT_FIELD;
  }
  hash(mix: (v: number) => void) { mix(this.stage); mix(this.level[0] * 3 + this.level[1]); mix(Math.round(this.sea * 100)); mix(this.pending ? this.pending.at : 0); }
}
