import type { Sim } from './sim';
import { FX } from './sim';
import { SIGHT } from './combat';
import { BK } from './eco';

/** Krigsdimma per lag: 0 okänt, 1 sett, 2 synligt just nu. Uppdateras var fjärde tick. */
export class Fog {
  n: number; state: Uint8Array[]; version = 0;
  private offs = new Map<number, Int32Array>();
  constructor(private sim: Sim, teams = 2) { this.n = sim.grid.n; this.state = Array.from({ length: teams }, () => new Uint8Array(this.n * this.n)); }
  private disc(r: number) {
    let o = this.offs.get(r); if (o) return o; const l: number[] = [];
    for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) if (di * di + dj * dj <= r * r + 1) l.push(di, dj);
    o = Int32Array.from(l); this.offs.set(r, o); return o;
  }
  step() {
    const s = this.sim, n = this.n, g = s.grid;
    for (const st of this.state) for (let k = 0; k < st.length; k++) if (st[k] === 2) st[k] = 1;
    const mark = (team: number, wx: number, wz: number, r: number) => {
      const st = this.state[team]; if (!st) return; const ci = Math.floor(wx - g.ox), cj = Math.floor(wz - g.oz); const o = this.disc(r);
      for (let k = 0; k < o.length; k += 2) { const i = ci + o[k], j = cj + o[k + 1]; if (i < 0 || j < 0 || i >= n || j >= n) continue; st[j * n + i] = 2; }
    };
    for (let i = 0; i < s.count; i++) if (s.combat.alive[i]) mark(s.team[i], s.x[i] / FX, s.z[i] / FX, SIGHT[s.type[i]]);
    for (const b of s.eco.buildings) if (!b.dead && b.done && b.kind !== BK.field) mark(b.team, b.x, b.z, b.kind === BK.hearth ? 14 : b.kind === BK.tower ? 13 : b.kind === BK.beacon ? 24 : 8);
    for (const [team,p] of s.harbor.ports.entries()) {
      mark(team,p.x+2,p.z,10);
      if (p.done[0]) mark(team,p.x-8,p.z,9);
    }
    this.version++;
  }
  at(team: number, wx: number, wz: number) { const g = this.sim.grid, i = Math.floor(wx - g.ox), j = Math.floor(wz - g.oz); if (i < 0 || j < 0 || i >= this.n || j >= this.n) return 0; return this.state[team][j * this.n + i]; }
  hash(mix: (v: number) => void) { for (const st of this.state) { let a = 0; for (let k = 0; k < st.length; k += 7) a = (a * 3 + st[k]) | 0; mix(a); } }
}
