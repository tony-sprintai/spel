import * as T from 'three';
import { Noise, clamp, smoothstep, mulberry32 } from '../noise';
import { mat, cone, cyl, ico, windify } from '../geom';
import { shared } from '../terrain';
import { buildTime, nextFlood, protectedStore, route, type Coast } from '../sim/coast';
import { Model, village, lighthouse, jetty, cart, warehouse, crossing, boat, chalk, straw } from './models';
import { water } from './water';

const level = [0, 1.52, 2.52];
export function coastView(canvas: HTMLCanvasElement, s: Coast) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(39, 1, 0.5, 180);
  scene.background = new T.Color(0xa6d7da);
  scene.fog = new T.FogExp2(0xcce2d2, 0.0058);
  const sun = new T.DirectionalLight(0xffe6ba, 2.25),
    sky = new T.HemisphereLight(0xfff9ef, 0xe2c499, 1.65);
  sun.position.set(-28, 40, -11);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 31, bottom: -31, near: 1, far: 100 });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.035;
  sun.shadow.bias = -0.00015;
  scene.add(sun, sky);
  const rnd = mulberry32(s.seed),
    noise = new Noise(s.seed);
  const ground = new T.PlaneGeometry(100, 84, 300, 252);
  ground.rotateX(-Math.PI / 2);
  const pos = ground.attributes.position,
    colors = new T.BufferAttribute(new Float32Array(pos.count * 3), 3);
  ground.setAttribute('color', colors);
  const clock = { value: 0 },
    rainAmt = { value: 0 };
  const soil = new T.MeshStandardMaterial({ vertexColors: true, flatShading: true });
  soil.onBeforeCompile = (sh) => {
    sh.uniforms.seconds = clock;
    sh.uniforms.rain = rainAmt;
    sh.vertexShader =
      'varying vec3 land;\n' +
      sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nland=position;');
    sh.fragmentShader =
      'varying vec3 land; uniform float seconds,rain;\n' +
      sh.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
      float cloud=sin(land.x*.17+seconds*.29+sin(land.z*.3))+sin(land.z*.22-seconds*.21);
      diffuseColor.rgb*=1.-.22*smoothstep(.35,1.67,cloud)-rain*.14;
      if(abs(land.z)<1.2 && abs(abs(land.z)-.49)<.13) diffuseColor.rgb*=mix(vec3(.75),vec3(.39,.66,.85),rain);`,
      );
  };
  const land = new T.Mesh(ground, soil);
  land.receiveShadow = true;
  scene.add(land);
  const sea = water(scene, ground);
  let flags = -1;
  function elevation(x: number, z: number) {
    const a = Math.abs(x),
      b = Math.abs(z);
    const bend = noise.n2(0.07 * x, 0.13 * z) * 1.58 + Math.sin(z * 0.39) * 1.33;
    const edge = smoothstep(8.8, 13.4, a + bend * smoothstep(7, 14, b));
    const hills = smoothstep(21, 32, Math.hypot(x, z)) * (3.7 + 3.4 * noise.fbm(x * 0.065, z * 0.057));
    let y = -2.6 + edge * (5.6 + hills);
    if (b < 2.1) y = Math.max(y, 0.62 + (3 - 0.62) * smoothstep(10, 14, a) - smoothstep(1, 2.1, b) * 2.65);
    if (a > 8.3 && a < 12.5 && Math.abs(z - 3) < 2) y = Math.max(y, 1.02);
    if (flags & (x < 0 ? 1 : 2) && a < 15)
      y -= 4.3 * (1 - smoothstep(0.53, 1.45, Math.abs(z - 10))) * (1 - smoothstep(13, 15, a));
    return y;
  }
  function reshape() {
    const c = new T.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        z = pos.getZ(i),
        h = elevation(x, z);
      pos.setY(i, h);
      const n = noise.fbm(0.17 * x, 0.17 * z, 3);
      c.setHex(
        Math.abs(z) < 1.1 && Math.abs(x) < 20
          ? 0xe4b879
          : h < 0.35
            ? 0x9ca379
            : h < 2.25
              ? 0xf0cd88
              : h > 5.5
                ? 0x85836c
                : n < -0.13
                  ? 0x759444
                  : n < 0.24
                    ? 0x93aa4d
                    : 0xb6b95a,
      );
      c.multiplyScalar(0.94 + n * 0.22 + noise.n2(x * 2, z * 2) * 0.034);
      colors.setXYZ(i, c.r, c.g, c.b);
    }
    pos.needsUpdate = colors.needsUpdate = true;
    ground.computeVertexNormals();
    sea.rebuild();
  }
  flags = 0;
  reshape();
  const forest = new Model(),
    rocks = new Model();
  forest.add(cyl(0.14, 0.26, 1.65), mat(), 0x63442c);
  for (let i = 0; i < 3; i++)
    forest.add(cone(1.37 - i * 0.25, 2.37, 8), mat(0, 0.77 + i * 0.96, 0), [0x1e583e, 0x317248, 0x488447][i]);
  const leaves = new T.MeshStandardMaterial({ vertexColors: true, flatShading: true });
  windify(leaves, 5, 0.36);
  const trees = new T.InstancedMesh(forest.build(), leaves, 750);
  let count = 0;
  for (let i = 0; i < 1300; i++) {
    const x = rnd() * 82 - 41,
      z = rnd() * 60 - 34,
      y = elevation(x, z);
    if (Math.abs(x) < 15 || (Math.abs(x) < 23 && z > -10 && z < 10) || y < 2.75 || count >= 750) continue;
    const k = 0.48 + rnd() * 0.98;
    trees.setMatrixAt(count, mat(x, y - 0.22, z, k, k, k, 0, rnd() * 6));
    trees.setColorAt(
      count++,
      new T.Color().setRGB(0.81 + rnd() * 0.66, 0.74 + rnd() * 0.48, 0.6 + rnd() * 0.5),
    );
  }
  trees.count = count;
  trees.castShadow = trees.receiveShadow = true;
  scene.add(trees);
  for (let i = 0; i < 500; i++) {
    const z = rnd() * 67 - 34,
      x = (rnd() > 0.5 ? 1 : -1) * (8 + rnd() * 5),
      y = elevation(x, z),
      r = 0.21 + rnd() * 0.96;
    if (Math.abs(z) < 8 || Math.abs(z - 10) < 1.8 || y < -0.51 || y > 2.95) continue;
    rocks.add(ico(1, 0), mat(x, y, z, r, r * 0.94, r * 1.14, 0, r * 7), rnd() < 0.6 ? 0xa89878 : 0x756957);
  }
  scene.add(rocks.mesh());
  const tower = lighthouse(),
    lamp = new T.Mesh(cyl(0.74, 0.74, 1.21, 10), new T.MeshBasicMaterial({ color: 0xffe6ac }));
  tower.position.set(-3.4, 0, -12);
  lamp.position.set(-3.4, 8.52, -12);
  const beacon = new T.PointLight(0xffc05a, 0, 20);
  beacon.position.set(-3.4, 9, -11);
  scene.add(tower, lamp, beacon);
  const deck = [crossing(false), crossing(true)];
  scene.add(...deck);
  const towns = s.towns.map((t, i) => {
    const g = new T.Group();
    g.scale.x = i ? 1 : -1;
    scene.add(g);
    const pier = jetty(),
      store = warehouse(),
      ship = boat(i ? 0x138fa6 : 0xd54d2e),
      wagon = cart(),
      fisher = boat(straw);
    const piles = new Model(),
      logs = new Model(),
      frame = new Model(),
      person = new Model();
    for (const x of [9.13, 11.06]) for (const z of [1.98, 4]) piles.beam(x, -1, z, 0.23, 4.2, 0.23);
    for (let j = 0; j < 12; j++)
      logs.beam(
        15.23,
        3 + (j % 4) * 0.25,
        2.3 + Math.floor(j / 4) * 0.33,
        2,
        0.22,
        0.29,
        j % 2 ? 0xa65c2a : 0xc68242,
      );
    for (const x of [-1, 1]) for (const z of [-1, 1]) frame.beam(x, 0, z, 0.15, 3, 0.15, straw);
    for (let j = 0; j < 4; j++) frame.beam(0, 0.44 + j * 0.51, 1.03, 2.45, 0.16, 0.12);
    person.add(cyl(0.155, 0.28, 0.67, 7), mat(), i ? 0x0c6171 : 0xa93224);
    person.add(ico(0.22, 0), mat(0, 0.84, 0), chalk);
    person.add(cone(0.34, 0.24, 7), mat(0, 0.95, 0), straw);
    const walkers = Array.from({ length: 6 }, () => person.mesh());
    const stilts = piles.mesh(),
      stack = logs.mesh(),
      work = frame.mesh();
    const glow = new T.PointLight(0xffa53e, 0, 8);
    glow.position.set(16, 4.6, -0.6);
    const windows = new Model();
    for (const x of [14.03, 15.97]) windows.beam(x, t.folk === 3 ? 5.1 : 4.03, -1.49, 0.46, 0.59, 0.1);
    const lit = new T.Mesh(windows.build(), new T.MeshBasicMaterial({ color: 0xffc86b }));
    g.add(village(t, i), pier, store, ship, wagon, fisher, stilts, stack, work, ...walkers, glow, lit);
    return { pier, store, ship, wagon, fisher, stilts, stack, work, walkers, glow, lit };
  });
  const drops = new Float32Array(720 * 6);
  for (let i = 0; i < drops.length; i += 6) {
    const x = rnd() * 76 - 38,
      y = rnd() * 28,
      z = rnd() * 46 - 23;
    drops.set([x, y, z, x + 0.13, y - 0.68, z], i);
  }
  const rainGeo = new T.BufferGeometry();
  rainGeo.setAttribute('position', new T.BufferAttribute(drops, 3));
  const rain = new T.LineSegments(
    rainGeo,
    new T.LineBasicMaterial({ color: 0xd3f7ff, transparent: true, opacity: 0.46 }),
  );
  const birds = new T.Group(),
    smoke = new T.Group();
  for (let j = 0; j < 8; j++) {
    const gull = new Model();
    for (const dir of [-1, 1]) gull.beam(0.3 * dir, 0, 0, 0.68, 0.069, 0.17, chalk, 0.29 * dir);
    const m = gull.mesh();
    m.position.set(j * 1.13, Math.sin(j), Math.abs(j - 4) * 1.04);
    birds.add(m);
    const puff = new T.Mesh(
      ico(0.48, 0),
      new T.MeshBasicMaterial({ color: 0xfff4d9, transparent: true, opacity: 0.24, depthWrite: false }),
    );
    smoke.add(puff);
  }
  scene.add(birds, smoke, rain);
  let zoom = 1,
    pan = 0,
    tilt = 0,
    drag = false,
    prev = '';
  canvas.onwheel = (e) => {
    e.preventDefault();
    zoom = clamp(zoom * Math.exp(-e.deltaY * 0.001), 0.86, 2.9);
  };
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = true;
  };
  canvas.onlostpointercapture = () => (drag = false);
  canvas.onpointermove = (e) => {
    if (drag) {
      pan = clamp(pan - (e.movementX * 0.05) / zoom, -18, 18);
      tilt = clamp(tilt - (e.movementY * 0.05) / zoom, -10, 11);
    }
  };
  canvas.ondblclick = () => {
    zoom = 1;
    pan = tilt = 0;
  };
  const reflectOK = !!renderer.extensions.get('EXT_color_buffer_float');
  function label(x: number, y: number, z: number) {
    const p = new T.Vector3(x, y, z).project(camera);
    return [((1 + p.x) * innerWidth) / 2, ((1 - p.y) * innerHeight) / 2];
  }
  function draw(
    state: Coast,
    time: number,
    part: number,
    preview: boolean,
    quality: number,
    calm: boolean,
    intro: boolean,
  ) {
    const key = [innerWidth, innerHeight, quality].join();
    if (prev !== key) {
      prev = key;
      renderer.setPixelRatio(Math.min(devicePixelRatio, [1, 1.35, 1.8][quality]));
      renderer.setSize(innerWidth, innerHeight, false);
      renderer.shadowMap.enabled = quality > 0;
      camera.aspect = innerWidth / innerHeight;
    }
    const distance = Math.max(59, 76 / camera.aspect) / zoom;
    camera.position.set(pan, 2 + 0.69 * distance, tilt + 0.724 * distance);
    camera.lookAt(pan, 2, tilt);
    camera.setViewOffset(
      innerWidth,
      innerHeight,
      intro && innerWidth > 850 ? -innerWidth * 0.15 : 0,
      intro ? 0 : innerHeight * 0.05,
      innerWidth,
      innerHeight,
    );
    const newFlags = Number(state.towns[0].done[4]) + 2 * Number(state.towns[1].done[4]);
    if (newFlags !== flags) {
      flags = newFlags;
      reshape();
    }
    const sec = state.sec,
      next = nextFlood(state),
      warn = next > 0 && next - sec <= 60;
    const storm =
      (warn && next - sec <= 15) || (state.tide > 0 && sec - (state.tide === 2 ? 540 : state.tideAt) < 45);
    const dark = smoothstep(290, 580, sec);
    const tm = calm ? 0 : time;
    clock.value = shared.time.value = tm;
    rainAmt.value = Number(storm);
    // De sista sekunderna fylls strandzonen, men vägen blir våt först på simuleringssteget.
    const rise = warn && !calm ? smoothstep(0, 15, 15 - (next - sec - part)) : 0;
    const h = level[state.tide] + rise * 0.48;
    sea.update(
      tm,
      h,
      preview ? (next === 540 ? 2.52 : 1.52) : 0,
      quality === 2 && reflectOK,
      1 - dark * 0.48 - Number(storm) * 0.24,
    );
    sun.intensity = 2.19 - dark * 1.42 - Number(storm) * 0.62;
    sky.intensity = 1.62 - dark * 0.52;
    sky.color.setRGB(1 - dark * 0.58, 0.97 - dark * 0.39, 1);
    sun.color.setRGB(1, 0.83 - dark * 0.39, 0.64 - dark * 0.34);
    sun.position.x = -28 + sec * 0.083;
    beacon.intensity = warn ? 120 + 70 * Math.cos(tm * 5) : dark * 52;
    lamp.material.color.setHex(warn ? 0xff9016 : 0xfff4bf);
    rain.visible = storm && !calm && quality > 0;
    rain.position.y = -((tm * 18) % 12);
    birds.visible = !calm;
    birds.position.set(-5 + Math.sin(tm * 0.26) * 6, 6 + (warn ? 4 : 0), Math.cos(tm * 0.26) * 9 - 6);
    smoke.visible = !calm && quality > 0;
    smoke.children.forEach((m, j) => {
      const f = (tm * 0.41 + j * 0.23) % 1;
      m.position.set((j % 2 ? 1 : -1) * 19.38 + f * 1.77, 5.4 + f * 3.1, -3.96);
      m.scale.setScalar(0.36 + 0.92 * f);
      (m as T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>).material.opacity = 0.34 * (1 - f);
    });
    const connection = route(state);
    deck[1].visible = connection === 'Högbro';
    deck[0].visible = !deck[1].visible && state.towns.some((t) => t.done[2]);

    towns.forEach((v, i) => {
      const t = state.towns[i],
        pct = t.work < 0 ? 0 : 1 - (t.ready - sec - part) / buildTime(t, t.work);
      v.pier.visible = t.done[0];
      v.stilts.visible = (t.done[5] || t.done[2]) && !t.done[6] && !t.lost;
      v.stack.scale.y = clamp(t.wood / 100, 0.06, 1.8);
      v.stack.position.y = 3 * (1 - v.stack.scale.y);
      v.fisher.visible = t.done[1];
      v.fisher.position.set(4 + Math.sin(tm * 0.4), h + 0.15, 11 + Math.cos(tm * 0.34));
      v.fisher.rotation.z = Math.sin(tm * 2) * 0.043;
      v.store.scale.y = t.lost ? 0.27 : 1;
      const move = t.done[6] ? 1 : t.work === 6 ? pct : 0;
      const raised = protectedStore(t) && !t.lost;
      const y = raised ? 3.14 : 1.04 + move * 2;
      v.store.position.set(10 + move * 4.3, y, 3 + move * 3.5);
      v.work.visible = t.work >= 0;
      v.work.scale.y = 0.21 + pct * 0.89;
      v.work.position.set(
        t.work === 0 ? 8 : t.work === 4 ? 12 : 10,
        t.work === 0 ? h : Math.max(h, 1),
        t.work === 0 ? 6 : t.work === 4 ? 10 : t.work === 2 || t.work === 3 ? 0 : 3,
      );
      v.lit.visible = dark > 0.44 && t.folk !== 1;
      v.glow.intensity = dark * 25;
      v.walkers.forEach((m, j) => {
        const u = (tm * 0.086 + j / 6) % 1;
        m.position.set(
          16.85 + Math.cos(u * Math.PI * 2) * 2.36,
          3 + 0.051 * Math.sin(tm * 13 + j),
          0.4 + Math.sin(u * Math.PI * 2) * 1.42,
        );
      });
      const cargo = state.freight.find((c) => c.from === i);
      const sail = cargo?.route === 'Färja' || cargo?.route === 'Kanal';
      v.ship.visible = !!cargo && sail;
      v.wagon.visible = !!cargo && !sail;
      if (cargo) {
        const f = (sec + part - cargo.sent) / 16;
        const x = (1 - 2 * f) * 14;
        v.wagon.position.set(
          x,
          deck[1].visible ? 3.26 : Math.max(deck[0].visible ? 1.89 : 0, elevation(x, 0)),
          i ? 0.5 : -0.5,
        );
        v.ship.position.set((1 - 2 * f) * 6.45, h + 0.14, i ? 5 : 7);
        v.ship.rotation.z = Math.sin(tm * 2) * 0.058;
      }
    });
    renderer.render(scene, camera);
    // Kamerans matriser är nu uppdaterade även direkt efter storleksbyte.
    return towns.map((v, i) =>
      label((i ? 1 : -1) * v.store.position.x, v.store.position.y + 3.55, v.store.position.z),
    );
  }
  return {
    draw,
    dispose() {
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.LineSegments) {
          o.geometry.dispose();
          o.material.dispose();
          if (o instanceof T.InstancedMesh) o.dispose();
        }
      });
      sea.dispose();
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
