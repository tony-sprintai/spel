import * as THREE from 'three';
import { shared } from './terrain';

/** Samlar primitiver till en enda facetterad geometri med vertexfärger och egna attribut. */
export class Builder {
  pos: number[] = []; col: number[] = []; ex: Record<string, number[]> = {};
  private m = new THREE.Matrix4();
  private v = new THREE.Vector3();
  private c = new THREE.Color();
  add(g: THREE.BufferGeometry, matrix: THREE.Matrix4, color: number | THREE.Color, opt: { grad?: [number, number, number, number]; jitter?: number; extra?: Record<string, number>; extraFn?: (x: number, y: number, z: number) => Record<string, number>; shade?: number } = {}) {
    const ng = g.index ? g.toNonIndexed() : g.clone();
    const p = ng.attributes.position as THREE.BufferAttribute;
    this.c.set(color as any);
    const start = this.pos.length / 3;
    const ensure = (key: string) => { const a = (this.ex[key] ??= []); while (a.length < start) a.push(0); return a; };
    const [y0, y1, dark, light] = opt.grad ?? [0, 1, 1, 1];
    const jit = opt.jitter ?? 0;
    for (let i = 0; i < p.count; i++) {
      this.v.fromBufferAttribute(p, i);
      if (jit) {
        const h = Math.sin(this.v.x * 127.1 + this.v.y * 311.7 + this.v.z * 74.7) * 43758.5453;
        const h2 = Math.sin(this.v.x * 269.5 + this.v.y * 183.3 + this.v.z * 246.1) * 43758.5453;
        const h3 = Math.sin(this.v.x * 113.5 + this.v.y * 271.9 + this.v.z * 124.6) * 43758.5453;
        this.v.x += (h - Math.floor(h) - 0.5) * jit; this.v.y += (h2 - Math.floor(h2) - 0.5) * jit; this.v.z += (h3 - Math.floor(h3) - 0.5) * jit;
      }
      const t = THREE.MathUtils.clamp((this.v.y - y0) / (y1 - y0 || 1), 0, 1);
      const k = (dark + (light - dark) * t) * (opt.shade ?? 1);
      const ef = opt.extraFn ? opt.extraFn(this.v.x, this.v.y, this.v.z) : null;
      this.v.applyMatrix4(matrix);
      if (ef) for (const key in ef) ensure(key).push(ef[key]);
      this.pos.push(this.v.x, this.v.y, this.v.z);
      this.col.push(this.c.r * k, this.c.g * k, this.c.b * k);
      if (opt.extra) for (const key in opt.extra) ensure(key).push(opt.extra[key]);
    }
    // fyll på attribut som saknas för denna primitiv
    const n = this.pos.length / 3;
    for (const key in this.ex) while (this.ex[key].length < n) this.ex[key].push(0);
    ng.dispose();
  }
  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    for (const k in this.ex) g.setAttribute(k, new THREE.Float32BufferAttribute(this.ex[k], 1));
    g.computeVertexNormals();
    return g;
  }
}

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();
export function mat(x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
  E.set(rx, ry, rz); Q.setFromEuler(E); P.set(x, y, z); S.set(sx, sy, sz);
  return new THREE.Matrix4().compose(P, Q, S);
}
export const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
/** Lådan har sin bas på y=0 */
export const boxB = (w: number, h: number, d: number) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); return g; };
export const cyl = (rt: number, rb: number, h: number, seg = 8) => { const g = new THREE.CylinderGeometry(rt, rb, h, seg); g.translate(0, h / 2, 0); return g; };
export const cone = (r: number, h: number, seg = 8) => cyl(0.001, r, h, seg);
export const ico = (r = 1, d = 1) => new THREE.IcosahedronGeometry(r, d);
export const sphere = (r = 1, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);

/** Vind: gungar toppen. h = geometrins höjd. */
export function windify(m: THREE.Material, h: number, amp: number, instanced = true) {
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = shared.time; sh.uniforms.uWind = shared.wind;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform vec2 uWind;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        {
          ${instanced ? 'vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);' : 'vec3 ip = vec3(0.0);'}
          float hf = clamp(position.y / ${h.toFixed(3)}, 0.0, 1.0); hf *= hf;
          float ph = (ip.x + position.x)*0.31 + (ip.z + position.z)*0.27;
          float gust = sin(uTime*0.55 + ip.x*0.06 + ip.z*0.05)*0.5 + 0.5;
          float s = sin(uTime*1.7 + ph)*0.6 + sin(uTime*2.9 + ph*1.7)*0.4;
          transformed.xz += uWind * (s*0.5 + gust*0.9) * ${amp.toFixed(3)} * hf;
          transformed.y -= abs(s)*0.01*hf;
        }`);
  };
  m.customProgramCacheKey = () => `wind${h}_${amp}_${instanced}`;
}
export function windDepth(h: number, amp: number) {
  const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  windify(d, h, amp);
  return d;
}
