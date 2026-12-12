import { heightAt, slopeAt, footprintBlocked, inPond } from '../world';
import { genScatter } from '../scatter';

export interface Grid { n: number; ox: number; oz: number; blocked: Uint8Array; terrain?: Uint8Array; water?: Uint8Array }
import { GRID_N, HALF } from '../mapsize';
export { GRID_N };

/** Vatten vid en viss havsnivå: lågt land och dammen, som växer med nivån och krymper när den sjunker. */
export function isWaterAt(x: number, z: number, sea: number) { return heightAt(x, z) < sea + 0.25 || inPond(x, z, -1.5 + 5 * sea); }
/** Bygger hinderrutnätet ur världen (vatten, branter, byggnader, träd, stenar). withWater=false ger bara det som inte är vatten. */
export function buildWorldGrid(withWater = true): Grid {
  const n = GRID_N, ox = -HALF, oz = -HALF;
  const blocked = new Uint8Array(n * n), water = blocked.slice();
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = ox + i + 0.5, z = oz + j + 0.5;
    const k = j * n + i;
    if (withWater && isWaterAt(x, z, 0)) water[k] = 1;
    if (slopeAt(x, z) > 0.9) blocked[k] = 1;
  }
  const sc = genScatter();
  const stamp = (x: number, z: number, r: number) => {
    const i0 = Math.floor(x - r - ox), i1 = Math.floor(x + r - ox), j0 = Math.floor(z - r - oz), j1 = Math.floor(z + r - oz);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      if (i < 0 || j < 0 || i >= n || j >= n) continue;
      const cx = ox + i + 0.5, cz = oz + j + 0.5;
      if (Math.hypot(cx - x, cz - z) <= r + 0.5) blocked[j * n + i] = 1;
    }
  };
  for (const t of sc.trees) stamp(t.x, t.z, 0.45);
  for (const r of sc.rocks) if (r.s > 0.7) stamp(r.x, r.z, r.s * 0.85);
  const terrain = blocked.slice();
  for (let k = 0; k < blocked.length; k++) {
    if (water[k] || footprintBlocked(ox + k % n + 0.5, oz + Math.floor(k / n) + 0.5, 0.1)) blocked[k] = 1;
  }
  return { n, ox, oz, blocked, terrain, water };
}
export function emptyGrid(n: number): Grid { return { n, ox: -n / 2, oz: -n / 2, blocked: new Uint8Array(n * n) }; }
