import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { WORLD } from './world';
import { theme } from './theme';
import { shared } from './terrain';
import { GLSL_NOISE } from './glsl';

export const waterUniforms = {
  uRain: { value: 0 }, uReflect: { value: 0 },
  uMirror: { value: null as THREE.Texture | null }, uProjection: { value: new THREE.Matrix4() },
  uTime: shared.time, uSun: shared.sunDir,
  uShallow: { value: new THREE.Color(theme.waterShallow) }, uDeep: { value: new THREE.Color(theme.waterDeep) },
  uFoam: { value: new THREE.Color(theme.foam) },
  uSkyH: { value: new THREE.Color(0xbfd8e8) }, uSkyZ: { value: new THREE.Color(0x4a86c8) },
  uSunCol: { value: new THREE.Color(0xfff0d0) },
  uFogCol: { value: new THREE.Color(0xbfd8e8) }, uFogDen: { value: 0.0042 },
  uHeight: { value: null as THREE.Texture | null }, uWorld: { value: WORLD },
  uLight: { value: 1.0 }, uSea: { value: 0.0 },
};

export function buildWater(heightTex: THREE.Texture) {
  waterUniforms.uHeight.value = heightTex;
  const geo = new THREE.PlaneGeometry(WORLD * 1.6, WORLD * 1.6, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: waterUniforms, transparent: true, depthWrite: false,
    vertexShader: /* glsl */`
      varying vec3 vWP; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vWP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vWP;
      uniform float uSea, uTime, uWorld, uFogDen, uLight; uniform vec3 uSun, uShallow, uDeep, uFoam, uSkyH, uSkyZ, uSunCol, uFogCol;
      uniform sampler2D uHeight, uMirror;
      uniform mat4 uProjection;
      uniform float uRain, uReflect;
      ${GLSL_NOISE}
      vec2 wave(vec2 p, vec2 dir, float freq, float spd, float t){ float ph = dot(p,dir)*freq + t*spd; return dir*cos(ph)*freq; }
      void main(){
        vec2 uv = vWP.xz/uWorld + 0.5;
        float h = texture2D(uHeight, uv).r;
        float depth = uSea - h;
        if (uv.x<0.0||uv.x>1.0||uv.y<0.0||uv.y>1.0) depth = 6.0;
        float t = uTime;
        vec2 p = vWP.xz;
        vec2 g = vec2(0.0);
        g += wave(p, normalize(vec2(1.0,0.35)), 0.55, 1.1, t)*0.10;
        g += wave(p, normalize(vec2(-0.4,1.0)), 0.9, 1.5, t)*0.07;
        g += wave(p, normalize(vec2(0.7,-0.8)), 1.7, 2.1, t)*0.04;
        g += (vec2(vnoise(p*2.2+t*0.35), vnoise(p*2.2+17.0-t*0.3))-0.5)*0.10;
        // vågor rullar mot stranden: tonas ner på djupt vatten
        g *= 1.0+uRain*0.68;
        vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
        vec3 V = normalize(cameraPosition - vWP);
        float fres = pow(1.0 - max(dot(n,V),0.0), 3.5);
        fres = clamp(0.04 + 0.96*fres, 0.0, 1.0);
        vec3 refl = mix(uSkyH, uSkyZ, clamp(reflect(-V,n).y*1.4, 0.0, 1.0));
        float d01 = smoothstep(0.0, 4.2, depth);
        vec3 body = mix(uShallow, uDeep, pow(d01, 0.7));
        // ljusbrytning ger lite ljusare vatten nära ytan
        body *= 0.93 + 0.14*vnoise(p*0.8 + t*0.12);
        vec3 col = mix(body, refl, fres*0.85);
        if(uReflect>.5){
          vec4 uvw=uProjection*vec4(vWP.x,-vWP.z,0.,1.);
          vec2 uvR=uvw.xy/uvw.w+g*vec2(.023,.055);
          vec3 mirror=texture2D(uMirror,clamp(uvR,.001,.999)).rgb;
          col=mix(col,mirror,clamp(.19+fres*.28,.19,.4));
        }
        col*=1.-uRain*.18;
        // sol
        vec3 H = normalize(uSun + V);
        float spec = pow(max(dot(n,H),0.0), 220.0)*2.2 + pow(max(dot(n,H),0.0), 30.0)*0.12;
        col += uSunCol*spec*step(0.0, uSun.y);
        // kaustik i grunt vatten
        float caus = pow(vnoise(p*3.0+vec2(t*0.5, -t*0.4))*vnoise(p*3.4-vec2(t*0.35, t*0.5)), 1.0)*3.0;
        col += uSunCol*caus*(1.0-d01)*0.10*uLight;
        // skum längs stranden
        float band = 0.30 + 0.12*sin(t*0.9 + p.x*0.35 + p.y*0.2) + 0.1*vnoise(p*1.7 + t*0.2);
        float foam = (1.0 - smoothstep(band*0.35, band, depth)) * smoothstep(-0.02, 0.04, depth);
        float lace = smoothstep(0.35, 0.7, vnoise(p*4.5 + vec2(t*0.2,0.0)));
        foam *= 0.55 + 0.6*lace;
        float surf = smoothstep(0.0, 0.5, depth) * (1.0 - smoothstep(0.5, 1.1, depth));
        float lines = smoothstep(0.62, 0.9, sin(depth*7.0 - t*1.4 + vnoise(p*0.6)*3.0)*0.5+0.5)*surf*0.28;
        col = mix(col, uFoam*uLight, clamp(foam + lines, 0.0, 1.0));
        float alpha = mix(0.38, 0.97, smoothstep(0.0, 1.6, depth));
        alpha = max(alpha, fres*0.6); alpha = max(alpha, foam);
        // dimma
        float dist = length(cameraPosition - vWP);
        float fog = 1.0 - exp(-uFogDen*uFogDen*dist*dist);
        col = mix(col, uFogCol, fog);
        gl_FragColor = vec4(col*uLight, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  mat.toneMapped = true;
  const m = new THREE.Mesh(geo, mat);
  m.position.y = 0;
  m.renderOrder = 2;
  return m;
}

// Spegelpasset används bara nära vatten i hög kvalitet. Samma spegelkamera som vid sundet.
export function coastalReflection(scene: THREE.Scene, sea: THREE.Mesh, renderer: THREE.WebGLRenderer) {
  const available=!!renderer.extensions.get('EXT_color_buffer_float');
  const plane=new Reflector(new THREE.PlaneGeometry(WORLD*1.6,WORLD*1.6), {textureWidth:640,textureHeight:448,multisample:0});
  plane.rotation.x=-Math.PI/2;
  plane.renderOrder=-50;
  const material=plane.material as THREE.ShaderMaterial;
  material.colorWrite=false;material.depthWrite=false;
  waterUniforms.uProjection.value=material.uniforms.textureMatrix.value;
  waterUniforms.uMirror.value=plane.getRenderTarget().texture;
  const draw=plane.onBeforeRender;
  plane.onBeforeRender=function(...args){
    sea.visible=false;
    try{draw.apply(plane,args);}
    finally{sea.visible=true;}
  };
  scene.add(plane);
  return (on:boolean)=>{
    plane.visible=available&&on;
    plane.position.y=sea.position.y;
    waterUniforms.uReflect.value=Number(plane.visible);
  };
}
