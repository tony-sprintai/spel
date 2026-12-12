import * as T from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

// Hav och prognos använder samma höjdfält som marken, även efter en grävd kanal.
export function water(scene: T.Scene, ground: T.PlaneGeometry) {
  const geo = new T.PlaneGeometry(100, 84, 300, 252);
  const shore = new T.BufferAttribute(new Float32Array(geo.attributes.position.count), 1);
  geo.setAttribute('bed', shore);
  const shader = {
    uniforms: {
      color: { value: null },
      textureMatrix: { value: new T.Matrix4() },
      tDiffuse: { value: null },
      clock: { value: 0 },
      reflected: { value: 1 },
      forecast: { value: 0 },
      light: { value: 1 },
    },
    vertexShader: `
    uniform mat4 textureMatrix;
    attribute float bed;
    varying vec4 mirror;
    varying vec2 p;
    varying float depth;
    void main(){
      p=position.xy;
      mirror=textureMatrix*vec4(position,1.);
      depth=modelMatrix[3].y-bed;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
    uniform float clock, reflected, forecast, light;
    uniform sampler2D tDiffuse;
    varying vec4 mirror;
    varying vec2 p;
    varying float depth;
    float wave(vec2 q){
      return sin(q.y*4.+sin(q.x*1.7+clock)+clock*1.8)
        +0.6*sin(q.x*3.1+q.y*7.1-clock*2.7)+0.4*sin(q.y*13.+q.x*2.1+clock);
    }
    void main(){
      float w=wave(p);
      float d=max(0.,depth+.065*w);
      float foam=1.-smoothstep(.06,.27,d);
      foam+=.62*smoothstep(.86,1.,sin(d*14.-clock*2.+w))*(1.-smoothstep(.1,.8,d));
      vec3 sea=mix(vec3(.09,.64,.53),vec3(.012,.19,.26),smoothstep(.05,3.8,d));
      if(reflected>.5){
        vec2 uv=mirror.xy/mirror.w+vec2(.004,.012)*w;
        sea=mix(sea,texture2D(tDiffuse,uv).rgb,.29);
      }
      vec3 c=sea*(.94+.08*w)+vec3(.73,.88,.79)*foam;
      c+=vec3(1.,.94,.76)*smoothstep(1.58,1.96,w)*(.2+.8*exp(-abs(p.x+2.)*.23));
      c*=light;
      float alpha=1.;
      if(forecast>.5){
        if(depth>2.65) discard;
        c=depth<.19 ? vec3(1.,.84,.32) : vec3(.07,.82,.96);
        alpha=depth<.19 ? .98 : .28+.2*step(.6,sin((p.x+p.y)*6.));
      }
      gl_FragColor=vec4(c,alpha);
      #include <colorspace_fragment>
    }`,
  };
  const high = new Reflector(geo, { textureWidth: 768, textureHeight: 512, multisample: 0, shader });
  function simple(preview: boolean) {
    const m = new T.ShaderMaterial({
      ...shader,
      uniforms: T.UniformsUtils.clone(shader.uniforms),
      transparent: preview,
      depthWrite: !preview,
    });
    m.uniforms.reflected.value = 0;
    m.uniforms.forecast.value = Number(preview);
    return new T.Mesh(geo, m);
  }
  const low = simple(false),
    overlay = simple(true);
  for (const o of [low, high, overlay]) {
    o.rotation.x = -Math.PI / 2;
    scene.add(o);
  }
  return {
    dispose() {
      high.dispose();
    },
    rebuild() {
      for (let i = 0; i < shore.count; i++) shore.setX(i, ground.attributes.position.getY(i));
      shore.needsUpdate = true;
    },
    update(time: number, level: number, forecast: number, reflect: boolean, brightness: number) {
      high.visible = reflect;
      low.visible = !reflect;
      overlay.visible = forecast > level;
      overlay.position.y = forecast;
      low.position.y = high.position.y = level;
      const u = ((reflect ? high : low).material as T.ShaderMaterial).uniforms;
      u.clock.value = time;
      u.light.value = brightness;
    },
  };
}
