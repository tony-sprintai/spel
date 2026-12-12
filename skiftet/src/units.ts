import * as THREE from 'three';
import { Builder, mat, cyl, cone, ico, boxB } from './geom';
import { shared } from './terrain';
import { theme } from './theme';
import { heightAt } from './world';

export type UnitType = 'worker' | 'holder' | 'slinger' | 'runner' | 'chief' | 'breaker' | 'rider' | 'hireling' | 'stormer' | 'guard' | 'archer' | 'bodyguard' | 'wavebreaker';
export const UNIT_TYPES: UnitType[] = ['worker', 'holder', 'slinger', 'runner', 'chief', 'breaker', 'rider', 'hireling', 'stormer', 'guard', 'archer', 'bodyguard', 'wavebreaker'];
const T = theme;

const SKIN = [0xd9a47a, 0xc98f63, 0xb97d54, 0xe0b48c];
const GLSL_ANIM = /* glsl */`
attribute float aPart; attribute float aTeam; attribute vec4 aAnim; attribute vec3 aTeamCol;
uniform float uTime;
vec3 rotX(vec3 p, vec3 pv, float a){ float c=cos(a), s=sin(a); vec3 d=p-pv; return pv + vec3(d.x, d.y*c - d.z*s, d.y*s + d.z*c); }
// aAnim: x fasoffset, y tillstånd (0 stilla, 1 gå, 2 arbeta, 3 slåss), z hastighet, w slump
void unitAnim(inout vec3 p, inout vec3 n){
  float st = aAnim.y; float t = uTime*aAnim.z*(st==1.0?5.2:1.0) + aAnim.x;
  float sw = sin(t);
  float legA = 0.0, armLA = 0.0, armRA = 0.0, bob = 0.0, lean = 0.0, lunge = 0.0;
  if (st == 1.0) { legA = sw*0.75; armLA = -sw*0.65; armRA = sw*0.35; bob = abs(sw)*0.05; lean = 0.08; }
  else if (st == 2.0) { float w = uTime*5.4 + aAnim.x; armRA = -1.0 - sin(w)*0.95; armLA = -0.5 + sin(w)*0.2; lean = 0.18 + max(0.0, sin(w))*0.12; bob = abs(sin(w))*0.015; }
  else if (st == 3.0) { float w = uTime*(2.4+aAnim.w*0.9) + aAnim.x; float k = max(0.0, sin(w)); armRA = -1.3 - k*1.6; armLA = -0.9; lunge = k*0.2; lean = 0.15 + k*0.2; legA = (sin(w*2.0)*0.25); bob = k*0.02; }
  else { bob = sin(uTime*1.6 + aAnim.x)*0.008; armLA = sin(uTime*1.3 + aAnim.x)*0.04; armRA = -armLA; }
  float part = aPart;
  vec3 hip = vec3(0.0, 0.62, 0.0);
  if (part > 0.5 && part < 1.5) { p = rotX(p, vec3(0.11, 0.62, 0.0), legA); n = rotX(n, vec3(0.0), legA); }
  else if (part > 1.5 && part < 2.5) { p = rotX(p, vec3(-0.11, 0.62, 0.0), -legA); n = rotX(n, vec3(0.0), -legA); }
  else if (part > 2.5 && part < 3.5) { p = rotX(p, vec3(0.3, 1.08, 0.0), armLA); n = rotX(n, vec3(0.0), armLA); }
  else if (part > 3.5 && part < 4.5) { p = rotX(p, vec3(-0.3, 1.08, 0.0), armRA); n = rotX(n, vec3(0.0), armRA); }
  // kroppen lutar framåt kring höften
  p = rotX(p, hip, lean); n = rotX(n, vec3(0.0), lean);
  p.y += bob; p.z += lunge;
}
`;

export function applyUnitShader(m: THREE.Material, withNormal: boolean, withTeam: boolean) {
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = shared.time;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${GLSL_ANIM}\nvarying float vTeam; varying vec3 vTC;`);
    if (withNormal) sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n{ vec3 pp = position; unitAnim(pp, objectNormal); }`);
    sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n{ vec3 nn = vec3(0.0,1.0,0.0); unitAnim(transformed, nn); vTeam = aTeam; vTC = aTeamCol; }`);
    if (withTeam) {
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTeam; varying vec3 vTC;')
        .replace('#include <color_fragment>', `#include <color_fragment>\n diffuseColor.rgb = mix(diffuseColor.rgb, vTC*(0.4+0.8*vColor.r), vTeam);`);
    }
  };
  m.customProgramCacheKey = () => 'unit' + withNormal + withTeam;
}

function head(b: Builder, y: number, skin: number, r = 0.16, z = 0.0) {
  b.add(ico(r, 1), mat(0, y, z, 1, 1.08, 1), skin, { jitter: 0.015, grad: [y - r, y + r, 0.85, 1.1] });
  b.add(ico(0.035, 0), mat(0, y - 0.01, z + r * 0.95), 0x3a2418); // näsa (liten skuggfläck)
}
function legs(b: Builder, color: number, greave = 0, sandal = true, rLeg = 0.075) {
  for (const [s, part] of [[1, 1], [-1, 2]] as [number, number][]) {
    b.add(cyl(rLeg * 0.8, rLeg, 0.6, 6), mat(s * 0.11, 0.04, 0), color, { grad: [0, 0.6, 0.85, 1.05], extra: { aPart: part } });
    if (greave) b.add(cyl(rLeg * 0.95, rLeg * 1.15, 0.3, 6), mat(s * 0.11, 0.04, 0.005), greave, { grad: [0, 0.3, 0.85, 1.25], extra: { aPart: part } });
    if (sandal) b.add(boxB(0.12, 0.06, 0.24), mat(s * 0.11, 0.0, 0.05), 0x4a3320, { extra: { aPart: part } });
  }
}
function arms(b: Builder, color: number, sleeve = 0xe8dcc0) {
  for (const [s, part] of [[1, 3], [-1, 4]] as [number, number][]) {
    b.add(cyl(0.045, 0.06, 0.5, 6), mat(s * 0.3, 0.6, 0), color, { grad: [0.6, 1.1, 0.85, 1.05], extra: { aPart: part } });
    b.add(ico(0.06, 0), mat(s * 0.3, 0.6, 0.0), color, { extra: { aPart: part } });
    b.add(cyl(0.065, 0.075, 0.2, 6), mat(s * 0.3, 0.9, 0), sleeve, { grad: [0.9, 1.1, 0.85, 1.1], extra: { aPart: part } });
  }
}
const TEAMV = { aTeam: 1 };

function torso(b: Builder, tunic: number, w = 0.3, top = 1.12, kilt = 0.0, belt = 0x4a3320) {
  b.add(cyl(w * 0.85, w * 0.7, top - 0.62, 8), mat(0, 0.62, 0, 1, 1, 0.7), tunic, { grad: [0.62, top, 0.8, 1.12] });
  b.add(cyl(w * 0.74, w * 0.74, 0.07, 8), mat(0, 0.78, 0, 1, 1, 0.7), belt);
  if (kilt) b.add(cyl(w * 0.72, w * 1.05, kilt, 9), mat(0, 0.62 - kilt + 0.1, 0, 1, 1, 0.8), tunic, { grad: [0.62 - kilt, 0.7, 0.8, 1.05] });
}

function workerGeo() {
  const b = new Builder(); const skin = 0xc98f63;
  legs(b, 0xcaa77a, 0, true); torso(b, 0xe3d3a8, 0.28, 1.1, 0.22); arms(b, skin, 0xd5c291);
  head(b, 1.27, skin);
  // halmhatt
  b.add(cyl(0.3, 0.3, 0.025, 12), mat(0, 1.4, 0), 0xe0c36a); b.add(cone(0.16, 0.14, 8), mat(0, 1.4, 0), 0xd0b055);
  // säck på ryggen med lagfärgat band
  b.add(ico(0.2, 1), mat(0, 0.98, -0.22, 1, 1.15, 0.75), 0xb9a07a, { grad: [0.75, 1.2, 0.8, 1.1], jitter: 0.03 });
  b.add(boxB(0.5, 0.06, 0.34), mat(0, 1.05, -0.12), 0x888888, { extra: TEAMV });
  // hacka i höger hand
  b.add(cyl(0.02, 0.025, 0.95, 5), mat(-0.3, 0.12, 0.1, 1, 1, 1, 0.1, 0, 0), 0x8a6a3a, { extra: { aPart: 4 } });
  b.add(boxB(0.3, 0.06, 0.1), mat(-0.3, 1.0, 0.14, 1, 1, 1, 0.1, 0, 0), 0x9aa0a4, { extra: { aPart: 4 } });
  return b.build();
}
function holderGeo() {
  const b = new Builder(); const skin = 0xb97d54;
  legs(b, 0xbf9a6a, T.bronze, true, 0.085);
  torso(b, 0xe9ddc3, 0.34, 1.14, 0.2);
  b.add(boxB(0.66, 0.1, 0.38), mat(0, 0.62, 0), 0x888888, { extra: TEAMV, grad: [0.62, 0.72, 1, 1] });
  // bronsharnesk
  b.add(cyl(0.3, 0.26, 0.38, 8), mat(0, 0.78, 0, 1, 1, 0.72), T.bronze, { grad: [0.78, 1.16, 0.75, 1.3] });
  arms(b, skin, 0xe9ddc3);
  head(b, 1.3, skin, 0.15);
  // hjälm med lagfärgad kam
  b.add(ico(0.2, 1), mat(0, 1.34, 0, 1, 0.85, 1), T.bronze, { grad: [1.2, 1.5, 0.75, 1.35], jitter: 0.01 });
  b.add(boxB(0.05, 0.2, 0.42), mat(0, 1.5, -0.02), 0x888888, { extra: TEAMV });
  b.add(boxB(0.05, 0.16, 0.12), mat(0.17, 1.22, 0.06), T.bronze); b.add(boxB(0.05, 0.16, 0.12), mat(-0.17, 1.22, 0.06), T.bronze);
  // rund sköld på vänster arm
  b.add(cyl(0.44, 0.44, 0.07, 16), mat(0.4, 0.64, 0.14, 1, 1, 1, Math.PI / 2, 0, 0.0), 0xffffff, { extra: { aPart: 3, aTeam: 1 }, grad: [0.62, 1.1, 1, 1] });
  b.add(cyl(0.46, 0.46, 0.05, 16), mat(0.4, 0.64, 0.1, 1, 1, 1, Math.PI / 2, 0, 0.0), T.bronze, { extra: { aPart: 3 } });
  b.add(ico(0.1, 1), mat(0.4, 1.06, 0.2, 1, 1, 0.5), T.bronze, { extra: { aPart: 3 } });
  // spjut i höger hand
  b.add(cyl(0.022, 0.026, 2.3, 5), mat(-0.3, -0.35, 0.1, 1, 1, 1, 0.05, 0, 0), 0x8a6a3a, { extra: { aPart: 4 } });
  b.add(cone(0.065, 0.3, 5), mat(-0.3, 1.95, 0.2), 0xd2c7a7, { extra: { aPart: 4 } });
  return b.build();
}
function slingerGeo() {
  const b = new Builder(); const skin = 0xe0b48c;
  legs(b, 0xc9b080, 0, true, 0.065); torso(b, 0xd2b886, 0.25, 1.08, 0.17);
  b.add(boxB(0.5, 0.07, 0.34), mat(0, 0.62, 0), 0x888888, { extra: TEAMV, grad: [0.62, 0.7, 1, 1] });
  arms(b, skin, 0xd2b886); head(b, 1.24, skin, 0.145);
  // pannband i lagfärg
  b.add(cyl(0.155, 0.155, 0.05, 10), mat(0, 1.27, 0), 0x888888, { extra: TEAMV });
  b.add(ico(0.16, 1), mat(0, 1.33, -0.02, 1, 0.5, 1), 0x3a2418);
  // stenpåse vid höften
  b.add(ico(0.12, 1), mat(0.2, 0.7, 0.1, 1, 1.1, 1), 0x8a6a3a, { jitter: 0.02 });
  b.add(ico(0.04, 0), mat(0.2, 0.84, 0.1), 0x9a9690);
  // slunga: lina och ficka i höger hand
  b.add(cyl(0.012, 0.012, 0.8, 4), mat(-0.3, 0.2, 0.1, 1, 1, 1, 0.0, 0, 0.0), 0x6a4a2a, { extra: { aPart: 4 } });
  b.add(ico(0.045, 0), mat(-0.3, 0.2, 0.1), 0x9a9690, { extra: { aPart: 4 } });
  b.add(boxB(0.07, 0.1, 0.05), mat(-0.3, 0.62, 0.12), 0x7a5a36, { extra: { aPart: 4 } });
  return b.build();
}
function runnerGeo() {
  const b = new Builder(); const skin = 0xd9a47a;
  legs(b, 0x9a7a52, 0, true, 0.07); torso(b, 0x8f7a56, 0.25, 1.08, 0.12, 0x4a3320);
  b.add(boxB(0.5, 0.07, 0.32), mat(0, 0.9, 0), 0x888888, { extra: TEAMV, grad: [0.9, 0.97, 1, 1] }); // lagfärgad sjal diagonalt
  arms(b, skin, 0x8f7a56); head(b, 1.24, skin, 0.145);
  b.add(ico(0.165, 1), mat(0, 1.29, 0, 1, 0.8, 1), 0x6a4a2a, { grad: [1.2, 1.4, 0.8, 1.15] }); // läderkeps
  b.add(boxB(0.04, 0.22, 0.04), mat(0.0, 1.46, -0.15, 1, 1, 1, -0.5, 0, 0), 0x888888, { extra: TEAMV });
  // liten sköld
  b.add(cyl(0.27, 0.27, 0.05, 12), mat(0.36, 0.78, 0.14, 1, 1, 1, Math.PI / 2, 0, 0), 0x6a4a2a, { extra: { aPart: 3 } });
  b.add(ico(0.07, 1), mat(0.36, 1.05, 0.18, 1, 1, 0.5), T.bronze, { extra: { aPart: 3 } });
  // två kastspjut
  for (const o of [0, 0.07]) b.add(cyl(0.016, 0.018, 1.5, 4), mat(-0.3 - o, 0.0, 0.1, 1, 1, 1, 0.12, 0, 0.0), 0x8a6a3a, { extra: { aPart: 4 } });
  b.add(cone(0.045, 0.2, 4), mat(-0.3, 1.45, 0.28, 1, 1, 1, 0.12, 0, 0), 0xd2c7a7, { extra: { aPart: 4 } });
  return b.build();
}
function chiefGeo() {
  const b = new Builder(); const skin = 0xb97d54;
  legs(b, 0xbf9a6a, T.bronze, true, 0.09); torso(b, 0xe9ddc3, 0.36, 1.16, 0.24);
  b.add(cyl(0.36, 0.3, 0.42, 8), mat(0, 0.78, 0, 1, 1, 0.74), T.bronze, { grad: [0.78, 1.2, 0.75, 1.35] });
  b.add(boxB(0.7, 0.1, 0.4), mat(0, 0.62, 0), 0x888888, { extra: TEAMV, grad: [0.62, 0.72, 1, 1] });
  arms(b, skin, T.bronze); head(b, 1.32, skin, 0.155);
  b.add(ico(0.21, 1), mat(0, 1.36, 0, 1, 0.9, 1), T.bronze, { grad: [1.2, 1.55, 0.75, 1.4] });
  // hög kam i lagfärg
  b.add(boxB(0.08, 0.32, 0.5), mat(0, 1.5, -0.02), 0x888888, { extra: TEAMV });
  b.add(boxB(0.06, 0.12, 0.62), mat(0, 1.8, -0.04), 0x888888, { extra: TEAMV });
  // mantel i lagfärg
  const cape = new THREE.PlaneGeometry(0.64, 0.95, 1, 1); cape.translate(0, -0.47, 0);
  b.add(cape, mat(0, 1.12, -0.26, 1, 1, 1, 0.08, 0, 0), 0xffffff, { extra: TEAMV });
  const cape2 = cape.clone(); cape2.rotateY(Math.PI); b.add(cape2, mat(0, 1.12, -0.26, 1, 1, 1, 0.08, 0, 0), 0xffffff, { extra: TEAMV });
  // sköld och svärd
  b.add(cyl(0.38, 0.38, 0.06, 16), mat(0.42, 0.7, 0.14, 1, 1, 1, Math.PI / 2, 0, 0), 0xffffff, { extra: { aPart: 3, aTeam: 1 }, grad: [0.62, 1.1, 1, 1] });
  b.add(cyl(0.4, 0.4, 0.045, 16), mat(0.42, 0.7, 0.1, 1, 1, 1, Math.PI / 2, 0, 0), T.bronze, { extra: { aPart: 3 } });
  b.add(boxB(0.07, 1.0, 0.025), mat(-0.3, 0.05, 0.24, 1, 1, 1, 0, 0, 0), 0xcfc8b4, { extra: { aPart: 4 } });
  b.add(boxB(0.2, 0.04, 0.05), mat(-0.3, 0.07, 0.24), T.bronze, { extra: { aPart: 4 } });
  return b.build();
}
/** Murbrytare (Palatsfolket): bred, tung, bär en stockbock med bronsbeslag. */
function breakerGeo() {
  const b = new Builder(); const skin = 0xb97d54;
  legs(b, 0x8a7a5c, T.bronze, true, 0.1); torso(b, 0xb9a47a, 0.4, 1.12, 0.12);
  b.add(boxB(0.8, 0.12, 0.45), mat(0, 0.66, 0), 0x888888, { extra: TEAMV, grad: [0.62, 0.78, 1, 1] });
  arms(b, skin, 0x8a7a5c); head(b, 1.3, skin, 0.16); b.add(ico(0.2, 1), mat(0, 1.34, 0, 1, 0.75, 1), 0x6a4a2a, { grad: [1.2, 1.5, 0.8, 1.2] });
  // stock på axlarna med bronshuvud
  b.add(cyl(0.14, 0.16, 2.1, 7), mat(0, 1.05, 0.0, 1, 1, 1, Math.PI / 2, 0, 0), 0x7a5a36, { extra: { aPart: 0 } });
  b.add(cone(0.2, 0.35, 6), mat(0, 1.05, 1.2, 1, 1, 1, Math.PI / 2, 0, 0), T.bronze);
  b.add(cyl(0.2, 0.2, 0.06, 8), mat(0, 1.05, 0.5, 1, 1, 1, Math.PI / 2, 0, 0), T.bronze);
  return b.build();
}
/** Ryttare (Stäppvandrarna): liten häst med ryttare, lagfärgad schabrak. */
function riderGeo() {
  const b = new Builder(); const skin = 0xd9a47a;
  b.add(boxB(0.5, 0.5, 1.5), mat(0, 0.55, 0), 0x7a5230, { grad: [0.55, 1.05, 0.8, 1.1], jitter: 0.02 });
  b.add(boxB(0.4, 0.55, 0.4), mat(0, 0.95, 0.75, 1, 1, 1, -0.5, 0, 0), 0x7a5230);
  b.add(boxB(0.26, 0.3, 0.5), mat(0, 1.2, 1.05, 1, 1, 1, -0.3, 0, 0), 0x6a4426);
  b.add(boxB(0.54, 0.06, 0.8), mat(0, 1.05, -0.05), 0x888888, { extra: TEAMV });
  for (const [x, z, part] of [[0.18, 0.55, 1], [-0.18, 0.55, 2], [0.18, -0.55, 2], [-0.18, -0.55, 1]] as [number, number, number][]) b.add(cyl(0.06, 0.08, 0.65, 5), mat(x, 0.0, z), 0x5a3a20, { extra: { aPart: part } });
  b.add(boxB(0.08, 0.5, 0.1), mat(0, 0.85, -0.78, 1, 1, 1, 0.5, 0, 0), 0x2a1a10);
  b.add(cyl(0.13, 0.12, 0.5, 6), mat(0, 1.0, -0.05), 0xc9b080); head(b, 1.62, skin, 0.13, -0.05);
  b.add(cyl(0.015, 0.015, 1.5, 4), mat(0.28, 0.9, 0.0, 1, 1, 1, 0.1, 0, 0), 0x8a6a3a, { extra: { aPart: 4 } }); b.add(cone(0.04, 0.2, 4), mat(0.28, 2.35, 0.1), 0xd2c7a7, { extra: { aPart: 4 } });
  return b.build();
}
/** Hyrling (Hamnstäderna): slank, mörk mantel, myntpåse, korta svärd. */
function hirelingGeo() {
  const b = new Builder(); const skin = 0xc98f63;
  legs(b, 0x5a4a6a, 0, true, 0.07); torso(b, 0x6a4a8a, 0.28, 1.1, 0.2, 0xd9a64a);
  b.add(boxB(0.55, 0.07, 0.34), mat(0, 0.9, 0), 0x888888, { extra: TEAMV });
  arms(b, skin, 0x6a4a8a); head(b, 1.25, skin, 0.145); b.add(ico(0.16, 1), mat(0, 1.3, 0, 1, 0.7, 1), 0xd9a64a, { grad: [1.2, 1.45, 0.8, 1.2] });
  b.add(ico(0.1, 1), mat(-0.2, 0.7, 0.1), 0xd9c46a, { jitter: 0.02 });
  b.add(boxB(0.06, 0.7, 0.03), mat(-0.3, 0.1, 0.12, 1, 1, 1, 0, 0, 0), 0xcfc8b4, { extra: { aPart: 4 } }); b.add(boxB(0.2, 0.04, 0.05), mat(-0.3, 0.75, 0.12), T.bronze, { extra: { aPart: 4 } });
  return b.build();
}
/** Stormbärare (Havsvandrarna): lång stav med blå lykta, flaxande mantel. */
function stormerGeo() {
  const b = new Builder(); const skin = 0xe0b48c;
  legs(b, 0x3a5a6a, 0, true, 0.065); torso(b, 0x4a7a8a, 0.27, 1.12, 0.3);
  b.add(boxB(0.5, 0.06, 0.32), mat(0, 0.92, 0), 0x888888, { extra: TEAMV });
  arms(b, skin, 0x4a7a8a); head(b, 1.27, skin, 0.145);
  b.add(cone(0.2, 0.45, 7), mat(0, 1.35, -0.02), 0x2a4a5a);
  b.add(cyl(0.02, 0.025, 2.3, 5), mat(-0.3, -0.3, 0.1, 1, 1, 1, 0.04, 0, 0), 0x6a4a2a, { extra: { aPart: 4 } });
  b.add(ico(0.12, 1), mat(-0.3, 2.0, 0.2), 0x7fd0ff, { extra: { aPart: 4, aTeam: 0 } });
  b.add(boxB(0.5, 0.7, 0.04), mat(0, 0.55, -0.2, 1, 1, 1, 0.1, 0, 0), 0x5a8a9a);
  return b.build();
}
/** Pansarvakt (Palatsfolket): tung bronshjälm, stor lagfärgad sköld, lång lans. */
function guardGeo() {
  const b = new Builder(); const skin = 0xb97d54;
  legs(b, 0x9a8a6a, T.bronze, true, 0.095); torso(b, 0xd9ccaa, 0.38, 1.14, 0.22);
  b.add(cyl(0.38, 0.32, 0.46, 8), mat(0, 0.78, 0, 1, 1, 0.76), T.bronze, { grad: [0.78, 1.24, 0.75, 1.35] });
  b.add(boxB(0.72, 0.1, 0.42), mat(0, 0.62, 0), 0x888888, { extra: TEAMV, grad: [0.62, 0.72, 1, 1] });
  arms(b, skin, T.bronze); head(b, 1.32, skin, 0.155);
  b.add(ico(0.22, 1), mat(0, 1.37, 0, 1, 0.95, 1), T.bronze, { grad: [1.2, 1.55, 0.75, 1.4] });
  b.add(boxB(0.62, 0.95, 0.07), mat(0.38, 0.35, 0.16), 0xffffff, { extra: { aPart: 3, aTeam: 1 } });
  b.add(boxB(0.66, 0.99, 0.05), mat(0.38, 0.33, 0.12), T.bronze, { extra: { aPart: 3 } });
  b.add(cyl(0.02, 0.025, 2.0, 5), mat(-0.3, -0.1, 0.1, 1, 1, 1, 0.06, 0, 0), 0x8a6a3a, { extra: { aPart: 4 } });
  b.add(cone(0.05, 0.28, 4), mat(-0.3, 1.9, 0.22), 0xd2c7a7, { extra: { aPart: 4 } });
  return b.build();
}
/** Pilryttare (Stäppvandrarna): häst med båge över ryggen och vit plym. */
function archerGeo() {
  const b = new Builder(); const skin = 0xd9a47a;
  b.add(boxB(0.46, 0.46, 1.4), mat(0, 0.55, 0), 0xb89466, { grad: [0.55, 1.0, 0.8, 1.1], jitter: 0.02 });
  b.add(boxB(0.38, 0.52, 0.38), mat(0, 0.95, 0.7, 1, 1, 1, -0.5, 0, 0), 0xb89466);
  b.add(boxB(0.24, 0.28, 0.46), mat(0, 1.18, 0.98, 1, 1, 1, -0.3, 0, 0), 0xa07f52);
  b.add(boxB(0.5, 0.06, 0.74), mat(0, 1.02, -0.05), 0x888888, { extra: TEAMV });
  for (const [x, z, part] of [[0.17, 0.5, 1], [-0.17, 0.5, 2], [0.17, -0.5, 2], [-0.17, -0.5, 1]] as [number, number, number][]) b.add(cyl(0.055, 0.075, 0.62, 5), mat(x, 0.0, z), 0x6a4a2a, { extra: { aPart: part } });
  b.add(cyl(0.12, 0.11, 0.46, 6), mat(0, 0.98, -0.05), 0x5a8a4a); head(b, 1.58, skin, 0.125, -0.05);
  b.add(cone(0.1, 0.35, 5), mat(0, 1.72, -0.05), 0xf0ead0);
  b.add(cyl(0.015, 0.02, 1.2, 4), mat(-0.3, 0.9, 0.15, 1, 1, 1, 0.0, 0, 0.0), 0x6a3a1a, { extra: { aPart: 4 } });
  b.add(boxB(0.04, 0.9, 0.04), mat(0.28, 1.0, 0.0, 1, 1, 1, 0.1, 0, 0.3), 0x8a6a3a, { extra: { aPart: 4 } });
  return b.build();
}
/** Livvakt (Hamnstäderna): bred, mörk rustning med guldkant, tunga svärd. */
function bodyguardGeo() {
  const b = new Builder(); const skin = 0xc98f63;
  legs(b, 0x3a2a4a, T.bronze, true, 0.09); torso(b, 0x4a2a6a, 0.36, 1.14, 0.2, 0xd9a64a);
  b.add(boxB(0.7, 0.1, 0.4), mat(0, 0.9, 0), 0x888888, { extra: TEAMV });
  b.add(cyl(0.36, 0.3, 0.4, 8), mat(0, 0.8, 0, 1, 1, 0.74), 0xd9a64a, { grad: [0.8, 1.2, 0.75, 1.3] });
  arms(b, skin, 0x4a2a6a); head(b, 1.3, skin, 0.15);
  b.add(ico(0.18, 1), mat(0, 1.35, 0, 1, 0.8, 1), 0x2a1a3a, { grad: [1.2, 1.5, 0.8, 1.2] });
  b.add(ico(0.07, 0), mat(0, 1.52, 0), 0xd9a64a);
  b.add(boxB(0.1, 1.15, 0.03), mat(-0.3, 0.0, 0.2, 1, 1, 1, 0, 0, 0), 0xcfc8b4, { extra: { aPart: 4 } });
  b.add(boxB(0.28, 0.05, 0.06), mat(-0.3, 0.12, 0.2), 0xd9a64a, { extra: { aPart: 4 } });
  return b.build();
}
/** Vågbrytare (Havsvandrarna): bred blå sköld formad som en våg, ankarklubba. */
function wavebreakerGeo() {
  const b = new Builder(); const skin = 0xe0b48c;
  legs(b, 0x3a5a6a, T.bronze, true, 0.09); torso(b, 0x4a7a8a, 0.36, 1.14, 0.26);
  b.add(boxB(0.7, 0.1, 0.4), mat(0, 0.62, 0), 0x888888, { extra: TEAMV });
  b.add(cyl(0.35, 0.3, 0.42, 8), mat(0, 0.8, 0, 1, 1, 0.74), 0x6a8a94, { grad: [0.8, 1.2, 0.75, 1.3] });
  arms(b, skin, 0x4a7a8a); head(b, 1.3, skin, 0.15);
  b.add(cone(0.2, 0.4, 7), mat(0, 1.36, -0.02), 0x2a4a5a);
  b.add(ico(0.3, 1), mat(0.4, 0.75, 0.15, 0.4, 1.4, 1), 0xffffff, { extra: { aPart: 3, aTeam: 1 } });
  b.add(cyl(0.035, 0.04, 1.3, 5), mat(-0.3, -0.05, 0.1, 1, 1, 1, 0.1, 0, 0), 0x5a3a20, { extra: { aPart: 4 } });
  b.add(ico(0.16, 1), mat(-0.3, 1.25, 0.2), 0x7a8a94, { extra: { aPart: 4 } });
  return b.build();
}
const GEO: Record<UnitType, () => THREE.BufferGeometry> = { worker: workerGeo, holder: holderGeo, slinger: slingerGeo, runner: runnerGeo, chief: chiefGeo, breaker: breakerGeo, rider: riderGeo, hireling: hirelingGeo, stormer: stormerGeo, guard: guardGeo, archer: archerGeo, bodyguard: bodyguardGeo, wavebreaker: wavebreakerGeo };
const SCALE: Record<UnitType, number> = { worker: 1.0, holder: 1.0, slinger: 0.98, runner: 0.98, chief: 1.28, breaker: 1.2, rider: 1.1, hireling: 0.98, stormer: 1.0, guard: 1.1, archer: 1.1, bodyguard: 1.08, wavebreaker: 1.08 };

export class UnitMesh {
  mesh: THREE.InstancedMesh; xray: THREE.InstancedMesh; anim: THREE.InstancedBufferAttribute; tcol: THREE.InstancedBufferAttribute; n = 0;
  constructor(public type: UnitType, public cap: number, scene: THREE.Scene) {
    const g = GEO[type]();
    // fyll saknade attribut
    const cnt = g.attributes.position.count;
    for (const k of ['aPart', 'aTeam']) if (!g.attributes[k]) g.setAttribute(k, new THREE.Float32BufferAttribute(new Float32Array(cnt), 1));
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.0, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp });
    applyUnitShader(m, true, true);
    this.mesh = new THREE.InstancedMesh(g, m, cap);
    this.anim = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4); this.anim.setUsage(THREE.DynamicDrawUsage);
    this.tcol = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
    g.setAttribute('aAnim', this.anim); g.setAttribute('aTeamCol', this.tcol);
    this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
    const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
    applyUnitShader(dm, false, false); this.mesh.customDepthMaterial = dm;
    this.mesh.count = 0; scene.add(this.mesh);
    this.xray = new THREE.InstancedMesh(g, xrayMaterial(), cap);
    this.xray.instanceMatrix = this.mesh.instanceMatrix; this.xray.frustumCulled = false; this.xray.renderOrder = 5; this.xray.count = 0; this.xray.visible = true; scene.add(this.xray);
  }
}

/** Silhuett som syns genom träd och hus: ritas bara där något annat ligger framför. */
export function xrayMaterial() {
  const m = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.5, depthWrite: false, depthFunc: THREE.GreaterDepth, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6,
    stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilFail: THREE.KeepStencilOp, stencilZFail: THREE.KeepStencilOp, stencilZPass: THREE.KeepStencilOp });
  applyUnitShader(m, false, false);
  const base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    base(sh, r);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTeam; varying vec3 vTC;')
      .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb = vTC * 1.15;');
  };
  m.customProgramCacheKey = () => 'unitxray';
  return m;
}

export type Mode = 'idle' | 'walk' | 'work' | 'fight';
export interface Agent {
  type: UnitType; team: 'A' | 'B'; x: number; z: number; yaw: number; mode: Mode; speed: number; seed: number;
  route: { x: number; z: number; wait?: number; mode?: Mode; face?: number }[]; ri: number; timer: number; loop: boolean;
  slot: number; scale: number; vis?: number; sink?: number; dying?: boolean;
  targetYaw?: number; jitter?: number;
}
const teamRGB = { A: new THREE.Color(theme.teamA), B: new THREE.Color(theme.teamB) };
/** Folkfärger: spelare (A) och dator (B). */
export function setTeamColors(a: number, b: number, crowd?: Crowd) {
  teamRGB.A.setHex(a); teamRGB.B.setHex(b);
  if (crowd) for (const ag of crowd.agents) { const um = crowd.meshes[ag.type]; const c = teamRGB[ag.team]; um.tcol.setXYZ(ag.slot, c.r, c.g, c.b); um.tcol.needsUpdate = true; }
}
const MODE_ID: Record<Mode, number> = { idle: 0, walk: 1, work: 2, fight: 3 };

export class Crowd {
  meshes: Record<UnitType, UnitMesh>; agents: Agent[] = []; lod = 1;
  private d = new THREE.Object3D();
  constructor(scene: THREE.Scene, cap = 520) {
    this.meshes = {} as any;
    for (const t of UNIT_TYPES) this.meshes[t] = new UnitMesh(t, t === 'chief' ? 40 : t === 'worker' || t === 'holder' || t === 'slinger' || t === 'runner' ? cap : Math.max(320, cap), scene);
  }
  add(a: Omit<Agent, 'slot' | 'ri' | 'timer' | 'scale' | 'seed'> & Partial<Agent>) {
    const um = this.meshes[a.type]; if (um.n >= um.cap) return null;
    const ag: Agent = { ri: 0, timer: 0, seed: Math.random() * 100, scale: SCALE[a.type] * (0.96 + Math.random() * 0.08), slot: um.n++, ...a } as Agent;
    this.agents.push(ag);
    um.anim.setXYZW(ag.slot, ag.seed, MODE_ID[ag.mode], 1, Math.random());
    const c = teamRGB[ag.team]; um.tcol.setXYZ(ag.slot, c.r, c.g, c.b);
    um.mesh.count = um.n; um.xray.count = um.n; um.tcol.needsUpdate = true;
    return ag;
  }
  release(a: Agent) {
    const index = this.agents.indexOf(a);
    if (index < 0) return;
    this.agents.splice(index, 1);
    const um = this.meshes[a.type], last = --um.n;
    if (a.slot !== last) {
      const moved = this.agents.find(other => other.type === a.type && other.slot === last)!;
      moved.slot = a.slot;
      um.tcol.copyAt(a.slot, um.tcol, last);
      um.anim.copyAt(a.slot, um.anim, last);
      um.tcol.needsUpdate = true;
    }
    um.mesh.count = um.xray.count = um.n;
  }
  update(dt: number) {
    for (const a of this.agents) {
      // rutt
      if (a.route.length && a.mode !== 'fight') {
        const w = a.route[a.ri];
        if (a.timer > 0) { a.timer -= dt; if (a.timer <= 0) { a.ri = (a.ri + 1) % a.route.length; if (a.ri === 0 && !a.loop) { a.route = []; } a.mode = 'walk'; } }
        else {
          const dx = w.x - a.x, dz = w.z - a.z, d = Math.hypot(dx, dz);
          if (d < 0.2) { a.timer = w.wait ?? 0.01; a.mode = w.wait ? (w.mode ?? 'idle') : 'walk'; if (w.face !== undefined) a.targetYaw = w.face; }
          else { const st = Math.min(d, a.speed * dt); a.x += dx / d * st; a.z += dz / d * st; a.targetYaw = Math.atan2(dx, dz); a.mode = 'walk'; }
        }
      }
      if (a.targetYaw !== undefined) { let df = a.targetYaw - a.yaw; df = Math.atan2(Math.sin(df), Math.cos(df)); a.yaw += df * Math.min(1, dt * 9); }
      const um = this.meshes[a.type];
      const y = heightAt(a.x, a.z);
      this.d.position.set(a.x, y - (a.sink ?? 0), a.z); this.d.rotation.set(0, a.yaw, 0); this.d.scale.setScalar(a.scale * this.lod * (a.vis ?? 1) + 1e-4); this.d.updateMatrix();
      um.mesh.setMatrixAt(a.slot, this.d.matrix);
      const walkRate = a.mode === 'walk' ? Math.max(0.6, a.speed / 1.4) : 1;
      um.anim.setXYZW(a.slot, a.seed, MODE_ID[a.mode], walkRate, um.anim.getW(a.slot));
    }
    for (const t of UNIT_TYPES) { const um = this.meshes[t]; um.mesh.instanceMatrix.needsUpdate = true; um.anim.needsUpdate = true; }
  }
  get count() { return this.agents.length; }
}
