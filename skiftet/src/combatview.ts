import * as THREE from 'three';
import { heightAt } from './world';
import { HP } from './sim/combat';
import { BHP } from './sim/combat';
import type { SimView } from './view';

/** Krigsdimma som skärmfyllande pass samt hälsobalkar, projektiler och dödsfall. */
export class FogView {
  tex: THREE.DataTexture; private data: Uint8Array<ArrayBuffer>; private mesh: THREE.Mesh; private ver = -1; mat: THREE.ShaderMaterial; on = true;
  constructor(private v: SimView, scene: THREE.Scene, private cam: THREE.PerspectiveCamera) {
    const n = v.sim.fog.n; this.data = new Uint8Array(new ArrayBuffer(n * n)) as Uint8Array<ArrayBuffer>;
    this.tex = new THREE.DataTexture(this.data, n, n, THREE.RedFormat, THREE.UnsignedByteType); this.tex.minFilter = THREE.LinearFilter; this.tex.magFilter = THREE.LinearFilter; this.tex.needsUpdate = true;
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false,
      uniforms: { uTex: { value: this.tex }, uInv: { value: new THREE.Matrix4() }, uCamW: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uO: { value: v.sim.grid.ox }, uN: { value: n } },
      vertexShader: `varying vec2 vN; void main(){ vN = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }`,
      fragmentShader: `
        uniform sampler2D uTex; uniform mat4 uInv, uCamW; uniform vec3 uCam; uniform float uO, uN; varying vec2 vN;
        float f(vec2 uv){ return texture2D(uTex, uv).r; }
        void main(){
          vec4 q = uInv * vec4(vN, 1.0, 1.0); q /= q.w; vec3 d = normalize((uCamW * vec4(q.xyz, 0.0)).xyz);
          if (d.y > -0.03) discard;
          float t = (2.5 - uCam.y) / d.y; vec3 g = uCam + d * t; vec2 uv = (g.xz - uO) / uN;
          if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) { gl_FragColor = vec4(0.012, 0.016, 0.03, 0.97); return; }
          float e = 1.0 / uN; float v = (f(uv) * 4.0 + f(uv + vec2(e, 0.0)) + f(uv - vec2(e, 0.0)) + f(uv + vec2(0.0, e)) + f(uv - vec2(0.0, e))) / 8.0;
          float a = v < 0.5 ? mix(0.95, 0.48, v * 2.0) : mix(0.48, 0.0, smoothstep(0.5, 0.9, v));
          gl_FragColor = vec4(0.012, 0.016, 0.03, a);
        }`,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 100; scene.add(this.mesh);
  }
  update() {
    const f = this.v.sim.fog; this.mesh.visible = this.on;
    if (f.version !== this.ver) { this.ver = f.version; const st = f.state[0]; for (let k = 0; k < st.length; k++) this.data[k] = st[k] === 0 ? 0 : st[k] === 1 ? 118 : 255; this.tex.needsUpdate = true; }
    this.cam.updateMatrixWorld(); this.mat.uniforms.uInv.value.copy(this.cam.projectionMatrixInverse); this.mat.uniforms.uCamW.value.copy(this.cam.matrixWorld); this.mat.uniforms.uCam.value.setFromMatrixPosition(this.cam.matrixWorld);
  }
}

export class CombatView {
  private bars: THREE.InstancedMesh; private fill: THREE.InstancedBufferAttribute; private tr: { m: THREE.Mesh; t: number; a: THREE.Vector3; b: THREE.Vector3; arc: number }[] = [];
  private d = new THREE.Object3D();
  constructor(private v: SimView, scene: THREE.Scene) {
    const g = new THREE.PlaneGeometry(1, 1); const cap = 900;
    this.fill = new THREE.InstancedBufferAttribute(new Float32Array(cap), 1); g.setAttribute('aFill', this.fill);
    const m = new THREE.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false,
      vertexShader: `attribute float aFill; varying float vF; varying vec2 vU; void main(){ vec4 c = modelViewMatrix * instanceMatrix * vec4(0.,0.,0.,1.); vec2 s = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); c.xy += position.xy * s; gl_Position = projectionMatrix * c; vF = aFill; vU = position.xy + 0.5; }`,
      fragmentShader: `varying float vF; varying vec2 vU; void main(){ if (vU.y < 0.12 || vU.y > 0.88 || vU.x < 0.02 || vU.x > 0.98) { gl_FragColor = vec4(0.0,0.0,0.0,0.85); return; } float on = step(vU.x, vF); vec3 c = mix(vec3(0.9,0.2,0.15), vec3(0.35,0.85,0.3), smoothstep(0.25, 0.6, vF)); gl_FragColor = vec4(mix(vec3(0.12), c, on), 0.95); }`,
    });
    this.bars = new THREE.InstancedMesh(g, m, cap); this.bars.frustumCulled = false; this.bars.renderOrder = 50; this.bars.count = 0; scene.add(this.bars);
    const tg = new THREE.IcosahedronGeometry(0.1, 0); const tm = new THREE.MeshBasicMaterial({ color: 0xd8d0b8 });
    for (let k = 0; k < 40; k++) { const mm = new THREE.Mesh(tg, tm); mm.visible = false; scene.add(mm); this.tr.push({ m: mm, t: 9, a: new THREE.Vector3(), b: new THREE.Vector3(), arc: 0 }); }
  }
  shot(from: THREE.Vector3, to: THREE.Vector3) {
    const p = this.tr.find(q => q.t >= 1); if (!p) return; p.t = 0; p.a.copy(from); p.b.copy(to); p.arc = 0.6 + from.distanceTo(to) * 0.12; p.m.visible = true;
  }
  update(dt: number, lod: number) {
    const s = this.v.sim, al = this.v.acc * 20; let n = 0; const a = this.fill.array as Float32Array; const fog = s.fog;
    const put = (x: number, y: number, z: number, f: number, w: number) => { if (n >= 900) return; this.d.position.set(x, y, z); this.d.scale.set(w, 0.13 * Math.max(1, w / 1.1), 1); this.d.updateMatrix(); this.bars.setMatrixAt(n, this.d.matrix); a[n] = f; n++; };
    for (let i = 0; i < s.count; i++) {
      if (!s.combat.alive[i]) continue; const T = s.type[i]; const hp = s.combat.hp[i]; if (hp >= HP[T] && !this.v.selected.has(i)) continue;
      const x = (s.px[i] + (s.x[i] - s.px[i]) * al) / 256, z = (s.pz[i] + (s.z[i] - s.pz[i]) * al) / 256;
      if (s.team[i] !== 0 && fog.at(0, x, z) !== 2) continue;
      put(x, heightAt(x, z) + (T === 4 ? 2.5 : 1.85) * lod, z, hp / HP[T], T === 4 ? 1.5 : 1.1 * lod);
    }
    for (const b of s.eco.buildings) { if (b.dead || b.hp >= BHP[b.kind] || b.kind === 3) continue; if (b.team !== 0 && fog.at(0, b.x, b.z) === 0) continue; put(b.x, heightAt(b.x, b.z) + 5, b.z, b.hp / BHP[b.kind], 3.2); }
    this.bars.count = n; this.bars.instanceMatrix.needsUpdate = true; this.fill.needsUpdate = true;
    for (const p of this.tr) { if (p.t >= 1) continue; p.t += dt * 4.5; const t = Math.min(1, p.t); p.m.position.lerpVectors(p.a, p.b, t); p.m.position.y += Math.sin(t * Math.PI) * p.arc; if (p.t >= 1) p.m.visible = false; }
  }
}
