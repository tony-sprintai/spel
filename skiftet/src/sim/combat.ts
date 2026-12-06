import type { Sim } from './sim';
import { FX } from './sim';
import { BK } from './eco';

/** Strid: träffpoäng, mål, jakt, attack med nedkylning, dödsfall och byggnadsskada. Heltal och fast ordning. */
export const HP = [25, 120, 45, 80, 300];
export const DMG = [3, 8, 7, 9, 14];
export const RANGE = [1.2, 1.2, 7, 1.2, 1.4];
export const CD = [20, 20, 28, 16, 20];
export const SIGHT = [8, 9, 11, 11, 10];
// BONUS[angripare][försvarare]: Hållare mot Löpare, Kastare mot Hållare, Löpare mot Kastare
export const BONUS: number[][] = [[0, 0, 0, 0, 0], [0, 0, 0, 6, 0], [0, 5, 0, 0, 0], [0, 0, 4, 0, 0], [0, 0, 0, 0, 0]];
export const BHP = [1500, 250, 350, 150, 800, 600];
const BUILD_DIV = 2;   // vanliga vapen gör hälften mot byggnader

/** Folken: procent på hälsa och skada per enhetstyp (arbetare, hållare, kastare, löpare, hövding) och skördefart per resurs (mat, virke, malm). */
export const FOLK = [
  { name: 'Havsfolket', info: 'Jämnt och förlåtande.', hp: [100, 100, 100, 100, 100], dmg: [100, 100, 100, 100, 100], gather: [100, 100, 100] },
  { name: 'Skogsfolket', info: 'Virke 25 % snabbare, kastare 20 % mer skada.', hp: [100, 100, 100, 100, 100], dmg: [100, 100, 120, 100, 100], gather: [100, 125, 100] },
  { name: 'Bergsfolket', info: 'Malm 25 % snabbare, hållare 25 % tåligare.', hp: [100, 125, 100, 100, 110], dmg: [100, 100, 100, 100, 100], gather: [100, 100, 125] },
  { name: 'Strandfolket', info: 'Mat 25 % snabbare, löpare 20 % tåligare och mer skada.', hp: [100, 100, 100, 120, 100], dmg: [100, 100, 100, 120, 100], gather: [125, 100, 100] },
];
export class Combat {
  hp: Int32Array; alive: Uint8Array; tgt: Int32Array; tgtB: Int32Array; cd: Uint8Array; face: Int32Array; auto: Uint8Array; amove: Uint8Array; mvx: Int32Array; mvz: Int32Array;
  kills = [0, 0];
  constructor(private sim: Sim) {
    const c = sim.cap; this.hp = new Int32Array(c); this.alive = new Uint8Array(c); this.tgt = new Int32Array(c).fill(-1); this.tgtB = new Int32Array(c).fill(-1); this.cd = new Uint8Array(c); this.face = new Int32Array(c); this.auto = new Uint8Array(c); this.amove = new Uint8Array(c); this.mvx = new Int32Array(c); this.mvz = new Int32Array(c);
  }
  init(id: number, type: number) { this.hp[id] = Math.round(HP[type] * FOLK[this.sim.folk[this.sim.team[id]] ?? 0].hp[type] / 100); this.alive[id] = 1; this.tgt[id] = -1; this.tgtB[id] = -1; this.cd[id] = 0; }
  drop(i: number) { this.tgt[i] = -1; this.tgtB[i] = -1; this.auto[i] = 0; }
  amoveTo(ids: number[], x: number, z: number) { for (const i of ids) if (i >= 0 && i < this.sim.count && this.sim.type[i] !== 0) { this.amove[i] = 1; this.mvx[i] = Math.round(x * FX); this.mvz[i] = Math.round(z * FX); } }
  attack(ids: number[], unit: number, bld: number) {
    const s = this.sim;
    for (const i of ids) {
      if (i < 0 || i >= s.count || !this.alive[i] || s.type[i] === 0) continue;
      if (unit >= 0 && (unit >= s.count || !this.alive[unit] || s.team[unit] === s.team[i])) continue;
      const b = bld >= 0 ? s.eco.buildings[bld] : null; if (bld >= 0 && (!b || b.dead || b.team === s.team[i] || b.kind === BK.field)) continue;
      s.eco.clear(i); this.amove[i] = 0; this.tgt[i] = unit; this.tgtB[i] = unit >= 0 ? -1 : bld; this.auto[i] = 0; s.ord[i] = 2; s.stall[i] = 0;
    }
  }
  kill(t: number, by: number) {
    const s = this.sim; this.alive[t] = 0; this.hp[t] = 0; s.ord[t] = 0; s.eco.clear(t); s.eco.carry[t] = 0; this.tgt[t] = -1; this.tgtB[t] = -1;
    if (by >= 0) this.kills[s.team[by]]++;
    s.eco.events.push({ kind: 'died', unit: t });
  }
  hurtBuilding(bi: number, dmg: number, by: number) {
    const b = this.sim.eco.buildings[bi]; if (!b || b.dead) return;
    b.hp -= dmg; if (b.hp <= 0) { b.hp = 0; this.sim.eco.destroy(bi); void by; }
  }
  step() {
    const s = this.sim, eco = s.eco, n = s.count;
    for (let i = 0; i < n; i++) {
      if (!this.alive[i]) continue; const T = s.type[i];
      if (this.cd[i] > 0) this.cd[i]--;
      if (T === 0) continue;
      let t = this.tgt[i], tb = this.tgtB[i];
      if (t >= 0 && (!this.alive[t] || s.team[t] === s.team[i])) { t = this.tgt[i] = -1; if (s.ord[i] === 2) s.ord[i] = 0; }
      if (tb >= 0 && eco.buildings[tb].dead) { tb = this.tgtB[i] = -1; if (s.ord[i] === 2) s.ord[i] = 0; }
      if (s.ord[i] === 1 && !this.amove[i]) continue;                   // marschorder: ingen strid på vägen
      const ux = s.x[i] / FX, uz = s.z[i] / FX;
      if (t < 0 && tb < 0) {
        if ((s.tick + i) % 5 !== 0) continue;
        // hitta närmaste fiende inom synvidd
        let best = -1, bd = SIGHT[T] * SIGHT[T] * 0.8;
        for (let j = 0; j < n; j++) { if (!this.alive[j] || s.team[j] === s.team[i]) continue; const dx = s.x[j] / FX - ux, dz = s.z[j] / FX - uz, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = j; } }
        if (best >= 0) { this.tgt[i] = best; this.auto[i] = 1; t = best; }
        else { for (const b of eco.buildings) { if (b.dead || b.team === s.team[i] || b.kind === BK.field || !b.done) continue; if (eco.distToBld(b, ux, uz) < 6) { this.tgtB[i] = b.id; this.auto[i] = 1; tb = b.id; break; } } }
        if (t < 0 && tb < 0) {
          if (this.amove[i] && s.ord[i] === 0 && (s.tick + i) % 10 === 3) {
            const mx = this.mvx[i] / FX, mz = this.mvz[i] / FX;
            if (Math.hypot(mx - ux, mz - uz) > 3.5) s.orderMove([i], mx, mz); else this.amove[i] = 0;
          }
          continue;
        }
      }
      if (t >= 0) {
        const tx = s.x[t], tz = s.z[t]; const dx = tx / FX - ux, dz = tz / FX - uz, d = Math.sqrt(dx * dx + dz * dz);
        this.face[i] = Math.round(Math.atan2(dx, dz) * 1000);
        if (d <= RANGE[T] + 0.45) {
          s.ord[i] = 0;
          if (this.cd[i] === 0) { this.cd[i] = CD[T]; const dmg = Math.round(DMG[T] * FOLK[s.folk[s.team[i]]].dmg[T] / 100) + BONUS[T][s.type[t]]; this.hp[t] -= dmg; eco.events.push({ kind: 'shot', unit: i, node: t, text: RANGE[T] > 3 ? 'r' : 'm' }); if (this.hp[t] <= 0) this.kill(t, i); else if (s.type[t] !== 0 && this.tgt[t] < 0 && this.tgtB[t] < 0 && s.ord[t] === 0) { this.tgt[t] = i; this.auto[t] = 1; } }
        } else if (this.auto[i] && d > SIGHT[T] + 5) { this.drop(i); if (s.ord[i] === 2) s.ord[i] = 0; }
        else { s.ord[i] = 2; s.tx[i] = tx; s.tz[i] = tz; }
      } else if (tb >= 0) {
        const b = eco.buildings[tb]; const d = eco.distToBld(b, ux, uz);
        const p = eco.edgePoint(b, ux, uz); this.face[i] = Math.round(Math.atan2(b.x - ux, b.z - uz) * 1000);
        if (d <= RANGE[T] + 0.9) {
          s.ord[i] = 0;
          if (this.cd[i] === 0) { this.cd[i] = CD[T]; this.hurtBuilding(tb, Math.max(1, (DMG[T] / BUILD_DIV) | 0), i); eco.events.push({ kind: 'shot', unit: i, bld: tb, text: RANGE[T] > 3 ? 'r' : 'm' }); }
        } else { s.ord[i] = 2; s.tx[i] = Math.round(p.x * FX); s.tz[i] = Math.round(p.z * FX); }
      }
    }
  }
  hash(mix: (v: number) => void) { const s = this.sim; for (let i = 0; i < s.count; i++) { mix(this.amove[i]); mix(this.hp[i]); mix(this.alive[i]); mix(this.tgt[i]); mix(this.tgtB[i]); } }
}
