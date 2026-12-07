import * as THREE from 'three';
import { Builder, mat, boxB, cyl, cone, ico, windify } from './geom';
import { heightAt, PLACES, place } from './world';
import { theme } from './theme';
import { shared } from './terrain';

export const buildingUniforms = { uNight: { value: 0 } };
const teamCols = { A: new THREE.Color(theme.teamA), B: new THREE.Color(theme.teamB) };
export function setBuildingColors(a: number, b: number) { teamCols.A.setHex(a); teamCols.B.setHex(b); }

/** Material med lagfärg (aTeam), lysande delar (aGlow) och flaggvajande (aWave) */
export function buildingMaterial(team: 'A' | 'B') {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0 });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = shared.time; sh.uniforms.uTeam = { value: teamCols[team] }; sh.uniforms.uNight = buildingUniforms.uNight;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
      attribute float aTeam; attribute float aGlow; attribute float aWave; varying float vTeam; varying float vGlow; uniform float uTime;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vTeam = aTeam; vGlow = aGlow;
        if (aWave > 0.0) {
          float ph = uTime*5.2 + position.x*2.3 + position.y*1.4;
          transformed.z += (sin(ph) + 0.5*sin(ph*2.1 + 1.3)) * 0.075 * aWave;
          transformed.y += sin(ph*1.3) * 0.02 * aWave;
        }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTeam; varying float vGlow; uniform vec3 uTeam; uniform float uNight;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeam * (0.35 + 0.9*vColor.r) , vTeam);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0,0.62,0.22) * vGlow * (0.15 + uNight*2.4);`);
  };
  m.customProgramCacheKey = () => 'bld' + team;
  return m;
}

const T = theme;
const cWall = new THREE.Color(T.wall);
const wallVar = (k: number) => cWall.clone().offsetHSL((k - 0.5) * 0.03, (k - 0.5) * 0.1, (k - 0.5) * 0.08);

const TEAM = { extra: { aTeam: 1 } };
const GLOW = { extra: { aGlow: 1 } };

function door(b: Builder, x: number, y: number, z: number, w: number, h: number, ry = 0) {
  b.add(boxB(w + 0.3, h + 0.18, 0.16), mat(x, y, z, 1, 1, 1, 0, ry, 0), T.timberDark);
  b.add(boxB(w, h, 0.2), mat(x, y, z + 0.005, 1, 1, 1, 0, ry, 0), 0x1b120c, { grad: [0, h, 0.7, 1] });
}
function window_(b: Builder, x: number, y: number, z: number, w: number, h: number, ry = 0) {
  b.add(boxB(w + 0.14, h + 0.14, 0.1), mat(x, y - 0.07, z, 1, 1, 1, 0, ry, 0), T.timberDark);
  b.add(boxB(w, h, 0.14), mat(x, y, z + 0.01, 1, 1, 1, 0, ry, 0), 0xd9a64a, GLOW);
}
function beams(b: Builder, w: number, y: number, z: number, n: number, ry = 0, len = 0.5) {
  for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * (w / n); b.add(cyl(0.09, 0.09, len, 6), mat(Math.cos(ry) * x + Math.sin(ry) * z, y, -Math.sin(ry) * x + Math.cos(ry) * z, 1, 1, 1, Math.PI / 2, ry, 0), T.timber, { grad: [0, len, 0.6, 1] }); }
}
function parapet(b: Builder, w: number, d: number, y: number, color: number | THREE.Color, hgt = 0.35) {
  b.add(boxB(w + 0.3, hgt, 0.28), mat(0, y, d / 2 + 0.07), color, { grad: [0, hgt, 0.8, 1.1] });
  b.add(boxB(w + 0.3, hgt, 0.28), mat(0, y, -d / 2 - 0.07), color, { grad: [0, hgt, 0.8, 1.1] });
  b.add(boxB(0.28, hgt, d), mat(w / 2 + 0.07, y, 0), color, { grad: [0, hgt, 0.8, 1.1] });
  b.add(boxB(0.28, hgt, d), mat(-w / 2 - 0.07, y, 0), color, { grad: [0, hgt, 0.8, 1.1] });
}
function horns(b: Builder, x: number, y: number, z: number, s: number) {
  // Kulthorn (påhittad symbol i tidens anda): två uppåtsvängda horn på en sockel
  b.add(boxB(0.9 * s, 0.25 * s, 0.4 * s), mat(x, y, z), T.stone, { grad: [0, 0.25 * s, 0.8, 1.1] });
  b.add(cone(0.16 * s, 1.0 * s, 6), mat(x - 0.32 * s, y + 0.22 * s, z, 1, 1, 1, 0, 0, 0.35), T.stone, { grad: [0, 1.0 * s, 0.85, 1.2] });
  b.add(cone(0.16 * s, 1.0 * s, 6), mat(x + 0.32 * s, y + 0.22 * s, z, 1, 1, 1, 0, 0, -0.35), T.stone, { grad: [0, 1.0 * s, 0.85, 1.2] });
}
function column(b: Builder, x: number, y: number, z: number, h: number) {
  b.add(cyl(0.34, 0.34, 0.2, 8), mat(x, y, z), 0x2a2420, { grad: [0, 0.2, 0.8, 1] });
  b.add(cyl(0.42, 0.28, h, 10), mat(x, y + 0.2, z), 0xb8402a, { grad: [0, h, 0.7, 1.15] });  // smalnar nedåt, vidgas uppåt
  b.add(cyl(0.5, 0.42, 0.28, 10), mat(x, y + 0.2 + h, z), 0x1d1814, { grad: [0, 0.28, 0.8, 1.1] });
  b.add(boxB(1.1, 0.22, 1.1), mat(x, y + 0.48 + h, z), T.stone, { grad: [0, 0.22, 0.85, 1.1] });
}
function flag(b: Builder, x: number, y: number, z: number, h: number, w: number, ry = 0) {
  b.add(cyl(0.07, 0.09, h, 6), mat(x, y, z, 1, 1, 1, 0, ry, 0), T.timberDark, { grad: [0, h, 0.6, 1] });
  b.add(ico(0.16, 0), mat(x, y + h + 0.1, z), T.bronze);
  const cloth = new THREE.PlaneGeometry(w, w * 0.62, 8, 4); cloth.translate(w / 2 + 0.05, 0, 0);
  const g = cloth;
  b.add(g, mat(x, y + h - w * 0.4, z, 1, 1, 1, 0, ry, 0), 0xffffff, { extraFn: (px) => ({ aTeam: 1, aWave: Math.min(1, Math.max(0, (px - 0.05) / w)) }) });
  const back = cloth.clone(); back.rotateY(Math.PI);
  b.add(back, mat(x, y + h - w * 0.4, z, 1, 1, 1, 0, ry, 0), 0xffffff, { extraFn: (px) => ({ aTeam: 1, aWave: Math.min(1, Math.max(0, (-px - 0.05) / w)) }) });
}


/** Sadeltak med ränder (tegel eller halm). Nocken löper längs x. */
function gable(b: Builder, cx: number, cy: number, cz: number, w: number, d: number, h: number, color: number, strips = 9, ry = 0) {
  const rise = (z: number) => h * (1 - Math.abs(z) / (d / 2));
  for (const sgn of [1, -1]) for (let i = 0; i < strips; i++) {
    const z0 = sgn * (d / 2) * (1 - i / strips), z1 = sgn * (d / 2) * (1 - (i + 1) / strips);
    const y0 = rise(z0), y1 = rise(z1);
    const g = new THREE.BufferGeometry();
    const v = sgn > 0 ? [-w / 2, y0, z0, w / 2, y0, z0, w / 2, y1, z1, -w / 2, y0, z0, w / 2, y1, z1, -w / 2, y1, z1]
                      : [-w / 2, y0, z0, w / 2, y1, z1, w / 2, y0, z0, -w / 2, y0, z0, -w / 2, y1, z1, w / 2, y1, z1];
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    b.add(g, mat(cx, cy, cz, 1, 1, 1, 0, ry, 0), color, { shade: 0.8 + 0.2 * ((i * 7) % 3) / 2 + (i % 2) * 0.06, grad: [0, h, 0.86, 1.12] });
  }
  for (const sx of [-1, 1]) { // gavlar
    const g = new THREE.BufferGeometry();
    const v = sx > 0 ? [w / 2, 0, -d / 2, w / 2, 0, d / 2, w / 2, h, 0] : [-w / 2, 0, d / 2, -w / 2, 0, -d / 2, -w / 2, h, 0];
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    b.add(g, mat(cx, cy, cz, 1, 1, 1, 0, ry, 0), color, { shade: 0.7 });
  }
}

export function hearth(team: 'A' | 'B') {
  const b = new Builder();
  const plaster = T.wall;
  // podium och trappor
  b.add(boxB(13, 0.7, 10), mat(0, -0.5, 0), T.stone, { grad: [-0.5, 0.2, 0.7, 1.05] });
  b.add(boxB(12, 0.4, 9), mat(0, 0.2, 0), T.stone, { grad: [0.2, 0.6, 0.85, 1.1] });
  b.add(boxB(5.2, 0.2, 1.1), mat(0, 0, 5.4), T.stone, { grad: [0, 0.2, 0.8, 1] });
  b.add(boxB(5.0, 0.2, 0.8), mat(0, 0.2, 4.95), T.stone, { grad: [0, 0.2, 0.9, 1.1] });
  // huvudhall
  b.add(boxB(8.4, 0.5, 6.2), mat(0, 0.6, -0.4), 0x8a7a64, { grad: [0.6, 1.1, 0.7, 1] });
  b.add(boxB(8, 3.0, 5.8), mat(0, 1.0, -0.4), plaster, { grad: [1.0, 4.0, 0.78, 1.12] });
  // lagfärgat band (fris)
  b.add(boxB(8.1, 0.45, 5.9), mat(0, 3.15, -0.4), 0x888888, { ...TEAM });
  beams(b, 8, 3.55, 2.55, 14, 0, 0.7);
  beams(b, 8, 3.55, -3.35, 14, 0, 0.7);
  // terrasstak med bröstvärn
  b.add(boxB(8.6, 0.25, 6.4), mat(0, 4.0, -0.4), T.timber, { grad: [4, 4.25, 0.7, 1] });
  parapet(b, 8.4, 6.2, 4.25, plaster, 0.5);
  // övre våning och kultsalen med lutande tegeltak
  b.add(boxB(4.6, 2.1, 3.8), mat(0.3, 4.25, -1.2), plaster, { grad: [4.25, 6.35, 0.8, 1.1] });
  b.add(boxB(4.7, 0.3, 3.9), mat(0.3, 6.35, -1.2, 1, 1, 1), T.timber, { grad: [6.35, 6.65, 0.7, 1] });
  // sadeltak
  const rw = 5.4, rd = 4.7, rh = 1.5, rx = 0.3, rz = -1.2, ry0 = 6.5;
  gable(b, rx, ry0, rz, rw, rd, rh, T.roofClay, 8);
  b.add(cyl(0.12, 0.12, rw + 0.8, 6), mat(rx + (rw + 0.8) / 2, ry0 + rh, rz, 1, 1, 1, 0, 0, Math.PI / 2), T.timber);
  horns(b, rx - 2.7, ry0 + rh - 0.1, rz, 1.1); horns(b, rx + 2.7, ry0 + rh - 0.1, rz, 1.1);
  // rökhål
  b.add(cyl(0.45, 0.55, 0.8, 8), mat(2.4, 4.25, 1.6), 0xa07044, { grad: [0, 0.8, 0.75, 1.1] });
  // portik med röda kolonner
  b.add(boxB(7.4, 0.2, 2.6), mat(0, 0.6, 3.25), T.stone, { grad: [0.6, 0.8, 0.9, 1.1] });
  for (const x of [-3.2, -1.1, 1.1, 3.2]) column(b, x, 0.8, 3.7, 2.35);
  b.add(boxB(7.6, 0.35, 2.4), mat(0, 4.1, 3.2), T.timber, { grad: [4.1, 4.45, 0.7, 1] });
  b.add(boxB(7.7, 0.5, 0.3), mat(0, 4.4, 4.45), 0x888888, { ...TEAM });
  b.add(boxB(7.6, 0.18, 2.5), mat(0, 4.45, 3.2), T.roofClay, { grad: [4.45, 4.65, 0.8, 1.1] });
  // dörr och fönster
  door(b, 0, 1.0, 2.5, 2.2, 2.4);
  for (const x of [-3.0, -1.7, 1.7, 3.0]) window_(b, x, 2.3, 2.52, 0.55, 0.8);
  for (const x of [-1, 0.3, 1.6]) window_(b, x, 5.0, 0.7, 0.5, 0.75);
  // vingbyggnader
  for (const sx of [-1, 1]) {
    b.add(boxB(3.2, 2.3, 4.4), mat(sx * 5.6, 0.6, -0.8), plaster, { grad: [0.6, 2.9, 0.78, 1.1] });
    b.add(boxB(3.4, 0.22, 4.6), mat(sx * 5.6, 2.9, -0.8), T.timber, { grad: [2.9, 3.12, 0.7, 1] });
    parapet(b, 3.2, 4.4, 3.12, plaster, 0.38);
    beams(b, 3.2, 2.7, 1.45, 5, 0, 0.5);
    window_(b, sx * 5.6, 1.6, 1.42, 0.5, 0.7);
  }
  // flaggstänger
  flag(b, -5.9, 0.5, 4.6, 6.2, 2.2); flag(b, 5.9, 0.5, 4.6, 6.2, 2.2);
  // eldkärl framför trappan
  for (const x of [-3.2, 3.2]) { b.add(cyl(0.22, 0.36, 0.7, 8), mat(x, 0.2, 5.9), T.bronze, { grad: [0, 0.7, 0.7, 1.2] }); b.add(ico(0.2, 0), mat(x, 1.0, 5.9), 0xff8a2a, { ...GLOW }); }
  return b.build();
}

export function house(k: number, team: 'A' | 'B') {
  const b = new Builder(); const rr = (n: number) => { const s = Math.sin(k * 91.7 + n * 17.3) * 43758.5; return s - Math.floor(s); };
  const w = 3.0 + rr(1) * 0.8, d = 2.8 + rr(2) * 0.8, h = 2.1 + rr(3) * 0.7;
  const plaster = wallVar(rr(4));
  const style = (k - 1) % 5; // 0 platt tak med överbyggnad, 1 sadeltak i tegel, 2 rund kupolhydda, 3 långhus med halmtak, 4 smalt torn med spetsigt tak
  b.add(boxB(w + 0.3, 0.55, d + 0.3), mat(0, -0.15, 0), 0x9a8a72, { grad: [-0.15, 0.4, 0.7, 1] });
  if (style === 2) {
    const r = Math.max(w, d) * 0.5 + 0.1;
    b.add(cyl(r, r + 0.08, h + 0.3, 12), mat(0, 0.3, 0), plaster, { grad: [0.3, h, 0.8, 1.1] });
    b.add(cone(r + 0.55, 2.1, 12), mat(0, 0.3 + h, 0), 0xc9a45a, { grad: [h, h + 2.2, 0.8, 1.2], jitter: 0.05 });
    b.add(cyl(0.1, 0.1, 0.5, 5), mat(0, 0.3 + h + 2.0, 0), T.timberDark);
    door(b, 0, 0.3, r + 0.02, 0.85, 1.55); window_(b, r * 0.7, 1.4, r * 0.7, 0.45, 0.5, Math.PI / 4);
  } else {
    const bw = style === 3 ? w * 1.35 : style === 4 ? w * 0.72 : w, bd = style === 3 ? d * 0.8 : style === 4 ? d * 0.8 : d, bh = style === 4 ? h + 1.5 : h;
    b.add(boxB(bw, bh, bd), mat(0, 0.3, 0), plaster, { grad: [0.3, bh, 0.8, 1.1] });
    if (style === 0) {
      b.add(boxB(bw + 0.2, 0.2, bd + 0.2), mat(0, 0.3 + bh, 0), T.timber, { grad: [0, 0.2, 0.7, 1] });
      parapet(b, bw, bd, 0.5 + bh, plaster, 0.32);
    } else {
      const roofCol = style === 1 ? 0xb8623a : style === 3 ? 0xc9a45a : 0x7a6a5a;
      b.add(boxB(bw + 0.25, 0.14, bd + 0.25), mat(0, 0.3 + bh, 0), T.timber);
      gable(b, 0, 0.35 + bh, 0, bw + 0.5, bd + 0.6, style === 4 ? 2.6 : style === 3 ? 1.5 : 1.7, roofCol, 9, style === 3 ? 0 : Math.PI / 2);
      if (style === 1) b.add(boxB(0.4, 1.2, 0.4), mat(bw * 0.28, 0.3 + bh + 0.6, -bd * 0.15), T.stone);
    }
    beams(b, bw, bh - 0.05, bd / 2, 5, 0, 0.45); beams(b, bw, bh - 0.05, -bd / 2, 5, 0, 0.45);
    door(b, -bw * 0.18, 0.3, bd / 2 + 0.02, 0.85, 1.55);
    window_(b, bw * 0.26, 1.35, bd / 2 + 0.03, 0.5, 0.55);
    if (style === 4) window_(b, 0, 0.3 + bh - 0.9, bd / 2 + 0.03, 0.4, 0.6);
    if (rr(5) > 0.4) window_(b, bw / 2 + 0.03, 1.4, 0.2, 0.5, 0.55, Math.PI / 2);
    b.add(boxB(0.5, 0.2, 0.5), mat(-bw * 0.18, 0.3, bd / 2 + 0.55), T.stone);
    if (style === 0) {
      if (rr(6) > 0.5) {
        b.add(boxB(bw * 0.55, 1.4, bd * 0.6), mat(-bw * 0.12, 0.7 + bh, -bd * 0.1), plaster, { grad: [0.7 + bh, 2.1 + bh, 0.82, 1.1] });
        b.add(boxB(bw * 0.62, 0.18, bd * 0.68), mat(-bw * 0.12, 2.1 + bh, -bd * 0.1), T.timber);
        window_(b, -bw * 0.12, 1.1 + bh, bd * 0.2 + 0.02, 0.4, 0.5);
      } else {
        b.add(cyl(0.3, 0.38, 0.6, 8), mat(bw * 0.25, 0.7 + bh, -bd * 0.15), 0xa06238, { grad: [0, 0.6, 0.75, 1.15] });
        b.add(cyl(0.12, 0.3, 0.2, 8), mat(bw * 0.25, 1.3 + bh, -bd * 0.15), 0x8a4f2e);
      }
    }
  }
  // utvändig trappa längs sidan
  for (let i = 0; i < 5; i++) b.add(boxB(0.6, 0.38 * (i + 1), 0.5), mat(w / 2 + 0.35, 0.3, -d * 0.35 + i * 0.5), T.stone, { grad: [0, 2, 0.8, 1.1] });
  // torkställ med lagfärgat tyg
  if (rr(7) > 0.35) {
    b.add(cyl(0.05, 0.06, 1.7, 5), mat(-w / 2 - 0.9, 0.2, d * 0.35), T.timberDark); b.add(cyl(0.05, 0.06, 1.7, 5), mat(-w / 2 - 0.9, 0.2, -d * 0.1), T.timberDark);
    b.add(cyl(0.04, 0.04, d * 0.5, 5), mat(-w / 2 - 0.9, 1.85, -d * 0.13, 1, 1, 1, Math.PI / 2, 0, 0), T.timber);
    const cl = new THREE.PlaneGeometry(0.9, 0.9, 4, 3); cl.translate(0, -0.45, 0);
    b.add(cl, mat(-w / 2 - 0.9, 1.85, d * 0.2, 1, 1, 1, 0, Math.PI / 2, 0), 0xffffff, { extraFn: (_x, y) => ({ aTeam: 1, aWave: Math.min(1, Math.max(0, -y / 0.9)) * 0.5 }) });
    const cl2 = new THREE.PlaneGeometry(0.8, 0.8, 4, 3); cl2.translate(0, -0.4, 0);
    b.add(cl2, mat(-w / 2 - 0.9, 1.85, d * 0.02, 1, 1, 1, 0, Math.PI / 2, 0), T.cloth, { extraFn: (_x, y) => ({ aWave: Math.min(1, Math.max(0, -y / 0.8)) * 0.5 }) });
  }
  // krukor vid dörren
  b.add(cyl(0.2, 0.3, 0.55, 8), mat(w * 0.42, 0.3, d / 2 + 0.3), 0xa5532f, { grad: [0, 0.55, 0.7, 1.2] });
  b.add(cyl(0.16, 0.22, 0.4, 8), mat(w * 0.42 + 0.45, 0.3, d / 2 + 0.2), 0x93482a, { grad: [0, 0.4, 0.7, 1.2] });
  return b.build();
}

export function store() {
  const b = new Builder();
  b.add(boxB(8.6, 0.3, 6.4), mat(0, -0.1, 0), 0xa38b66, { grad: [-0.1, 0.2, 0.8, 1] });
  for (const [x, z] of [[-3.8, 2.8], [3.8, 2.8], [-3.8, -2.8], [3.8, -2.8], [0, 2.8], [0, -2.8]]) b.add(cyl(0.2, 0.24, 3.0, 7), mat(x, 0.2, z), T.timber, { grad: [0.2, 3.2, 0.65, 1.05] });
  b.add(boxB(8.8, 0.22, 0.4), mat(0, 3.15, 2.8), T.timberDark); b.add(boxB(8.8, 0.22, 0.4), mat(0, 3.15, -2.8), T.timberDark);
  // sadeltak av halm
  const rw = 9.6, rd = 7.0, rh = 2.3;
  gable(b, 0, 3.2, 0, rw, rd, rh, 0xc9a45a, 12);
  b.add(boxB(9.8, 0.2, 0.5), mat(0, 3.2 + rh - 0.05, 0), 0x6a4a2a);
  b.add(boxB(9.7, 0.4, 0.2), mat(0, 2.7, 3.2), 0x888888, { ...TEAM });
  // amforor, säckar, lådor
  const amph = (x: number, z: number, s: number, c: number) => {
    b.add(cyl(0.2 * s, 0.35 * s, 0.45 * s, 8), mat(x, 0.2, z), c, { grad: [0, 0.45 * s, 0.7, 1.2] });
    b.add(ico(1, 1), mat(x, 0.2 + 0.55 * s, z, 0.46 * s, 0.5 * s, 0.46 * s), c, { grad: [0.2, 1.2, 0.7, 1.25], jitter: 0.04 });
    b.add(cyl(0.12 * s, 0.17 * s, 0.35 * s, 8), mat(x, 0.2 + 1.0 * s, z), c, { grad: [0, 0.35, 0.85, 1.15] });
  };
  for (let i = 0; i < 6; i++) amph(-3.4 + i * 0.62, -2.2, 1.0 + (i % 2) * 0.12, i % 2 ? 0xb0592f : 0x9c4e2a);
  for (let i = 0; i < 4; i++) amph(-3.3 + i * 0.7, -1.3, 0.9, 0xa85a30);
  for (let i = 0; i < 5; i++) b.add(ico(1, 1), mat(2.2 + (i % 3) * 0.7, 0.45 + (i > 2 ? 0.45 : 0), -2.2 + (i > 2 ? 0.1 : 0) + (i % 2) * 0.1, 0.45, 0.35, 0.35), 0xd8c79a, { grad: [0, 0.8, 0.7, 1.15], jitter: 0.05 });
  for (let i = 0; i < 3; i++) b.add(boxB(0.9, 0.7, 0.9), mat(1.6 + i * 1.0, 0.2, 1.4), T.timber, { grad: [0.2, 0.9, 0.7, 1.05] });
  b.add(boxB(1.1, 0.7, 1.1), mat(2.0, 0.9, 1.45, 1, 1, 1, 0, 0.4, 0), 0x7d5530);
  // kärra
  b.add(boxB(1.8, 0.2, 1.1), mat(-1.2, 0.55, 1.4), T.timber); b.add(cyl(0.45, 0.45, 0.12, 12), mat(-1.9, 0.5, 1.95, 1, 1, 1, Math.PI / 2, 0, 0), T.timberDark); b.add(cyl(0.45, 0.45, 0.12, 12), mat(-1.9, 0.5, 0.75, 1, 1, 1, Math.PI / 2, 0, 0), T.timberDark);
  return b.build();
}

export function field(seed: number) {
  const b = new Builder(); const W = 9, D = 7;
  b.add(boxB(W + 0.8, 0.14, D + 0.8), mat(0, -0.04, 0), 0x6a4c2c, { grad: [-0.04, 0.1, 0.8, 1] });
  const rows = 12;
  for (let r = 0; r < rows; r++) {
    const z = -D / 2 + (r + 0.5) * (D / rows);
    b.add(boxB(W, 0.22, D / rows * 0.55), mat(0, 0.0, z), 0x7a5632, { grad: [0, 0.22, 0.8, 1.1] });
    for (let i = 0; i < 26; i++) {
      const x = -W / 2 + 0.2 + i * ((W - 0.4) / 25) + Math.sin((i + seed) * 12.9 + r * 4.1) * 0.06;
      const hh = 0.55 + 0.25 * Math.sin(i * 1.7 + r * 2.3 + seed);
      b.add(cone(0.1, hh, 4), mat(x, 0.1, z, 1, 1, 1, 0, 0, 0), r % 2 ? 0xd9bc58 : 0xc8ad4c, { grad: [0, hh, 0.7, 1.3] });
    }
  }
  // stolpar och fågelskrämma
  for (const [x, z] of [[-W / 2 - 0.2, -D / 2 - 0.2], [W / 2 + 0.2, -D / 2 - 0.2], [-W / 2 - 0.2, D / 2 + 0.2], [W / 2 + 0.2, D / 2 + 0.2]]) b.add(cyl(0.07, 0.09, 0.8, 5), mat(x, 0, z), T.timber);
  b.add(cyl(0.05, 0.07, 1.9, 5), mat(W / 2 - 1.3, 0, 0.5), T.timber);
  b.add(cyl(0.04, 0.04, 1.2, 5), mat(W / 2 - 0.7, 1.45, 0.5, 1, 1, 1, 0, 0, Math.PI / 2), T.timber);
  b.add(ico(0.22, 1), mat(W / 2 - 1.3, 2.0, 0.5), 0xd9c9a0);
  b.add(cone(0.34, 0.3, 6), mat(W / 2 - 1.3, 2.15, 0.5), 0x6a4a2a);
  const cl = new THREE.PlaneGeometry(0.9, 0.7, 4, 3); cl.translate(0, -0.35, 0);
  b.add(cl, mat(W / 2 - 1.3, 1.45, 0.5), T.cloth, { extraFn: (_x, y) => ({ aWave: Math.min(1, Math.max(0, -y / 0.7)) * 0.7 }) });
  return b.build();
}

export function barracks(team: 'A' | 'B') {
  const b = new Builder();
  b.add(boxB(12.4, 0.5, 6.6), mat(0, -0.2, 0), T.stone, { grad: [-0.2, 0.3, 0.7, 1.05] });
  b.add(boxB(11.4, 2.5, 4.4), mat(0, 0.3, -0.8), 0xc9a66d, { grad: [0.3, 2.8, 0.78, 1.1] });
  b.add(boxB(11.5, 0.4, 4.5), mat(0, 2.2, -0.8), 0x888888, { ...TEAM });
  beams(b, 11.4, 2.7, 1.43, 16, 0, 0.6); beams(b, 11.4, 2.7, -3.03, 16, 0, 0.6);
  const rw = 12.6, rd = 5.6, rh = 1.9;
  gable(b, 0, 2.8, -0.8, rw, rd, rh, T.roofClay, 8);
  b.add(cyl(0.1, 0.1, rw + 0.6, 6), mat((rw + 0.6) / 2, 2.8 + rh, -0.8, 1, 1, 1, 0, 0, Math.PI / 2), T.timber);
  door(b, 0, 0.3, 1.43, 1.9, 2.0); door(b, -4, 0.3, 1.43, 1.4, 1.8); door(b, 4, 0.3, 1.43, 1.4, 1.8);
  window_(b, -2, 1.5, 1.45, 0.45, 0.6); window_(b, 2, 1.5, 1.45, 0.45, 0.6);
  // spjutställ och skölddekor framför
  for (let i = 0; i < 5; i++) {
    const x = -4.6 + i * 1.2;
    b.add(boxB(0.12, 1.1, 0.12), mat(x, 0.2, 2.5), T.timberDark); b.add(boxB(1.0, 0.1, 0.1), mat(x + 0.5, 0.9, 2.5), T.timberDark);
    b.add(cyl(0.025, 0.025, 2.4, 4), mat(x + 0.2, 0.25, 2.5, 1, 1, 1, 0.1, 0, 0.08), 0x8a6a3a); b.add(cone(0.06, 0.22, 4), mat(x + 0.37, 2.6, 2.5, 1, 1, 1, 0.1, 0, 0.08), 0xc9c1ae);
  }
  for (let i = 0; i < 4; i++) { b.add(cyl(0.5, 0.5, 0.1, 14), mat(-3.6 + i * 2.4, 1.3, 1.5, 1, 1, 1, Math.PI / 2, 0, 0), 0xffffff, { ...TEAM }); b.add(ico(0.14, 0), mat(-3.6 + i * 2.4, 1.3, 1.62), T.bronze); }
  // träningsgård med kämpapålar
  b.add(cyl(3.2, 3.2, 0.1, 24), mat(0, -0.08, 6.8), 0xb59468, { grad: [0, 0.1, 0.85, 1] });
  for (const x of [-1.6, 0, 1.6]) { b.add(cyl(0.12, 0.14, 1.9, 6), mat(x, 0, 6.4), T.timber); b.add(boxB(0.9, 0.12, 0.12), mat(x, 1.3, 6.4), T.timber); b.add(ico(0.2, 0), mat(x, 1.85, 6.4), 0xc7b284); }
  flag(b, 5.6, 0, 3.1, 5.2, 1.8);
  return b.build();
}

export function tower(team: 'A' | 'B') {
  const b = new Builder();
  b.add(cyl(2.6, 2.9, 0.6, 10), mat(0, -0.3, 0), T.stone, { grad: [0, 0.6, 0.7, 1.1] });
  b.add(cyl(1.7, 2.2, 6.4, 10), mat(0, 0.3, 0), 0xd6c8a8, { grad: [0.3, 6.7, 0.72, 1.12] });
  b.add(cyl(1.75, 1.75, 0.5, 10), mat(0, 3.7, 0), 0x888888, { ...TEAM });
  b.add(cyl(2.35, 1.75, 0.6, 10), mat(0, 6.5, 0), T.timber, { grad: [6.5, 7.1, 0.7, 1] });
  b.add(cyl(2.4, 2.4, 0.22, 10), mat(0, 7.0, 0), 0x6a4a2a);
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; b.add(boxB(0.7, 0.8, 0.5), mat(Math.cos(a) * 2.3, 7.2, Math.sin(a) * 2.3, 1, 1, 1, 0, -a + Math.PI / 2, 0), 0xd6c8a8, { grad: [7.2, 8, 0.8, 1.15] }); }
  door(b, 0, 0.3, 2.2, 1.0, 1.7);
  for (const [y, a] of [[2.5, 0.5], [4.6, 2.2], [3.2, 4.1]] as [number, number][]) b.add(boxB(0.2, 0.7, 0.35), mat(Math.cos(a) * 1.98, y, Math.sin(a) * 1.98, 1, 1, 1, 0, -a + Math.PI / 2, 0), 0xd9a64a, { ...GLOW });
  b.add(cyl(0.07, 0.09, 4, 6), mat(0, 7.0, 0), T.timberDark);
  flag(b, 0, 7.0, 0, 4.2, 2.0);
  return b.build();
}

export function pier() {
  const b = new Builder();
  const L = 15;
  b.add(boxB(L, 0.22, 1.9), mat(-L / 2 + 1, 0.55, 0), T.timber, { grad: [0.55, 0.77, 0.8, 1] });
  for (let i = 0; i < 28; i++) b.add(boxB(0.02, 0.01, 1.92), mat(-L + 1 + i * (L / 28), 0.77, 0), T.timberDark);
  for (let i = 0; i < 7; i++) for (const z of [-0.85, 0.85]) b.add(cyl(0.13, 0.15, 2.6, 6), mat(-L + 1.3 + i * 2.2, -1.6, z), T.timberDark, { grad: [-1.6, 1, 0.7, 1] });
  for (let i = 0; i < 3; i++) b.add(cyl(0.2, 0.2, 0.5, 8), mat(-L + 3 + i * 4, 0.77, 1.2), 0x6a4a2a);
  // nät och kor
  b.add(boxB(1.0, 0.6, 0.8), mat(-3.8, 0.77, -0.6), T.timber); b.add(boxB(0.9, 0.5, 0.7), mat(-4.2, 0.77, 0.5, 1, 1, 1, 0, 0.3, 0), 0x7d5530);
  b.add(cyl(0.18, 0.28, 0.55, 8), mat(-6.1, 0.77, -0.5), 0xa5532f); b.add(cyl(0.18, 0.28, 0.55, 8), mat(-6.5, 0.77, 0.3), 0x93482a);
  return b.build();
}

/** Skepp: loftad skrovform med uppsvängd för och akter, mast och segel i lagfärg. */
export function ship(team: 'A' | 'B') {
  const b = new Builder(); const L = 9, N = 14;
  const hull = new THREE.BufferGeometry(); const P: number[] = []; const C: number[] = []; const Tm: number[] = [];
  const sec = (i: number) => { const t = i / N, x = (t - 0.5) * L; const beam = 1.35 * Math.pow(Math.sin(Math.PI * (0.06 + t * 0.88)), 0.6); const sheer = 0.9 + 1.6 * Math.pow(Math.abs(t - 0.5) * 2, 3.2) * (t < 0.5 ? 0.8 : 1.15); const keel = -0.5 + 0.35 * Math.pow(Math.abs(t - 0.5) * 2, 2.2); return { x, beam, sheer, keel }; };
  const pt = (x: number, y: number, z: number) => [x, y, z];
  const tri = (a: number[], bb: number[], c: number[], col: THREE.Color, team: number) => { P.push(...a, ...bb, ...c); for (let k = 0; k < 3; k++) { C.push(col.r, col.g, col.b); Tm.push(team); } };
  const wood = new THREE.Color(0x8a5a32), dark = new THREE.Color(0x5a3a22), band = new THREE.Color(0x888888);
  for (let i = 0; i < N; i++) {
    const a = sec(i), c = sec(i + 1);
    for (const s of [-1, 1]) {
      const a0 = pt(a.x, a.keel, 0), c0 = pt(c.x, c.keel, 0);
      const am = pt(a.x, (a.keel + a.sheer) * 0.4, s * a.beam), cm = pt(c.x, (c.keel + c.sheer) * 0.4, s * c.beam);
      const at = pt(a.x, a.sheer, s * a.beam * 0.92), ct = pt(c.x, c.sheer, s * c.beam * 0.92);
      const ab = pt(a.x, a.sheer - 0.34, s * a.beam * 0.97), cb = pt(c.x, c.sheer - 0.34, s * c.beam * 0.97);
      if (s > 0) { tri(a0, c0, cm, dark, 0); tri(a0, cm, am, dark, 0); tri(am, cm, cb, wood, 0); tri(am, cb, ab, wood, 0); tri(ab, cb, ct, band, 1); tri(ab, ct, at, band, 1); }
      else { tri(a0, cm, c0, dark, 0); tri(a0, am, cm, dark, 0); tri(am, cb, cm, wood, 0); tri(am, ab, cb, wood, 0); tri(ab, ct, cb, band, 1); tri(ab, at, ct, band, 1); }
    }
  }
  hull.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); hull.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); hull.setAttribute('aTeam', new THREE.Float32BufferAttribute(Tm, 1));
  const pos = hull.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i += 3) { /* färg ljusare uppåt sker via normaler */ }
  hull.computeVertexNormals();
  // däck
  b.add(boxB(L * 0.78, 0.12, 1.9), mat(0, 0.58, 0), 0xb08a58, { grad: [0.58, 0.7, 0.85, 1.05] });
  for (let i = 0; i < 5; i++) b.add(boxB(0.12, 0.2, 2.5), mat(-3 + i * 1.5, 0.82, 0), T.timber);
  // för och akter: svängda stävar
  const stem = (sx: number) => { b.add(cyl(0.11, 0.17, 2.2, 6), mat(sx * (L / 2 - 0.1), 0.7, 0, 1, 1, 1, 0, 0, -sx * 0.45), T.timber); b.add(ico(0.3, 0), mat(sx * (L / 2 + 0.7), 3.0, 0), T.bronze); };
  stem(1); stem(-1);
  // mast, rå och segel
  b.add(cyl(0.12, 0.17, 6.6, 7), mat(0.4, 0.6, 0), T.timberDark, { grad: [0.6, 7.2, 0.7, 1] });
  b.add(cyl(0.07, 0.07, 4.6, 6), mat(2.7, 6.0, 0, 1, 1, 1, 0, 0, Math.PI / 2), T.timber);
  b.add(cyl(0.07, 0.07, 4.6, 6), mat(2.7, 2.8, 0, 1, 1, 1, 0, 0, Math.PI / 2), T.timber);
  const sail = new THREE.PlaneGeometry(4.3, 3.1, 10, 6); sail.translate(0, 1.55, 0);
  b.add(sail, mat(0.4, 2.85, 0.05, 1, 1, 1, 0, 0, 0), 0xffffff, { extraFn: (x, y) => { const stripe = Math.floor((x + 2.15) / 0.86) % 2; return { aTeam: stripe, aWave: 1.6 * Math.sin((y / 3.1) * Math.PI) * 0.8 + 0.1 }; } });
  // åror
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) b.add(cyl(0.035, 0.035, 2.3, 4), mat(-2.2 + i * 1.4, 0.8, s * 1.1, 1, 1, 1, s * 0.9, 0, 0.1), 0xc8a56a);
  // laster
  for (let i = 0; i < 3; i++) b.add(cyl(0.2, 0.3, 0.55, 8), mat(-1.8 + i * 0.5, 0.64, 0.4), 0xa5532f);
  const g = b.build();
  // slå ihop skrov och övrigt
  const merged = mergeGeos([hull, g]);
  return merged;
}
function mergeGeos(gs: THREE.BufferGeometry[]) {
  const attrs = ['position', 'color', 'normal', 'aTeam', 'aGlow', 'aWave'];
  const out = new THREE.BufferGeometry(); let total = 0; for (const g of gs) total += g.attributes.position.count;
  for (const a of attrs) {
    const size = a === 'position' || a === 'color' || a === 'normal' ? 3 : 1;
    const arr = new Float32Array(total * size); let off = 0;
    for (const g of gs) { const at = g.attributes[a] as THREE.BufferAttribute | undefined; if (at) arr.set(at.array as Float32Array, off * size); off += g.attributes.position.count; }
    out.setAttribute(a, new THREE.BufferAttribute(arr, size));
  }
  return out;
}

export interface Built { mesh: THREE.Mesh; id: string }
export function buildAll(scene: THREE.Scene) {
  const matA = buildingMaterial('A'), matB = buildingMaterial('B');
  const out: Record<string, THREE.Object3D> = {};
  const add = (id: string, geo: THREE.BufferGeometry, material: THREE.Material, x: number, z: number, rot: number, y?: number) => {
    const m = new THREE.Mesh(geo, material); m.castShadow = true; m.receiveShadow = true;
    m.position.set(x, y ?? heightAt(x, z), z); m.rotation.y = rot; scene.add(m); out[id] = m; return m;
  };
  const P = (id: string) => place(id);
  add('hearth', hearth('A'), matA, P('hearth').x, P('hearth').z, P('hearth').rot, 2.45);
  ['house1', 'house2', 'house3', 'house4', 'house5'].forEach((id, i) => { const p = P(id); add(id, house(i + 1, 'A'), matA, p.x, p.z, p.rot, 2.45); });
  add('store', store(), matA, P('store').x, P('store').z, P('store').rot, 2.45);
  add('field1', field(1), (() => { const m = buildingMaterial('A'); windify(m, 0.8, 0.22, false); return m; })(), P('field1').x, P('field1').z, P('field1').rot, 2.45);
  add('field2', field(2), (() => { const m = buildingMaterial('A'); windify(m, 0.8, 0.22, false); return m; })(), P('field2').x, P('field2').z, P('field2').rot, 2.45);
  add('barracks', barracks('A'), matA, P('barracks').x, P('barracks').z, P('barracks').rot, 2.45);
  add('tower', tower('A'), matA, P('tower').x, P('tower').z, P('tower').rot);
  add('pier', pier(), matA, P('pier').x, P('pier').z, 0, 0.0);
  void matB; void PLACES; void cone; void ico;
  return { objects: out, matA, matB };
}

/** Läger (Stäppvandrarna): rund tältkåta av filt med lagfärgad rand och packade lådor. */
export function camp() {
  const b = new Builder();
  b.add(cyl(3.0, 3.1, 0.2, 14), mat(0, -0.1, 0), 0xa38b66, { grad: [-0.1, 0.1, 0.8, 1] });
  b.add(cyl(2.6, 2.7, 1.5, 14), mat(0, 0.1, 0), 0xe0d2a8, { grad: [0.1, 1.6, 0.75, 1.1] });
  b.add(cone(2.9, 2.2, 14), mat(0, 1.6, 0), 0xd2bf90, { grad: [1.6, 3.8, 0.7, 1.15] });
  b.add(cyl(2.72, 2.72, 0.3, 14), mat(0, 1.0, 0), 0x888888, { ...TEAM });
  b.add(cyl(0.05, 0.07, 1.6, 5), mat(0, 3.7, 0), T.timberDark); flag(b, 0, 3.8, 0, 1.4, 1.2);
  door(b, 0, 0.1, 2.62, 1.1, 1.2);
  for (let i = 0; i < 3; i++) b.add(boxB(0.7, 0.5, 0.6), mat(2.2 + i * 0.1, 0.1 + i * 0.45, -1.8, 1, 1, 1, 0, 0.3 * i, 0), T.timber);
  for (let i = 0; i < 6; i++) { const a = i * 1.05; b.add(cyl(0.05, 0.05, 1.2, 4), mat(Math.cos(a) * 3.3, 0.0, Math.sin(a) * 3.3, 1, 1, 1, 0, 0, 0), T.timberDark); }
  return b.build();
}
/** Marknad (Hamnstäderna): bås med randig markis, amforor, vågar och tygbalar. */
export function market() {
  const b = new Builder();
  b.add(boxB(7.4, 0.3, 6.2), mat(0, -0.1, 0), 0xa38b66, { grad: [-0.1, 0.2, 0.8, 1] });
  for (const [x, z] of [[-3.2, 2.5], [3.2, 2.5], [-3.2, -2.5], [3.2, -2.5]]) b.add(cyl(0.16, 0.2, 3.2, 6), mat(x, 0.2, z), T.timber, { grad: [0.2, 3.4, 0.65, 1.05] });
  for (let i = 0; i < 8; i++) b.add(boxB(0.92, 0.1, 6.4), mat(-3.2 + i * 0.92, 3.3 + (i % 2) * 0.02, 0, 1, 1, 1, 0, 0, i % 2 ? 0.0 : 0.0), i % 2 ? 0xe8dcc0 : 0x7a3a9a, { grad: [3.3, 3.45, 0.9, 1.1] });
  b.add(boxB(7.5, 0.4, 0.2), mat(0, 3.0, 3.1), 0x888888, { ...TEAM });
  b.add(boxB(5.6, 0.9, 1.0), mat(0, 0.2, -1.9), T.timber, { grad: [0.2, 1.1, 0.7, 1.05] });
  for (let i = 0; i < 5; i++) { b.add(cyl(0.2, 0.34, 0.45, 8), mat(-2.4 + i * 1.1, 1.1, -1.9), i % 2 ? 0xb0592f : 0x9c4e2a, { grad: [1.1, 1.55, 0.7, 1.2] }); }
  b.add(cyl(0.04, 0.04, 1.5, 4), mat(2.4, 0.2, 1.3), T.timberDark); b.add(boxB(1.2, 0.05, 0.05), mat(2.4, 1.7, 1.3), T.bronze); b.add(cyl(0.25, 0.25, 0.04, 10), mat(1.85, 1.35, 1.3), T.bronze); b.add(cyl(0.25, 0.25, 0.04, 10), mat(2.95, 1.35, 1.3), T.bronze);
  for (let i = 0; i < 3; i++) b.add(cyl(0.3, 0.3, 1.0, 8), mat(-2.8 + i * 0.7, 0.2, 1.5, 1, 1, 1, Math.PI / 2, 0.2 * i, 0), [0x6a4a8a, 0xd9a64a, 0x4a8a7a][i], { grad: [0.2, 1.2, 0.8, 1.15] });
  return b.build();
}

/** Fyr (Havsvandrarna): smal stentorn med lagfärgad eldskål, syns långt. */
export function beacon() {
  const b = new Builder();
  b.add(cyl(1.3, 1.5, 0.5, 8), mat(0, -0.1, 0), 0x8f8a80, { grad: [-0.1, 0.4, 0.8, 1] });
  b.add(cyl(0.7, 1.0, 4.2, 8), mat(0, 0.4, 0), 0xe0dccb, { grad: [0.4, 4.6, 0.7, 1.1] });
  for (const y of [1.4, 2.6]) b.add(cyl(0.74, 0.74, 0.3, 8), mat(0, y, 0), 0x3a6a82, { grad: [y, y + 0.3, 0.9, 1] });
  b.add(cyl(1.0, 0.8, 0.3, 8), mat(0, 4.6, 0), 0x6a5a48);
  b.add(cyl(0.9, 0.5, 0.5, 8), mat(0, 4.9, 0), 0x888888, { ...TEAM });
  b.add(ico(0.55, 1), mat(0, 5.5, 0), 0xffb040, { ...GLOW });
  return b.build();
}
