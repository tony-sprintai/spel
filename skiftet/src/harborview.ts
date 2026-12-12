import * as T from 'three';
import { Model, boat, lighthouse, warehouse, straw, chalk } from './coast/models';
import { cyl, mat } from './geom';
import { shared } from './terrain';
import { waterUniforms } from './water';
import { heightAt, WORLD } from './world';
import { mulberry32 } from './noise';
import { closure, seconds, type Port } from './sim/harbor';
import type { SimView } from './view';

function dock(color: number) {
  const b = new Model();
  for (let j = 0; j < 20; j++) {
    b.beam(-5 + j * 0.48, -0.22, 0, 0.457, 0.22, 2.1, j % 2 ? 0xb87742 : 0xe6b672);
    if (j % 4 === 0) for (const dz of [-1, 1]) b.beam(-5 + j * 0.48, -6, dz, 0.22, 6.42, 0.22);
  }
  for (let i = 0; i < 4; i++)
    b.beam(-3.3 + (i % 2) * 0.75, 0, i < 2 ? 0.48 : -0.32, 0.68, 0.62, 0.7, i % 2 ? straw : 0x9d5428);
  b.beam(-4, -0.14, -1, 0.12, 3.8, 0.12);
  b.beam(-3.38, 2.87, -1, 1.22, 0.74, 0.07, color);
  b.beam(-3.38, 3.15, -0.95, 1.22, 0.12, 0.04, chalk);
  return b.mesh();
}
function bridge() {
  const b = new Model();
  for (let i = 0; i < 15; i++) b.beam(0, -0.29, -3.15 + i * 0.45, 3, 0.29, 0.43, i % 2 ? 0xa3693e : 0xe2af68);
  for (const x of [-1.5, 1.5]) {
    for (const z of [-3, -1, 1, 3]) b.beam(x, -6, z, 0.19, 6.76, 0.19);
    b.beam(x, 0.63, 0, 0.14, 0.15, 6.33, straw);
  }
  return b.mesh();
}
function site(team: number) {
  const group = new T.Group(),
    color = team ? 0xb04925 : 0x258789;
  const pier = dock(color),
    home = warehouse(),
    ship = boat(color),
    fish = boat(straw),
    span = bridge();
  const wall = new Model(),
    legs = new Model(),
    frame = new Model();
  for (let i = 0; i < 11; i++) wall.beam(1.7, -3, i * 0.42, 0.63, 6.14, 0.4, i % 2 ? 0xaa9574 : 0xd9c298);
  for (const x of [-1, 1])
    for (const z of [-0.9, 0.9]) {
      legs.beam(x, -6, z, 0.22, 6.12, 0.22);
      frame.beam(x, 0, z, 0.14, 3.5, 0.14);
    }
  for (let i = 0; i < 5; i++) frame.beam(0, 0.35 + i * 0.55, 0.95, 2.2, 0.15, 0.13, straw);
  const levee = wall.mesh(),
    stilts = legs.mesh(),
    work = frame.mesh();
  const ring = new T.Mesh(
    new T.RingGeometry(1.6, 1.76, 48),
    new T.MeshBasicMaterial({
      color: 0xffe6a3,
      transparent: true,
      opacity: 0.93,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  const tower = lighthouse(),
    lamp = new T.Mesh(cyl(0.74, 0.74, 1.23, 10), new T.MeshBasicMaterial({ color: 0xffefb7 }));
  const island = new T.Group();
  island.add(tower, lamp);
  lamp.position.y = 8.5;
  island.scale.setScalar(0.68);
  const beacon = new T.PointLight(0xffcc66, 0, 13);
  island.add(beacon);
  beacon.position.set(0.9, 9, 0);
  const wake = new T.Mesh(
    new T.RingGeometry(0.87, 1, 36),
    new T.MeshBasicMaterial({ color: 0xd5fffd, transparent: true, opacity: 0.65, depthWrite: false }),
  );
  wake.rotation.x = -Math.PI / 2;
  wake.scale.set(2, 0.92, 1);
  group.add(pier, home, ship, fish, span, levee, stilts, work, ring, island, wake);
  return { group, pier, home, ship, fish, span, levee, stilts, work, ring, island, lamp, beacon, wake };
}
export function harborScene(scene: T.Scene, view: SimView, land: T.Mesh, camera: T.PerspectiveCamera) {
  const objects = [site(0), site(1)];
  objects.forEach((o) => scene.add(o.group));
  const random = mulberry32(89);
  const drops = new Float32Array(1500 * 6);
  for (let i = 0; i < drops.length; i += 6) {
    const x = random() * 88 - 44,
      y = random() * 48,
      z = random() * 70 - 35;
    drops.set([x, y, z, x + 0.22, y - 0.95, z], i);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(drops, 3));
  const rain = new T.LineSegments(
    geo,
    new T.LineBasicMaterial({ color: 0xd9f4ff, transparent: true, opacity: 0.34, depthWrite: false }),
  );
  rain.frustumCulled = false;
  scene.add(rain);
  const excavated = new Set<number>();
  function dig(p: Port) {
    // Samma kanal som i simens rutnät. Sänk marken och uppdatera vattnets djuptextur.
    const vertices = land.geometry.attributes.position;
    const inside = (x: number, z: number) => Math.abs(z - p.z) < 1.53 && x > p.x - 14 && x < p.x + 9.5;
    for (let i = 0; i < vertices.count; i++)
      if (inside(vertices.getX(i), vertices.getZ(i))) vertices.setY(i, -4.2);
    vertices.needsUpdate = true;
    land.geometry.computeVertexNormals();
    const tex = waterUniforms.uHeight.value as T.DataTexture;
    const data = tex.image.data as unknown as Uint16Array,
      n = tex.image.width;
    for (let j = 0; j < n; j++) {
      const z = (j / (n - 1) - 0.5) * WORLD;
      if (Math.abs(z - p.z) > 2) continue;
      for (let i = 0; i < n; i++)
        if (inside((i / (n - 1) - 0.5) * WORLD, z)) data[j * n + i] = T.DataUtils.toHalfFloat(-4.2);
    }
    tex.needsUpdate = true;
  }
  return (sea: number, low: boolean, calm: boolean) => {
    const s = view.sim,
      sk = s.skifte,
      tm = calm ? 0 : shared.time.value;
    const warning = sk.revealed(0) && sk.pending!.variant !== 1;
    const remaining = warning ? sk.pending!.at - s.tick : 9999;
    const storm =
      remaining <= 300 || (sk.lastDone >= 0 && s.tick - sk.lastDone < 500 && sk.variants[sk.stage - 1] !== 1);
    shared.cloudAmount.value = storm ? 1 : warning ? 0.77 : 0.5;
    waterUniforms.uRain.value = storm ? 1 : 0;
    rain.visible = storm && !low && !calm;
    rain.position.set(
      camera.position.x * 0.47 + view.rc.target.x * 0.53,
      -((tm * 17) % 18),
      camera.position.z * 0.47 + view.rc.target.z * 0.53,
    );
    objects.forEach((v, t) => {
      const p = s.harbor.ports[t];
      if (!p || !view.started) {
        v.group.visible = false;
        return;
      }
      if (p.done[4] && !excavated.has(t)) {
        dig(p);
        excavated.add(t);
      }
      v.group.visible = t === 0 || s.fog.at(0, p.x + 3, p.z) === 2;
      if (!v.group.visible) return;
      v.group.position.set(p.x, 0, p.z);
      const raised = Math.max(2.4, sea + 0.55);
      v.ring.visible = !t && !p.done[0];
      v.ring.position.set(1, Math.max(1.55, sea + 0.15), 0);
      v.pier.visible = p.done[0];
      v.pier.position.set(0, raised, -2.5);
      v.span.visible = p.done[3];
      v.span.position.set(6, Math.max(3, sea + 0.45), 0);
      v.levee.visible = p.done[2];
      v.levee.position.z = 1.5;
      v.home.visible = v.stilts.visible = p.done[0];
      const pct = p.work < 0 ? 0 : 1 - (p.ready - s.tick) / (20 * seconds(s, t, p.work));
      const moved = p.done[6] ? 1 : p.work === 6 ? pct : 0;
      const x = 3.45 + moved * 5;
      v.home.position.set(x, Math.max(p.done[5] ? 3.3 : raised, heightAt(p.x + x, p.z + 3.45) + 0.18), 3.45);
      v.stilts.position.copy(v.home.position);
      v.work.visible = p.work >= 0;
      v.work.position.set(p.work === 3 ? 6 : p.work === 4 ? 8 : 1, raised, p.work === 0 ? -2.5 : 0);
      v.work.scale.y = 0.18 + 0.86 * pct;
      v.island.position.set(-13, Math.max(-0.55, sea - 0.4), -2);
      v.lamp.material.color.setHex(warning ? 0xffab29 : 0xffefbb);
      v.beacon.intensity = warning ? 66 + Math.sin(tm * 5) * 37 : 9;
      const stopped = closure(p, sk.sea);
      v.ship.visible = p.done[0] && !!p.cargo;
      const phase = p.travel ? p.journey / p.travel : 0;
      const berth = p.done[4] ? 3.6 : -3;
      v.ship.position.set(
        berth - (berth + 10.8) * Math.sin(phase * Math.PI),
        sea + 0.23 + Math.sin(tm * 2) * 0.055,
        0,
      );
      v.ship.rotation.y = phase < 0.5 ? Math.PI : 0;
      v.ship.rotation.z = Math.sin(tm * 2) * 0.043;
      v.fish.visible = p.done[1];
      v.fish.scale.setScalar(0.78);
      v.fish.position.set(-6.9 + Math.sin(tm * 0.31), sea + 0.2, 4.7 + Math.sin(tm * 0.43) * 0.74);
      v.wake.visible = v.ship.visible && !stopped && !calm && !low;
      v.wake.position.set(v.ship.position.x + (phase < 0.5 ? 0.6 : -0.6), sea + 0.09, 0);
      v.wake.material.opacity = 0.4 + Math.sin(tm * 4) * 0.17;
    });
  };
}
