import * as T from 'three';
import { Builder, boxB, mat, cone, cyl, ico } from '../geom';
import type { Town } from '../sim/coast';

export const timber = 0x78442f,
  straw = 0xe7b768,
  chalk = 0xffe6bc;
export class Model extends Builder {
  beam(x: number, y: number, z: number, w: number, h: number, d: number, c = timber, tilt = 0) {
    this.add(boxB(w, h, d), mat(x, y, z, 1, 1, 1, 0, 0, tilt), c);
  }
  mesh() {
    const m = new T.Mesh(
      this.build(),
      new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.88 }),
    );
    m.castShadow = m.receiveShadow = true;
    return m;
  }
  house(x: number, y: number, z: number, r: number, roof: number, folk: number) {
    if (folk === 1) {
      this.add(cyl(1.05 * r, 1.22 * r, 1.1 * r, 10), mat(x, y, z), chalk);
      this.add(cone(1.43 * r, 1.36 * r, 10), mat(x, y + r, z), roof);
      this.beam(x, y, z + 1.15 * r, 0.62 * r, 1.1 * r, 0.18, timber);
      this.beam(x, y + 2.25 * r, z, 0.08, 0.8, 0.08);
      this.beam(x + 0.34, y + 2.77 * r, z, 0.65, 0.25, 0.06, roof);
      return;
    }
    if (folk === 3) {
      for (const dx of [-0.85, 0.85])
        for (const dz of [-0.7, 0.7]) this.beam(x + dx * r, y - 2, z + dz * r, 0.18, 2 + r, 0.18);
      y += 0.8 * r;
      this.beam(x, y, z, 2.6 * r, 0.18, 2.2 * r);
    }
    this.beam(x, y, z, 2 * r, 1.62 * r, 1.7 * r, chalk);
    this.beam(x, y, z + 0.86 * r, 0.52 * r, 1.07 * r, 0.1);
    for (const dx of [-1, 1]) {
      this.beam(x + dx * 0.69 * r, y + 0.68 * r, z + 0.86 * r, 0.37 * r, 0.54 * r, 0.12, 0x325152);
      this.beam(x + dx * 0.98 * r, y, z + 0.86 * r, 0.09, 1.6 * r, 0.12);
    }
    this.beam(x, y + 1.41 * r, z, 2.35 * r, 0.17, 2 * r);
    if (folk === 0) {
      this.beam(x, y + 1.55 * r, z, 2.45 * r, 0.22, 2.1 * r, roof);
      this.beam(x, y + 1.75 * r, z, 1.54 * r, 0.59 * r, 1.21 * r, chalk);
      this.beam(x, y + 2.29 * r, z, 1.84 * r, 0.19, 1.51 * r, roof);
    } else {
      this.add(cone(1.66 * r, 1.27 * r, 4), mat(x, y + 1.5 * r, z, 1, 1, 0.91, 0, 0.785), roof);
      this.beam(x + 0.58 * r, y + 1.65 * r, z - 0.29 * r, 0.32 * r, 1.02 * r, 0.32 * r, 0x9a6d52);
    }
  }
}

export function village(t: Town, side: number) {
  const b = new Model(),
    roof = side ? 0x207780 : 0xc9512d;
  for (const [x, z, r] of [
    [15, -2.8, 1.4],
    [18.8, -3.6, 1],
    [15.6, -6.8, 1],
    [19, -7.2, 1.28],
    [20.6, 1, 1.15],
    [22, -4, 0.82],
  ]) {
    b.house(x, 2.91, z, r, roof, t.folk);
  }
  if (t.folk === 2) b.house(13.4, 2.93, -6, 0.76, roof, 2);
  if (t.previous === false && t.trust !== 50)
    for (let j = 0; j < 4; j++) b.beam(15 + j * 0.6, 2.96, 9, 0.44, 0.5 + (j % 2) * 0.5, 0.48, 0x746352);
  for (let i = 0; i < 8; i++)
    b.beam(17 + i * 0.45, 2.97, 6, 0.36, 0.19 + Math.sin(i) * 0.07, 5, i % 2 ? 0xb58739 : 0xe9b54b);
  for (const dz of [3.4, 8.6]) {
    b.beam(18.5, 3.35, dz, 4.2, 0.1, 0.12);
    for (let i = 0; i < 4; i++) b.beam(16.6 + i * 1.25, 2.97, dz, 0.11, 0.73, 0.11);
  }
  return b.mesh();
}
export function warehouse() {
  const b = new Model();
  b.beam(0, 0, 0, 2.65, 0.3, 2.25);
  b.house(0, 0.27, 0, 1.13, 0x995137, 2);
  for (let i = 0; i < 3; i++) b.beam(-1 + i * 0.7, 0.15, 1.22, 0.55, 0.56, 0.52, straw);
  return b.mesh();
}
export function boat(color: number) {
  const b = new Model();
  b.add(cyl(1.5, 1.07, 0.62, 8), mat(0, -0.17, 0, 1, 1, 0.48), timber);
  b.add(cyl(1.29, 1.29, 0.1, 8), mat(0, 0.43, 0, 1, 1, 0.48), straw);
  b.beam(0.16, 0.42, 0, 0.09, 2.78, 0.09);
  for (let n = 0; n < 10; n++) {
    const w = 1.42 - n * 0.125;
    b.beam(
      0.1 - w / 2,
      0.83 + 0.196 * n,
      Math.sin(n * 0.32) * 0.19,
      w,
      0.21,
      0.08,
      n % 4 === 0 ? color : chalk,
    );
  }
  b.beam(0.4, 2.9, 0, 0.62, 0.31, 0.06, color);
  return b.mesh();
}
export function cart() {
  const b = new Model();
  b.beam(0, 0.33, 0, 1.75, 0.41, 0.88);
  for (const dx of [-0.46, 0.46]) {
    b.beam(dx, 0.75, 0, 0.75, 0.49, 0.79, straw);
    for (const dz of [-0.48, 0.48])
      b.add(cyl(0.34, 0.34, 0.12, 9), mat(dx, 0.34, dz, 1, 1, 1, Math.PI / 2), 0x402c24);
  }
  return b.mesh();
}
export function crossing(bridge: boolean) {
  const b = new Model(),
    h = bridge ? 3.25 : 1.88,
    d = bridge ? 1.62 : 2.5;
  for (let x = -13; x <= 13; x++) {
    b.beam(x, h - 0.25, 0, 0.99, 0.25, d, x % 2 ? 0xb78854 : 0xcd9d6a);
    if (x % 2 === 0)
      for (const z of [-d / 2, d / 2]) b.beam(x, -1, z, 0.23, h + 1.65, 0.23, bridge ? timber : 0x98846f);
  }
  for (const z of [-d / 2, d / 2]) b.beam(0, h + 0.5, z, 26, 0.14, 0.12);
  return b.mesh();
}
export function jetty() {
  const b = new Model();
  for (let i = 0; i < 15; i++) b.beam(6.6 + i * 0.44, 2.91, 6, 0.42, 0.18, 1.94, i % 2 ? 0xbf8656 : 0xd19c68);
  for (let j = 0; j < 4; j++) for (const z of [5, 7]) b.beam(6.7 + j * 1.9, -1, z, 0.25, 4.5, 0.25);
  b.beam(7.5, 3, 6, 0.8, 0.69, 0.8, straw);
  return b.mesh();
}
export function lighthouse() {
  const b = new Model();
  b.add(ico(1, 1), mat(0, 0.6, 0, 3.4, 2.85, 3.1), 0x716b5c);
  for (let j = 0; j < 5; j++)
    b.add(cyl(1.16 - j * 0.1, 1.26 - j * 0.1, 1.1, 10), mat(0, 2.75 + j * 1.1, 0), j % 2 ? 0xbf4023 : chalk);
  b.add(cyl(1.18, 1.18, 0.27, 12), mat(0, 8.25, 0), timber);
  b.add(cone(1.14, 1.04, 10), mat(0, 9.73, 0), 0x286864);
  b.beam(0, 10.6, 0, 0.07, 1.6, 0.07);
  b.beam(0.62, 11.5, 0, 1.25, 0.56, 0.05, 0xc33620);
  return b.mesh();
}
