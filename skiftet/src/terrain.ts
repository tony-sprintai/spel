import * as THREE from 'three';
import { heightAt, slopeAt, pathMask, WORLD, noise, SEA, inPond } from './world';
import { theme } from './theme';
import { smoothstep, clamp, lerp } from './noise';
import { GLSL_NOISE } from './glsl';

export interface Sky { sunDir: THREE.Vector3 }
export const shared = {
  time: { value: 0 },
  tide: { value: new THREE.Vector2() },
  sunDir: { value: new THREE.Vector3(0.4, 0.8, 0.3).normalize() },
  cloudAmount: { value: 0.5 },
  wind: { value: new THREE.Vector2(0.6, 0.25) },
};

export function buildTerrain(segs = 360) {
  const geo = new THREE.PlaneGeometry(WORLD, WORLD, segs, segs);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const n = pos.count;
  const col = new Float32Array(n * 3);
  const c = {
    lush: new THREE.Color(theme.grassLush), dry: new THREE.Color(theme.grassDry), olive: new THREE.Color(theme.grassOlive),
    earth: new THREE.Color(theme.earth), sand: new THREE.Color(theme.sand), wet: new THREE.Color(theme.wetSand),
    rock: new THREE.Color(theme.rock), rockD: new THREE.Color(theme.rockDark), path: new THREE.Color(theme.path),
  };
  const tmp = new THREE.Color(), t2 = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const h = heightAt(x, z);
    pos.setY(i, h);
    const s = slopeAt(x, z);
    const patch = noise.fbm(x * 0.045 + 30, z * 0.045 - 10, 3) * 0.5 + 0.5;       // torrt mot grönt
    const patch2 = noise.fbm(x * 0.12 - 7, z * 0.12 + 4, 2) * 0.5 + 0.5;
    tmp.copy(c.lush).lerp(c.olive, smoothstep(0.3, 0.8, patch2));
    tmp.lerp(c.dry, smoothstep(0.45, 0.78, patch) * 0.62);
    // högre mark blir torrare och jordigare
    tmp.lerp(c.earth, smoothstep(5.5, 10, h) * 0.5);
    // sten på branter och höjder
    const rockF = Math.max(smoothstep(0.55, 1.05, s), smoothstep(10, 15, h) * 0.8);
    t2.copy(c.rock).lerp(c.rockD, clamp(noise.n2(x * 0.3, z * 0.3) * 0.5 + 0.5, 0, 1) * 0.6);
    tmp.lerp(t2, rockF);
    // stigar
    const pm = pathMask(x, z);
    tmp.lerp(c.path, pm * 0.85 * (1 - rockF));
    // strand
    const sandF = (1 - smoothstep(0.55, 1.35, h)) * smoothstep(-0.6, 0.0, h);
    tmp.lerp(c.sand, sandF);
    const wetF = (1 - smoothstep(-0.9, 0.12, h));
    tmp.lerp(c.wet, wetF * 0.9);
    // dammens lerkant
    if (inPond(x, z)) tmp.lerp(c.earth, (1 - smoothstep(-0.3, 0.8, h)) * 0.6);
    // ambient occlusion i sänkor
    const ao = 0.88 + 0.12 * clamp(s * -1.2 + 1, 0, 1);
    tmp.multiplyScalar(ao * (0.94 + 0.12 * noise.n2(x * 0.7, z * 0.7)));
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTide = shared.tide; sh.uniforms.uTime = shared.time; sh.uniforms.uCloud = shared.cloudAmount; sh.uniforms.uWind = shared.wind;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix*vec4(position,1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform vec2 uTide; uniform float uTime; uniform float uCloud; uniform vec2 uWind;\n${GLSL_NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          vec2 q = vWP.xz;
          float n1 = vnoise(q*2.6), n2 = vnoise(q*0.55+4.0), n3 = vnoise(q*9.0);
          // gräsets finstruktur: små ljusa och mörka fläckar
          float blades = vnoise(vec2(q.x*14.0, q.y*3.2)) * vnoise(vec2(q.x*3.2+9.0, q.y*14.0));
          vec3 base = diffuseColor.rgb;
          float lum = dot(base, vec3(0.33));
          float grassy = smoothstep(0.18, 0.5, base.g - base.b*0.6);
          base *= 0.86 + 0.28*n1 + 0.08*n3;
          base *= mix(1.0, 0.9 + 0.32*blades, grassy);
          base = mix(base, base*vec3(1.08,1.04,0.9), n2*0.5);
          // Fukt följer strandlinjen. Den synliga förvarningen kryper uppför stranden.
          float wash = 0.06 * sin(uTime * 1.8 + q.x * 0.6 + n2 * 4.0);
          float heightOverSurf = vWP.y - uTide.x - wash - 0.12 * n1;
          float wetEdge = 1.0 - smoothstep(0.04, 0.48 + uTide.y * 1.1, heightOverSurf);
          float exposed = smoothstep(0.04, 0.28, heightOverSurf);
          base *= mix(vec3(1.0), vec3(0.62, 0.75, 0.82), wetEdge * exposed);
          base += vec3(0.08, 0.13, 0.15) * wetEdge * exposed * n3 * n3;
          diffuseColor.rgb = base;
          // molnskuggor
          float cs = fbm2(q*0.012 + uWind*uTime*0.012);
          float shade = smoothstep(0.52 - uCloud*0.16, 0.7 - uCloud*0.1, cs);
          diffuseColor.rgb *= 1.0 - 0.34*shade;
        }`);
  };
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

/** Höjdtextur för vattnets djupskuggning */
export function buildHeightTexture(res = 512) {
  const data = new Uint16Array(res * res);
  for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
    const x = (i / (res - 1) - 0.5) * WORLD, z = (j / (res - 1) - 0.5) * WORLD;
    data[j * res + i] = THREE.DataUtils.toHalfFloat(heightAt(x, z));
  }
  const tex = new THREE.DataTexture(data, res, res, THREE.RedFormat, THREE.HalfFloatType);
  tex.minFilter = tex.magFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}
export { SEA, lerp };
