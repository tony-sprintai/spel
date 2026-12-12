import { MAP_SIZE } from '../mapsize';
import type { Sim } from './sim';
import { FX } from './sim';
import { BK } from './eco';

/** Byar och Förbundsseger: fem neutrala byar. Den som försörjer en by (20 Mat per minut) får dess trohet att växa. Håll tre byar med trohet över 50 i fem minuter i sträck för att vinna. Plundrare skakar trohet. */
export const VILLAGE_FEED = 60, LEAGUE_NEED = 3, LEAGUE_TICKS = 20 * 60 * 5, TRUST_OK = 50;
export interface Village { x: number; z: number; owner: number; trust: number; name: string }
const NAMES = ['Sandviken', 'Rödhamn', 'Korpholmen', 'Gräsvall', 'Bryggebo'];

export class Villages {
  list: Village[] = []; on = false; timer = [0, 0];
  constructor(private sim: Sim) {}
  /** Väljer fem platser jämnt fördelade mellan baserna, bara där båda lagen kan nå dem till fots. */
  setup() {
    const s = this.sim, e = s.eco, g = s.grid; if (this.list.length) return;
    const h0 = e.buildings.find(b => b.team === 0 && b.kind === BK.hearth)!, h1 = e.buildings.find(b => b.team === 1 && b.kind === BK.hearth) ?? h0;
    const n = g.n, reach = new Uint8Array(n * n), q: number[] = []; const c0 = s.cellOf(h0.x, h0.z - 7); const st = s.freeCell(c0.i, c0.j); reach[st] = 1; q.push(st);
    for (let k = 0; k < q.length; k++) { const c = q[k], ci = c % n, cj = (c / n) | 0; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = ci + di, b = cj + dj; if (a < 0 || b < 0 || a >= n || b >= n) continue; const t = b * n + a; if (!reach[t] && !g.blocked[t]) { reach[t] = 1; q.push(t); } } }
    const mx = (h0.x + h1.x) / 2, mz = (h0.z + h1.z) / 2, dx = h1.x - h0.x, dz = h1.z - h0.z, len = Math.hypot(dx, dz) || 1, px = -dz / len, pz = dx / len;
    const slots: [number, number][] = [[0, 0.0], [1, -0.28], [1, 0.3], [-1, -0.2], [-1, 0.25]];   // [sidoavstånd, längs linjen]
    const sw = MAP_SIZE ? 1.45 : 1; const spots = [[0, 0], [24 * sw, -0.24], [-24 * sw, 0.24], [24 * sw, 0.24], [-24 * sw, -0.24]];
    void slots;
    for (let k = 0; k < 5; k++) {
      let placed = false;
      for (let r = 0; r < 64 && !placed; r += 2) for (let a = 0; a < 6.3 && !placed; a += 0.8) {
        const x = Math.round(mx + px * spots[k][0] + dx * spots[k][1] + Math.cos(a) * r) + 0.5, z = Math.round(mz + pz * spots[k][0] + dz * spots[k][1] + Math.sin(a) * r) + 0.5;
        const c = s.cellOf(x, z); if (c.i < 3 || c.j < 3 || c.i >= n - 3 || c.j >= n - 3) continue;
        let ok = true; for (let j = c.j - 2; j <= c.j + 2 && ok; j++) for (let i = c.i - 2; i <= c.i + 2; i++) if (g.blocked[j * n + i] || !reach[j * n + i]) { ok = false; break; }
        if (!ok) continue; if (this.list.some(v => Math.hypot(v.x - x, v.z - z) < 14)) continue;
        if (e.buildings.some(b => !b.dead && Math.hypot(b.x - x, b.z - z) < 13)) continue;
        this.list.push({ x, z, owner: -1, trust: 0, name: NAMES[k] }); placed = true;
      }
    }
  }
  feed(team: number, idx: number) {
    const v = this.list[idx]; if (!v || !this.on) return; const e = this.sim.eco;
    if (v.owner === team) { v.owner = -1; v.trust = Math.min(v.trust, 30); e.msg('Du släppte ' + v.name, team); return; }
    if (v.owner >= 0 && v.trust > 40) { e.msg(v.name + ' är redan bunden', team); return; }
    if (e.res[team * 3] < VILLAGE_FEED) { e.msg('För lite Mat (60 behövs)', team); return; }
    e.res[team * 3] -= VILLAGE_FEED; v.owner = team; v.trust = 25; e.msg(v.name + ' försörjs nu av dig', team);
  }
  held(team: number) { let c = 0; for (const v of this.list) if (v.owner === team && v.trust >= TRUST_OK) c++; return c; }
  step() {
    if (!this.on || !this.list.length) return; const s = this.sim, e = s.eco;
    if (s.tick % 60 === 0) {
      for (const v of this.list) {
        if (v.owner >= 0) { if (e.res[v.owner * 3] >= 1) { e.res[v.owner * 3] -= 1; v.trust = Math.min(100, v.trust + 2 + s.research.levels[v.owner][1]); } else v.trust -= 3; }
        let foe = 0; for (let i = 0; i < s.count; i++) { if (!s.combat.alive[i] || s.type[i] === 0) continue; if (v.owner >= 0 && s.team[i] === v.owner) continue; if (Math.abs(s.x[i] / FX - v.x) < 7 && Math.abs(s.z[i] / FX - v.z) < 7) foe++; }
        if (foe) v.trust -= Math.min(10, 3 + foe); if (v.trust <= 0) { v.trust = 0; if (v.owner >= 0) { e.msg(v.name + ' föll ifrån', v.owner); v.owner = -1; } }
      }
    }
    for (let t = 0; t < 2; t++) this.timer[t] = this.held(t) >= LEAGUE_NEED ? this.timer[t] + 1 : 0;
  }
  winner(): number { for (let t = 0; t < 2; t++) if (this.timer[t] >= LEAGUE_TICKS) return t; return -1; }
  hash(mix: (v: number) => void) { for (const v of this.list) { mix(v.owner + 1); mix(v.trust); } mix(this.timer[0]); mix(this.timer[1]); }
}
