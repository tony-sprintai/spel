import * as THREE from 'three';
import { Builder, mat, cyl, cone, ico, windify, windDepth, boxB } from './geom';
import { heightAt, slopeAt, pathMask, blocked, inPond, noise, mulberry32, WORLD, PLACES, smoothstep, clamp } from './world';
import { theme } from './theme';

const rnd = mulberry32(2025);
const R = (a: number, b: number) => a + (b - a) * rnd();
const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)];

function cypressGeo() {
  const b = new Builder(); const trunk = 0x5a3d26;
  b.add(cyl(0.12, 0.2, 0.9, 6), mat(), trunk, { grad: [0, 0.9, 0.6, 1] });
  const pal = theme.treeCypress; const c = pal[0];
  const parts: [number, number, number][] = [[0.8, 0.95, 0.62], [1.9, 1.05, 0.5], [3.0, 0.9, 0.38], [3.9, 0.7, 0.26]];
  parts.forEach(([y, sy, sx], i) => b.add(ico(1, 1), mat(0, y + 0.3, 0, sx, sy * 0.95 + 0.4, sx), c, { grad: [y - sy, y + sy, 0.55, 1.15], jitter: 0.18, shade: 1 - i * 0.02 }));
  b.add(cone(0.2, 0.9, 6), mat(0, 4.2, 0), c, { grad: [4.2, 5.1, 0.9, 1.2] });
  return b.build();
}
function oliveGeo() {
  const b = new Builder(); const trunk = 0x6e5638;
  b.add(cyl(0.2, 0.3, 1.2, 6), mat(0, 0, 0, 1, 1, 1, 0.1, 0, 0.12), trunk, { grad: [0, 1.2, 0.55, 1] });
  b.add(cyl(0.12, 0.2, 1.4, 6), mat(0.05, 0.6, 0, 1, 1, 1, -0.4, 0, -0.5), trunk, { grad: [0, 1.4, 0.7, 1] });
  b.add(cyl(0.1, 0.17, 1.1, 5), mat(-0.05, 0.7, 0, 1, 1, 1, 0.5, 0.5, 0.45), trunk, { grad: [0, 1.1, 0.7, 1] });
  const cs: [number, number, number, number, number][] = [[0, 2.1, 0, 1.25, 0.8], [0.9, 1.9, 0.3, 0.9, 0.62], [-0.8, 2.0, -0.2, 0.95, 0.65], [0.1, 2.7, 0.2, 0.8, 0.55], [-0.2, 1.7, 0.8, 0.75, 0.52]];
  cs.forEach(([x, y, z, r, sy]) => b.add(ico(1, 1), mat(x, y, z, r, r * sy, r), 0xffffff, { grad: [y - r * sy, y + r * sy, 0.62, 1.2], jitter: 0.22 }));
  return b.build();
}
function pineGeo() {
  const b = new Builder(); const trunk = 0x6a4a2e;
  b.add(cyl(0.18, 0.3, 3.6, 7), mat(0, 0, 0, 1, 1, 1, 0.05, 0, -0.06), trunk, { grad: [0, 3.6, 0.55, 1] });
  b.add(cyl(0.1, 0.15, 1.3, 5), mat(0, 2.9, 0, 1, 1, 1, 0, 0, 0.6), trunk, { grad: [2.9, 4.2, 0.8, 1] });
  const cs: [number, number, number, number][] = [[0, 4.1, 0, 1.9], [1.6, 3.8, 0.4, 1.3], [-1.5, 3.9, -0.4, 1.4], [0.3, 4.6, 0.3, 1.2], [-0.2, 3.7, 1.5, 1.2]];
  cs.forEach(([x, y, z, r]) => b.add(ico(1, 1), mat(x, y, z, r, r * 0.42, r), 0xffffff, { grad: [y - r * 0.4, y + r * 0.4, 0.58, 1.18], jitter: 0.25 }));
  return b.build();
}
function bushGeo() {
  const b = new Builder();
  [[0, 0.35, 0, 0.7], [0.5, 0.28, 0.2, 0.5], [-0.45, 0.3, -0.1, 0.55], [0.1, 0.5, -0.4, 0.45]].forEach(([x, y, z, r]) => b.add(ico(1, 1), mat(x, y, z, r, r * 0.72, r), 0xffffff, { grad: [y - r * 0.7, y + r * 0.7, 0.6, 1.15], jitter: 0.16 }));
  return b.build();
}
function rockGeo(seed: number) {
  const b = new Builder(); const r = mulberry32(seed);
  const g = ico(1, 1);
  b.add(g, mat(0, 0.2, 0, 1 + r() * 0.4, 0.62 + r() * 0.3, 0.9 + r() * 0.4, r() * 0.5, r() * 6, r() * 0.5), 0xffffff, { grad: [-0.6, 0.8, 0.6, 1.15], jitter: 0.5 });
  return b.build();
}
function grassGeo() {
  const b = new Builder();
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI;
    const g = new THREE.BufferGeometry();
    const w = 0.09, h = 1;
    const v = new Float32Array([-w, 0, 0, w, 0, 0, -w * 0.45, h * 0.55, 0, w * 0.45, h * 0.55, 0, 0, h, 0]);
    g.setAttribute('position', new THREE.BufferAttribute(v, 3));
    g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 0, 2, 1, 1, 2, 3, 2, 4, 3]);
    b.add(g, mat(0, 0, 0, 1, 1, 1, 0, a, 0), 0xffffff, { grad: [0, 1, 0.7, 1.3] });
  }
  const geo = b.build();
  // gräs ska ha uppåtriktade normaler för mjuk ljussättning
  const n = geo.attributes.normal as THREE.BufferAttribute;
  for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);
  return geo;
}

function inst(geo: THREE.BufferGeometry, count: number, h: number, amp: number, opts: { cast?: boolean; roughness?: number } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: opts.roughness ?? 0.92, metalness: 0 });
  if (amp > 0) windify(m, h, amp);
  const mesh = new THREE.InstancedMesh(geo, m, count);
  mesh.castShadow = opts.cast ?? true; mesh.receiveShadow = true;
  if (amp > 0 && mesh.castShadow) mesh.customDepthMaterial = windDepth(h, amp);
  mesh.frustumCulled = false;
  return mesh;
}

export interface Prop { x: number; z: number; r: number }
export const treePositions: Prop[] = [];

export function buildProps(scene: THREE.Scene, grassCount: number) {
  const group = new THREE.Group(); group.name = 'props';
  const dummy = new THREE.Object3D(); const col = new THREE.Color();
  const aoList: { x: number; z: number; r: number; a: number }[] = [];
  const taken: Prop[] = [];
  const free = (x: number, z: number, r: number) => { for (const p of taken) if (Math.hypot(p.x - x, p.z - z) < p.r + r) return false; return true; };

  type Cand = { x: number; z: number; s: number; rot: number; tint: number; type: number };
  const cyp: Cand[] = [], oli: Cand[] = [], pin: Cand[] = [], bus: Cand[] = [];
  const tries = 14000;
  for (let i = 0; i < tries; i++) {
    const x = R(-95, 95), z = R(-95, 95);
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
  const place = (geo: THREE.BufferGeometry, list: Cand[], palette: number[], h: number, amp: number, yoff = 0) => {
    const mesh = inst(geo, list.length, h, amp);
    list.forEach((c, i) => {
      const y = heightAt(c.x, c.z) + yoff - 0.05;
      dummy.position.set(c.x, y, c.z); dummy.rotation.set(0, c.rot, 0);
      dummy.scale.set(c.s * (0.9 + c.tint * 0.2), c.s * (0.9 + (1 - c.tint) * 0.25), c.s * (0.9 + c.tint * 0.2)); dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      col.setHex(pick(palette)).multiplyScalar(0.86 + c.tint * 0.3); mesh.setColorAt(i, col);
      treePositions.push({ x: c.x, z: c.z, r: 1.2 * c.s });
    });
    mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    group.add(mesh); return mesh;
  };
  // Palettens färger finns inbakade i trädens vertexfärger för stammar; lövverket är vitt och färgas per instans.
  place(cypressGeo(), cyp, [0xffffff], 5.3, 0.22);
  const ol = place(oliveGeo(), oli, theme.treeOlive, 3.6, 0.16);
  const pi = place(pineGeo(), pin, theme.treePine, 6.2, 0.2);
  const bu = place(bushGeo(), bus, [0x6f8d3b, 0x7d9a4a, 0x8a8f4a, 0x9b9a52, 0x587a3a], 1.0, 0.07);
  void ol; void pi; void bu;

  // Stenar
  const rocks: { x: number; z: number; s: number; rot: number }[] = [];
  for (let i = 0; i < 9000 && rocks.length < 420; i++) {
    const x = R(-100, 100), z = R(-100, 100);
    const h = heightAt(x, z);
    if (h < -0.3 || blocked(x, z, 3.2) || inPond(x, z, -3)) continue;
    const sl = slopeAt(x, z);
    const ok = sl > 0.5 || h > 8 || (h > -0.2 && h < 1.2 && rnd() < 0.05) || rnd() < 0.01;
    if (!ok || pathMask(x, z) > 0.2) continue;
    const big = (sl > 0.5 || h > 8) && rnd() < 0.55;
    rocks.push({ x, z, s: big ? R(1.4, 3.4) : R(0.35, 1.0), rot: R(0, 6.28) });
  }
  const rockColors = [theme.rock, theme.rockDark, 0xb2a994, 0x8a8478];
  for (let v = 0; v < 3; v++) {
    const list = rocks.filter((_, i) => i % 3 === v);
    const mesh = inst(rockGeo(11 + v * 7), list.length, 1, 0, { roughness: 0.96 });
    list.forEach((r, i) => {
      dummy.position.set(r.x, heightAt(r.x, r.z) - r.s * 0.12, r.z); dummy.rotation.set(R(-0.1, 0.1), r.rot, R(-0.1, 0.1)); dummy.scale.set(r.s, r.s * R(0.7, 1.1), r.s * R(0.85, 1.2)); dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix); col.setHex(pick(rockColors)).multiplyScalar(R(0.85, 1.12)); mesh.setColorAt(i, col);
      if (r.s > 0.8) aoList.push({ x: r.x, z: r.z, r: r.s * 1.5, a: 0.3 });
    });
    mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    group.add(mesh);
  }

  // Gräs
  const gg = grassGeo();
  const gm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 });
  windify(gm, 1, 0.5);
  const grass = new THREE.InstancedMesh(gg, gm, grassCount);
  grass.receiveShadow = false; grass.castShadow = false; grass.frustumCulled = false;
  let gi = 0;
  for (let i = 0; i < grassCount * 5 && gi < grassCount; i++) {
    const x = R(-72, 72), z = R(-72, 72);
    const h = heightAt(x, z);
    if (h < 1.05 || blocked(x, z, 0) || inPond(x, z, 0) || slopeAt(x, z) > 0.7) continue;
    if (pathMask(x, z) > 0.3 && rnd() < 0.9) continue;
    const dens = noise.fbm(x * 0.09 + 2, z * 0.09 - 5, 2) * 0.5 + 0.5;
    if (rnd() > dens * 1.3) continue;
    const s = R(0.32, 0.7) * (0.7 + dens * 0.6);
    dummy.position.set(x, h - 0.02, z); dummy.rotation.set(0, R(0, 6.28), 0); dummy.scale.set(s * 1.3, s, s * 1.3); dummy.updateMatrix();
    grass.setMatrixAt(gi, dummy.matrix);
    const dry = smoothstep(0.42, 0.72, noise.fbm(x * 0.045 + 30, z * 0.045 - 10, 3) * 0.5 + 0.5);
    col.setHex(theme.grassLush).lerp(new THREE.Color(theme.grassDry), dry).multiplyScalar(R(0.85, 1.25)); grass.setColorAt(gi, col);
    gi++;
  }
  grass.count = gi;
  grass.instanceMatrix.needsUpdate = true; if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
  group.add(grass);

  // Blommor
  const fg = new Builder();
  fg.add(new THREE.IcosahedronGeometry(0.07, 0), mat(0, 0.28, 0), 0xffffff, { grad: [0.2, 0.36, 0.9, 1.1] });
  fg.add(cyl(0.012, 0.012, 0.28, 3), mat(), 0x58803a);
  const fm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 });
  windify(fm, 0.36, 0.5);
  const nf = 1800; const fl = new THREE.InstancedMesh(fg.build(), fm, nf); fl.frustumCulled = false;
  const fcols = [0xf3d33a, 0xf7f3e8, 0xb06ad0, 0xe86a5a, 0xf0a030];
  let fi = 0;
  for (let i = 0; i < nf * 6 && fi < nf; i++) {
    const x = R(-70, 70), z = R(-70, 70), h = heightAt(x, z);
    if (h < 1.2 || h > 7 || blocked(x, z, 0) || inPond(x, z) || pathMask(x, z) > 0.2 || slopeAt(x, z) > 0.6) continue;
    const cl = noise.fbm(x * 0.15 + 5, z * 0.15 - 8, 2); if (cl < 0.12) continue;
    dummy.position.set(x, h - 0.02, z); dummy.rotation.set(0, R(0, 6), 0); const s = R(0.8, 1.5); dummy.scale.set(s, s, s); dummy.updateMatrix();
    fl.setMatrixAt(fi, dummy.matrix); col.setHex(fcols[Math.floor(cl * 40) % fcols.length]); fl.setColorAt(fi, col); fi++;
  }
  fl.count = fi; fl.instanceMatrix.needsUpdate = true; if (fl.instanceColor) fl.instanceColor.needsUpdate = true;
  group.add(fl);

  scene.add(group);
  return { group, ao: aoList, treeCount: cyp.length + oli.length + pin.length };
}

/** Mjuka markskuggor (kontaktskuggor) som decaler */
export function buildAO(list: { x: number; z: number; r: number; a: number }[]) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d')!; const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,0.95)'); gr.addColorStop(0.45, 'rgba(0,0,0,0.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  const geo = new THREE.PlaneGeometry(2, 2); geo.rotateX(-Math.PI / 2);
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, color: 0x1a1408, opacity: 0.55, fog: true });
  const mesh = new THREE.InstancedMesh(geo, m, list.length);
  const d = new THREE.Object3D();
  list.forEach((o, i) => { d.position.set(o.x, heightAt(o.x, o.z) + 0.05, o.z); d.scale.set(o.r, 1, o.r); d.updateMatrix(); mesh.setMatrixAt(i, d.matrix); });
  mesh.renderOrder = 1; mesh.frustumCulled = false;
  return mesh;
}
export { WORLD, PLACES, boxB, clamp };
