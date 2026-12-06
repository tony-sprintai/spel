import * as THREE from 'three';
import { shared } from './terrain';
import { heightAt, place } from './world';

export const fxUniforms = { uNight: { value: 0 }, uPx: { value: 1 } };

interface EmitterOpts {
  origin: THREE.Vector3; count: number; life: number; spread: THREE.Vector3; vel: THREE.Vector3; wind?: number;
  size0: number; size1: number; color0: number; color1: number; alpha: number; additive?: boolean; flicker?: number; night?: boolean; darkTint?: boolean;
}
export function emitter(o: EmitterOpts) {
  const g = new THREE.BufferGeometry();
  const seed = new Float32Array(o.count * 4);
  for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(o.count * 3), 3));
  g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
  g.boundingSphere = new THREE.Sphere(o.origin.clone(), 200);
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: o.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: {
      uTime: shared.time, uWind: shared.wind, uNight: fxUniforms.uNight, uPx: fxUniforms.uPx,
      uOrigin: { value: o.origin }, uLife: { value: o.life }, uSpread: { value: o.spread }, uVel: { value: o.vel }, uWindK: { value: o.wind ?? 0 },
      uS0: { value: o.size0 }, uS1: { value: o.size1 }, uC0: { value: new THREE.Color(o.color0) }, uC1: { value: new THREE.Color(o.color1) },
      uAlpha: { value: o.alpha }, uFlick: { value: o.flicker ?? 0 }, uNightOnly: { value: o.night ? 1 : 0 },
    },
    vertexShader: /* glsl */`
      attribute vec4 aSeed; uniform float uTime, uLife, uWindK, uS0, uS1, uAlpha, uFlick, uNightOnly, uNight, uPx; uniform vec3 uOrigin, uSpread, uVel; uniform vec2 uWind;
      varying float vA; varying float vAge;
      void main(){
        float a = fract(uTime/uLife + aSeed.x);
        vAge = a;
        vec3 p = uOrigin + (aSeed.yzw-0.5)*uSpread + uVel*a*uLife;
        p.xz += uWind*uWindK*a*a*uLife + vec2(sin(uTime*0.9+aSeed.y*20.0*a), cos(uTime*0.8+aSeed.z*20.0*a))*0.25*a;
        vec4 mv = modelViewMatrix*vec4(p,1.0);
        gl_Position = projectionMatrix*mv;
        float s = mix(uS0, uS1, a);
        gl_PointSize = s * uPx * 600.0 / max(1.0, -mv.z);
        float fl = 1.0 + uFlick*(sin(uTime*18.0+aSeed.x*40.0)*0.5);
        vA = uAlpha * smoothstep(0.0,0.12,a) * (1.0-smoothstep(0.55,1.0,a)) * fl * mix(1.0, uNight, uNightOnly);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uC0, uC1; varying float vA; varying float vAge;
      void main(){ float d = length(gl_PointCoord-0.5); float k = smoothstep(0.5, 0.05, d); if (k<0.01) discard;
        vec3 c = mix(uC0, uC1, vAge); gl_FragColor = vec4(c, vA*k); }`,
  });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 5;
  return p;
}

export function buildFx(scene: THREE.Scene) {
  const hp = place('hearth');
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const list: THREE.Points[] = [];
  const smoke = (x: number, y: number, z: number, big = 1) => emitter({ origin: V(x, y, z), count: 60, life: 9, spread: V(0.5, 0.1, 0.5), vel: V(0.0, 0.8, 0.0), wind: 0.9, size0: 0.5 * big, size1: 2.6 * big, color0: 0x6f6a64, color1: 0xcfcbc4, alpha: 0.5 });
  list.push(smoke(hp.x + 2.4, 2.45 + 4.8, hp.z + 1.6, 1.1));
  for (const id of ['house1', 'house3']) { const p = place(id); list.push(smoke(p.x + 0.8, 2.45 + 3.6, p.z - 0.4, 0.8)); }
  // eldskålar
  for (const sx of [-3.2, 3.2]) {
    const x = hp.x + sx, z = hp.z + 5.9, y = 2.45 + 1.05;
    list.push(emitter({ origin: V(x, y, z), count: 28, life: 0.9, spread: V(0.2, 0.05, 0.2), vel: V(0, 1.2, 0), wind: 0.2, size0: 0.55, size1: 0.1, color0: 0xffd06a, color1: 0xff4a10, alpha: 0.9, additive: true, flicker: 0.5 }));
    list.push(emitter({ origin: V(x, y + 0.2, z), count: 10, life: 3.5, spread: V(0.3, 0.1, 0.3), vel: V(0, 1.5, 0), wind: 0.5, size0: 0.2, size1: 0.04, color0: 0xffb060, color1: 0xff5020, alpha: 0.6, additive: true }));
  }
  // eldflugor (syns på kvällen), fördelade över byn och ängarna
  list.push(emitter({ origin: V(0, 3.8, 6), count: 120, life: 7, spread: V(60, 3, 50), vel: V(0.05, 0.1, 0.0), wind: 0.2, size0: 0.14, size1: 0.12, color0: 0xd8ff7a, color1: 0xb6ff4a, alpha: 1.0, additive: true, flicker: 0.9, night: true }));
  // sjöstänk/kuling över vattnet: ljusa små dunster längs kusten
  for (const o of list) scene.add(o);
  return list;
}

/** Måsar: flaxande V-form, kretsar över havet och kusten. */
export class Gulls {
  mesh: THREE.InstancedMesh; n: number; d = new THREE.Object3D();
  constructor(scene: THREE.Scene, n = 14) {
    this.n = n;
    const g = new THREE.BufferGeometry();
    const v = new Float32Array([
      0, 0, 0.5, 0, 0, -0.35, 1.0, 0.0, -0.05,   // höger vinge
      0, 0, 0.5, -1.0, 0.0, -0.05, 0, 0, -0.35,  // vänster
      0, 0.0, 0.5, 0, 0.06, -0.4, 0.0, -0.1, -0.05,   // kropp
    ]);
    g.setAttribute('position', new THREE.BufferAttribute(v, 3));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array([1, 1, 1, 0.8, 0.82, 0.86, 0.9, 0.92, 0.95, 1, 1, 1, 0.9, 0.92, 0.95, 0.8, 0.82, 0.86, 1, 1, 1, 0.95, 0.95, 0.95, 0.85, 0.85, 0.85]), 3));
    g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide });
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = shared.time;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          float ph = instanceMatrix[3][0]*0.7 + instanceMatrix[3][2]*0.4;
          transformed.y += sin(uTime*7.0 + ph)*abs(position.x)*0.55 + (position.x != 0.0 ? 0.0 : 0.0);`);
    };
    this.mesh = new THREE.InstancedMesh(g, m, n); this.mesh.frustumCulled = false; this.mesh.castShadow = false;
    scene.add(this.mesh);
  }
  update(t: number) {
    for (let i = 0; i < this.n; i++) {
      const ph = i * 1.7, r = 14 + (i % 5) * 6, sp = 0.18 + (i % 3) * 0.05, cx = -48 + Math.sin(i) * 10, cz = -10 + (i * 11 % 40) - 10;
      const a = t * sp * (i % 2 ? 1 : -1) + ph;
      const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r * 0.7, y = 18 + (i % 4) * 2.5 + Math.sin(t * 0.5 + ph) * 1.2;
      const dx = -Math.sin(a) * (i % 2 ? 1 : -1), dz = Math.cos(a) * 0.7 * (i % 2 ? 1 : -1);
      this.d.position.set(x, y, z); this.d.rotation.set(0, Math.atan2(dx, dz) + Math.PI, Math.sin(t * 0.7 + ph) * 0.35); this.d.scale.setScalar(0.5 + (i % 3) * 0.08); this.d.updateMatrix();
      this.mesh.setMatrixAt(i, this.d.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
export { heightAt };
