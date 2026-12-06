import * as THREE from 'three';
import { shared } from './terrain';
import { waterUniforms } from './water';
import { GLSL_NOISE } from './glsl';
import { lerp } from './noise';

interface Key { h: number; sun: number; sunI: number; sky: number; ground: number; hemiI: number; zen: number; hor: number; fog: number; fogD: number; expo: number; cloud: number }
const K = (h: number, sun: number, sunI: number, sky: number, ground: number, hemiI: number, zen: number, hor: number, fog: number, fogD: number, expo: number, cloud: number): Key =>
  ({ h, sun, sunI, sky, ground, hemiI, zen, hor, fog, fogD, expo, cloud });
const KEYS: Key[] = [
  K(0,   0x7d96d8, 0.55, 0x3b4f8b, 0x2a2a38, 1.0, 0x050a1c, 0x16213f, 0x141d38, 0.0050, 1.25, 0.30),
  K(5,   0x8f9fd8, 0.6, 0x44579a, 0x2d2c38, 1.0, 0x0c1633, 0x2a3558, 0x232d4d, 0.0052, 1.25, 0.35),
  K(6.3, 0xffa766, 1.6,  0x8aa0cf, 0x4a3a30, 0.85, 0x486fb4, 0xffc79a, 0xe7bf9f, 0.0050, 1.05, 0.45),
  K(8.5, 0xffe3b8, 2.9,  0x9cc4ef, 0x6a5a45, 1.00, 0x3f7fd0, 0xcfe3f3, 0xc2d9ea, 0.0040, 1.08, 0.50),
  K(12,  0xfff4e0, 3.3,  0xa8cdf3, 0x76664e, 1.05, 0x3478d8, 0xd2e6f6, 0xc8dff0, 0.0036, 1.08, 0.55),
  K(15.5,0xffe1b0, 3.1,  0x9fc4ee, 0x72604a, 1.00, 0x3a76cc, 0xd7e1ea, 0xc9d7e6, 0.0038, 1.08, 0.50),
  K(18,  0xffb56a, 2.5,  0x93a9d0, 0x66503c, 0.90, 0x4a6cb0, 0xffd1a0, 0xeec5a0, 0.0044, 1.06, 0.50),
  K(19.2,0xff7a3e, 1.2,  0x6c6fa8, 0x3d2f30, 0.75, 0x2a3f7a, 0xff9a6a, 0xc88a78, 0.0050, 1.02, 0.45),
  K(20.5,0x8d9cd8, 0.65, 0x49549a, 0x2f2c38, 1.0, 0x0d1838, 0x40406a, 0x2d3254, 0.0052, 1.25, 0.35),
  K(24,  0x7d96d8, 0.55, 0x3b4f8b, 0x2a2a38, 1.0, 0x050a1c, 0x16213f, 0x141d38, 0.0050, 1.25, 0.30),
];
const _a = new THREE.Color(), _b = new THREE.Color();
const mixC = (out: THREE.Color, c1: number, c2: number, t: number) => out.setHex(c1).lerp(_b.setHex(c2), t);

export class Atmosphere {
  sun = new THREE.DirectionalLight(0xffffff, 3);
  hemi = new THREE.HemisphereLight(0xffffff, 0x555544, 1);
  sky: THREE.Mesh;
  fog = new THREE.FogExp2(0xc8dff0, 0.004);
  hour = 16.4;
  glow = 0;                 // 0 dag, 1 natt: lyktor och fönster
  dir = new THREE.Vector3();
  exposure = 1.05;
  private uni = {
    uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uSunDir: shared.sunDir, uSunCol: { value: new THREE.Color() },
    uTime: shared.time, uCloud: shared.cloudAmount, uNight: { value: 0 },
  };
  constructor(scene: THREE.Scene) {
    scene.add(this.sun, this.sun.target, this.hemi);
    scene.fog = this.fog;
    const geo = new THREE.SphereGeometry(900, 48, 24);
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uni, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: /* glsl */`
        precision highp float;
        varying vec3 vD; uniform vec3 uZen, uHor, uSunDir, uSunCol; uniform float uTime, uCloud, uNight;
        ${GLSL_NOISE}
        void main(){
          vec3 d = normalize(vD);
          float up = clamp(d.y, 0.0, 1.0);
          vec3 col = mix(uHor, uZen, pow(up, 0.55));
          // havsdis nära horisonten
          col = mix(col, uHor, exp(-up*7.0)*0.5);
          float sd = max(dot(d, normalize(uSunDir)), 0.0);
          col += uSunCol*(pow(sd, 6.0)*0.20 + pow(sd, 40.0)*0.35);
          col += uSunCol*smoothstep(0.9993, 0.9997, sd)*3.0*(1.0-uNight);
          // moln
          if (d.y > 0.0) {
            vec2 uv = d.xz/(d.y+0.22)*1.15 + vec2(uTime*0.006, uTime*0.0024);
            float c = fbm2(uv*1.25);
            float cov = smoothstep(0.54 - uCloud*0.14, 0.82 - uCloud*0.1, c);
            float lit = 0.62 + 0.38*clamp(dot(vec3(0.0,1.0,0.0), normalize(uSunDir))*0.8+0.4, 0.0, 1.0);
            float rim = pow(sd, 3.0);
            vec3 cc = mix(uHor*0.75+vec3(0.15), vec3(1.0), lit) * mix(0.62, 1.0, 1.0-uNight) + uSunCol*rim*0.45;
            cc = mix(cc*0.82, cc, smoothstep(0.35, 0.8, c));
            col = mix(col, cc, cov*smoothstep(0.0, 0.14, d.y)*0.92);
          }
          // stjärnor
          if (uNight > 0.01 && d.y > 0.0) {
            vec2 sp = d.xz/(d.y+0.3)*60.0; float s = step(0.9965, hash21(floor(sp)));
            col += vec3(s)*uNight*smoothstep(0.05,0.4,d.y);
          }
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.sky = new THREE.Mesh(geo, mat);
    this.sky.renderOrder = -10;
    this.sky.frustumCulled = false;
    scene.add(this.sky);
    this.update(this.hour);
  }
  update(hour: number) {
    this.hour = ((hour % 24) + 24) % 24;
    const h = this.hour;
    let i = 0; while (i < KEYS.length - 2 && h > KEYS[i + 1].h) i++;
    const A = KEYS[i], B = KEYS[i + 1], t = (h - A.h) / (B.h - A.h);
    // solens bana: öst vid 6, väst vid 18, lägsta höjd 6 grader så skuggorna aldrig försvinner
    let elev: number, az: number;
    if (h >= 5.5 && h <= 19.5) { const day = (h - 5.5) / 14; elev = 4 + Math.sin(day * Math.PI) * 56; az = lerp(-100, 100, day); }
    else { const hh = h < 5.5 ? h + 24 : h; const m = (hh - 19.5) / 10; elev = 18 + Math.sin(m * Math.PI) * 40; az = lerp(80, -80, m); }
    const er = THREE.MathUtils.degToRad(elev), ar = THREE.MathUtils.degToRad(az);
    this.dir.set(Math.sin(ar) * Math.cos(er) * 0.8 - 0.25, Math.sin(er), -Math.cos(ar) * Math.cos(er) * 0.8 + 0.55).normalize();
    shared.sunDir.value.copy(this.dir);
    const isDay = h > 5.6 && h < 19.8;
    mixC(this.sun.color, A.sun, B.sun, t);
    this.sun.intensity = lerp(A.sunI, B.sunI, t);
    mixC(this.hemi.color, A.sky, B.sky, t);
    mixC(this.hemi.groundColor, A.ground, B.ground, t);
    this.hemi.intensity = lerp(A.hemiI, B.hemiI, t) * 0.95;
    mixC(this.uni.uZen.value, A.zen, B.zen, t);
    mixC(this.uni.uHor.value, A.hor, B.hor, t);
    mixC(this.fog.color, A.fog, B.fog, t);
    this.fog.density = lerp(A.fogD, B.fogD, t);
    this.uni.uSunCol.value.copy(this.sun.color);
    this.exposure = lerp(A.expo, B.expo, t);
    shared.cloudAmount.value = lerp(A.cloud, B.cloud, t);
    const night = isDay ? 0 : 1;
    const dusk = h < 12 ? 1 - THREE.MathUtils.smoothstep(h, 5.6, 7.4) : THREE.MathUtils.smoothstep(h, 18.2, 20.2);
    this.glow = Math.max(night, dusk);
    this.uni.uNight.value = this.glow;
    // vatten
    waterUniforms.uSkyH.value.copy(this.uni.uHor.value);
    waterUniforms.uSkyZ.value.copy(this.uni.uZen.value);
    waterUniforms.uSunCol.value.copy(this.sun.color);
    waterUniforms.uFogCol.value.copy(this.fog.color);
    waterUniforms.uFogDen.value = this.fog.density;
    waterUniforms.uLight.value = THREE.MathUtils.clamp(0.35 + this.sun.intensity * 0.28, 0.35, 1.15);
  }
  /** Flytta solen med kameran så skuggkartan täcker det som syns. */
  follow(center: THREE.Vector3, snap: number) {
    const c = center.clone();
    if (snap > 0) { c.x = Math.round(c.x / snap) * snap; c.z = Math.round(c.z / snap) * snap; }
    this.sun.target.position.copy(c);
    this.sun.position.copy(c).addScaledVector(this.dir, 160);
    this.sun.target.updateMatrixWorld();
    this.sky.position.copy(center);
  }
}
