import { Noise, clamp, lerp, smoothstep, mulberry32 } from './noise';

export const SEA = 0;
export const WORLD = 240;           // terrängens bredd i enheter, centrerad i origo
import { PLAY_R, GRID_N as MAP_N, HALF as MAP_HALF, MAP_SIZE } from './mapsize';
export const PLAY = PLAY_R;             // kameran hålls inom +-PLAY
export let noise = new Noise(7);
let noise2 = new Noise(19);
export let WORLD_SEED = 7;

export const CENTER = { x: 2, z: 2 };

function coastX(z: number) {
  return -36 + 11 * Math.sin(z * 0.045 + 1.3) + 5 * Math.sin(z * 0.11 + 0.4) + 4 * noise.n2(z * 0.03, 3.1);
}
const POND = { x: 34, z: 24, r: 9 };

export function heightAt(x: number, z: number): number {
  const cx = coastX(z);
  const d = x - cx;                                    // avstånd inåt från kusten
  // öfall mot kartkanterna
  const edge = Math.max(Math.abs(x), Math.abs(z));
  const edgeF = smoothstep(112, 86, edge);
  // landnivå
  const inland = smoothstep(6, 46, d);
  const hills = noise.fbm(x * 0.028 + 4, z * 0.028 - 2, 4) * 5.2 + noise2.fbm(x * 0.09, z * 0.09, 3) * 0.9;
  const ridge = Math.pow(Math.max(0, 1 - Math.abs(noise.n2(x * 0.02 + 9, z * 0.02 + 1))), 3) * 6 * smoothstep(-6, -44, z);
  const north = smoothstep(-30, -62, z) * 11 * (0.55 + 0.45 * noise2.n2(x * 0.045, z * 0.045));
  let land = 2.3 + hills * inland + ridge * inland + north * inland;
  // bosättningens platå
  const pr = Math.hypot(x - CENTER.x, (z - CENTER.z) * 1.15);
  const flat = 1 - smoothstep(24, 46, pr);
  land = lerp(land, 2.5 + 0.35 * noise2.n2(x * 0.08, z * 0.08), flat);
  // damm
  const pd = Math.hypot(x - POND.x, z - POND.z);
  land -= 4.2 * Math.exp(-(pd * pd) / (POND.r * POND.r * 0.75)) * (1 - smoothstep(0, 1, 0));
  // strand och havsbotten
  let h: number;
  if (d < 0) h = -(0.9 + clamp(-d * 0.11, 0, 5.5)) + noise2.n2(x * 0.05, z * 0.05) * 0.2;
  else {
    const beach = smoothstep(0, 9, d);
    h = lerp(-0.9 + d * 0.16, land, beach);
    if (d < 5.5) h = Math.max(h, -0.9 + d * 0.22);
  }
  // kartkant: sjunk till hav
  return lerp(-4.5, h, edgeF);
}

export function slopeAt(x: number, z: number): number {
  const e = 0.6;
  const dx = heightAt(x + e, z) - heightAt(x - e, z), dz = heightAt(x, z + e) - heightAt(x, z - e);
  return Math.hypot(dx, dz) / (2 * e);
}

// Stigar mellan byggnaderna
export const PATHS: [number, number][][] = [
  [[4, 8], [2, 14], [-1, 16]],
  [[4, 8], [-4, 8], [-12, 5], [-21, 6], [-30, 9]],
  [[4, 8], [12, 6], [20, 2], [24, -4]],
  [[-4, 8], [-8, 0], [-10, -8]],
  [[12, 6], [18, 12], [22, 8]],
  [[20, 2], [30, -8], [32, -14]],
  [[2, 14], [-6, 17], [-14, 19]],
  [[4, 8], [3, 2], [5, -6], [8, -14], [14, -22]],
];
export function pathMask(x: number, z: number): number {
  let best = 1e9;
  for (const p of PATHS) for (let i = 0; i < p.length - 1; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1];
    const vx = bx - ax, vz = bz - az, wx = x - ax, wz = z - az;
    const t = clamp((vx * wx + vz * wz) / (vx * vx + vz * vz), 0, 1);
    best = Math.min(best, Math.hypot(x - (ax + vx * t), z - (az + vz * t)));
  }
  const wob = noise2.n2(x * 0.5, z * 0.5) * 0.35;
  return 1 - smoothstep(0.9 + wob, 1.9 + wob, best);
}

export interface Place { id: string; x: number; z: number; rot: number; r: number }
// Byggnadernas platser. r = fri radie som träd och buskar inte får ta.
export const PLACES: Place[] = [
  { id: 'hearth', x: 4, z: 0, rot: 0, r: 8 },
  { id: 'house1', x: -8, z: -6, rot: 0.4, r: 3.4 },
  { id: 'house2', x: -13, z: 3, rot: -0.3, r: 3.4 },
  { id: 'house3', x: -6, z: 12, rot: 0.9, r: 3.4 },
  { id: 'house4', x: 13, z: -9, rot: -0.5, r: 3.4 },
  { id: 'house5', x: -18, z: -5, rot: 0.2, r: 3.4 },
  { id: 'store', x: -1, z: 17, rot: 0.1, r: 5 },
  { id: 'field1', x: 17, z: 13, rot: 0.15, r: 6 },
  { id: 'field2', x: 25, z: 7, rot: -0.1, r: 6 },
  { id: 'barracks', x: 24, z: -7, rot: -0.4, r: 6 },
  { id: 'tower', x: 32, z: -15, rot: 0, r: 3.5 },
  { id: 'pier', x: -32, z: 9, rot: 0, r: 8 },
  { id: 'smith', x: -14, z: 16, rot: 0.5, r: 4 },
];
export function place(id: string): Place { const p = PLACES.find(q => q.id === id); if (!p) throw new Error(id); return p; }
export function blocked(x: number, z: number, margin = 0): boolean {
  for (const p of PLACES) if (Math.hypot(x - p.x, z - p.z) < p.r + margin) return true;
  return false;
}
// Byggnaders fotavtryck (halva sidor i byggnadens egna koordinater, y-rotation = rot). r>0 = cirkel.
export const FOOT: { id: string; hw: number; hd: number; cz: number; r?: number }[] = [
  { id: 'hearth', hw: 6.6, hd: 5.2, cz: 0.2 },
  { id: 'house1', hw: 2.3, hd: 2.2, cz: 0 }, { id: 'house2', hw: 2.3, hd: 2.2, cz: 0 }, { id: 'house3', hw: 2.3, hd: 2.2, cz: 0 },
  { id: 'house4', hw: 2.3, hd: 2.2, cz: 0 }, { id: 'house5', hw: 2.3, hd: 2.2, cz: 0 },
  { id: 'store', hw: 4.4, hd: 3.3, cz: 0 }, { id: 'barracks', hw: 6.3, hd: 3.5, cz: -0.8 },
  { id: 'tower', hw: 0, hd: 0, cz: 0, r: 2.9 },
];
export function footprintBlocked(x: number, z: number, margin = 0, only?: string): boolean {
  for (const f of FOOT) {
    if (only && f.id !== only) continue;
    const p = place(f.id); const dx = x - p.x, dz = z - p.z;
    if (f.r) { if (Math.hypot(dx, dz) < f.r + margin) return true; continue; }
    const c = Math.cos(p.rot), s = Math.sin(p.rot);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (Math.abs(lx) < f.hw + margin && Math.abs(lz - f.cz) < f.hd + margin) return true;
  }
  return false;
}
export function inPond(x: number, z: number, margin = 0) { return Math.hypot(x - POND.x, z - POND.z) < POND.r + 3 + margin; }
export { mulberry32, clamp, lerp, smoothstep };

/** Fiendens basplats: jämn, nåbar mark långt från byn. Rent terrängbaserad så att skogen kan lämna en glänta. */
function pickEnemySite(): { x: number; z: number } | null {
  const N = MAP_N, O = -MAP_HALF; const ok = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = O + i + 0.5, z = O + j + 0.5; ok[j * N + i] = heightAt(x, z) >= 0.25 && slopeAt(x, z) <= 0.9 && !inPond(x, z, -1.5) ? 1 : 0; }
  const seen = new Uint8Array(N * N); const si = Math.floor(4 - O), sj = Math.floor(12 - O); const q = [sj * N + si]; seen[q[0]] = 1;
  for (let h = 0; h < q.length; h++) { const k = q[h], ci = k % N, cj = (k / N) | 0; for (let d = 0; d < 4; d++) { const a = ci + [1, -1, 0, 0][d], b = cj + [0, 0, 1, -1][d]; if (a < 0 || b < 0 || a >= N || b >= N) continue; const kk = b * N + a; if (seen[kk] || !ok[kk]) continue; seen[kk] = 1; q.push(kk); } }
  let best: { x: number; z: number } | null = null, bs = -1e9;
  const LIM = MAP_HALF - 18, DMIN = MAP_SIZE ? 80 : 44, DMAX = MAP_SIZE ? 135 : 90, DIDEAL = MAP_SIZE ? 108 : 62;
  for (let z = -LIM; z <= LIM; z += 3) for (let x = -LIM; x <= LIM; x += 3) {
    const d = Math.hypot(x - 4, z); if (d < DMIN || d > DMAX) continue;
    let good = true; let sl = 0;
    for (let a = 0; a < 16 && good; a++) for (const r of [6, 12, 17]) { const px = x + Math.cos(a * 0.3927) * r, pz = z + Math.sin(a * 0.3927) * r; const c = Math.floor(pz - O) * N + Math.floor(px - O); if (!ok[c] || !seen[c]) { good = false; break; } sl += slopeAt(px, pz); }
    if (!good || heightAt(x, z) < 1.2) continue;
    // Kransen kan vara plan trots ett hinder mitt i Hjärtats 14 × 12 rutor.
    for (let j = z - O - 6; j < z - O + 6 && good; j++)
      for (let i = x - O - 7; i < x - O + 7; i++)
        if (!ok[j * N + i] || !seen[j * N + i]) { good = false; break; }
    if (!good) continue;
    const sc = Math.min(d, MAP_SIZE ? 120 : 70) - sl * 2 - Math.abs(d - DIDEAL) * 0.2; if (sc > bs) { bs = sc; best = { x, z }; }
  }
  return best;
}
export let ENEMY_SITE = pickEnemySite();
if (ENEMY_SITE) PLACES.push({ id: 'enemy', x: ENEMY_SITE.x, z: ENEMY_SITE.z, rot: 0, r: 20 });
/** Ny karta ur ett frö. Anropas före allt som bygger världen. Provar närliggande frön tills en fiendebas får plats. Returnerar fröet som används. */
export function reseed(seed: number): number {
  for (let k = 0; k < 40; k++) {
    const sd = seed + k * 131; noise = new Noise(sd); noise2 = new Noise(19 + (sd - 7) * 13); WORLD_SEED = sd;
    const i = PLACES.findIndex(p => p.id === 'enemy'); if (i >= 0) PLACES.splice(i, 1);
    ENEMY_SITE = pickEnemySite();
    if (ENEMY_SITE) { PLACES.push({ id: 'enemy', x: ENEMY_SITE.x, z: ENEMY_SITE.z, rot: 0, r: 20 }); return sd; }
  }
  return WORLD_SEED;
}
