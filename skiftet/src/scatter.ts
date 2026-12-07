// Ren data om var träd, buskar och stenar står. Används av både renderaren och simuleringen (hinder).
import { MAP_SIZE, SCATTER_R, SCATTER_TRIES } from './mapsize';
import { heightAt, slopeAt, pathMask, blocked, inPond, noise, mulberry32, smoothstep } from './world';

export interface Cand { x: number; z: number; s: number; rot: number; tint: number; type: number }
export interface Rock { x: number; z: number; s: number; rot: number }
export interface Scatter { cyp: Cand[]; oli: Cand[]; pin: Cand[]; bus: Cand[]; rocks: Rock[]; ao: { x: number; z: number; r: number; a: number }[]; trees: { x: number; z: number; r: number }[] }

let cache: Scatter | null = null;
export function resetScatter() { cache = null; }
export function genScatter(): Scatter {
  if (cache) return cache;
  const rnd = mulberry32(2025);
  const R = (a: number, b: number) => a + (b - a) * rnd();
  const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)];
  void pick;
  const taken: { x: number; z: number; r: number }[] = [];
  const free = (x: number, z: number, r: number) => { for (const p of taken) if (Math.hypot(p.x - x, p.z - z) < p.r + r) return false; return true; };
  const aoList: { x: number; z: number; r: number; a: number }[] = [];
  type Cand2 = Cand;
  const cyp: Cand2[] = [], oli: Cand2[] = [], pin: Cand2[] = [], bus: Cand2[] = [];
  const tries = SCATTER_TRIES;
  for (let i = 0; i < tries; i++) {
    const x = R(-SCATTER_R, SCATTER_R), z = R(-SCATTER_R, SCATTER_R);
    const h = heightAt(x, z);
    if (h < 0.95 || h > 13) continue;
    if (blocked(x, z, 1.4) || inPond(x, z, -1)) continue;
    if (pathMask(x, z) > 0.12) continue;
    const sl = slopeAt(x, z);
    if (sl > 0.75) continue;
    const f = noise.fbm(x * 0.05 + 3, z * 0.05 + 9, 3) * 0.5 + 0.5;            // skogsmask
    const nearHub = Math.hypot(x - 2, z - 2);
    const forest = smoothstep(0.5, 0.72, f) * smoothstep(20, 42, nearHub);
    const coast = 1 - smoothstep(1.0, 4.5, h);
    const r1 = rnd();
    if (r1 < forest * 0.7) {
      const t = rnd();
      const s = R(0.8, 1.35);
      if (h > 5.5 || t < 0.5) { const r = 1.6 * s; if (free(x, z, r)) { pin.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 2 }); taken.push({ x, z, r }); aoList.push({ x, z, r: 2.4 * s, a: 0.4 }); } }
      else if (t < 0.8) { const r = 1.3 * s; if (free(x, z, r)) { cyp.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 0 }); taken.push({ x, z, r }); aoList.push({ x, z, r: 1.5 * s, a: 0.35 }); } }
      else { const r = 1.5 * s; if (free(x, z, r)) { oli.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 1 }); taken.push({ x, z, r }); aoList.push({ x, z, r: 2.2 * s, a: 0.35 }); } }
    } else if (coast > 0.2 && r1 < 0.03 + coast * 0.04) {
      const s = R(0.9, 1.3); const r = 1.6 * s; if (free(x, z, r)) { pin.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 2 }); taken.push({ x, z, r }); aoList.push({ x, z, r: 2.4 * s, a: 0.4 }); }
    } else if (nearHub < 40 && r1 > 0.985 && h < 7) {
      // enstaka olivträd och cypresser nära byn
      const s = R(0.8, 1.15); const r = 1.4 * s;
      if (free(x, z, r)) { if (rnd() < 0.5) cyp.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 0 }); else oli.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 1 }); taken.push({ x, z, r }); aoList.push({ x, z, r: 1.8 * s, a: 0.33 }); }
    } else if (r1 > 0.9 && f > 0.4) {
      const s = R(0.7, 1.4); const r = 0.7 * s; if (free(x, z, r)) { bus.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 3 }); taken.push({ x, z, r: r * 0.7 }); }
    }
  }
  // Stenar
  const rocks: { x: number; z: number; s: number; rot: number }[] = [];
  for (let i = 0; i < (MAP_SIZE ? 13500 : 9000) && rocks.length < (MAP_SIZE ? 640 : 420); i++) {
    const x = R(-SCATTER_R - 5, SCATTER_R + 5), z = R(-SCATTER_R - 5, SCATTER_R + 5);
    const h = heightAt(x, z);
    if (h < -0.3 || blocked(x, z, 3.2) || inPond(x, z, -3)) continue;
    const sl = slopeAt(x, z);
    const ok = sl > 0.5 || h > 8 || (h > -0.2 && h < 1.2 && rnd() < 0.05) || rnd() < 0.01;
    if (!ok || pathMask(x, z) > 0.2) continue;
    const big = (sl > 0.5 || h > 8) && rnd() < 0.55;
    rocks.push({ x, z, s: big ? R(1.4, 3.4) : R(0.35, 1.0), rot: R(0, 6.28) });
  }
  for (const r of rocks) if (r.s > 0.8) aoList.push({ x: r.x, z: r.z, r: r.s * 1.5, a: 0.3 });
  const trees = [...cyp, ...oli, ...pin].map(c => ({ x: c.x, z: c.z, r: 1.2 * c.s }));
  cache = { cyp, oli, pin, bus, rocks, ao: aoList, trees };
  return cache;
}
