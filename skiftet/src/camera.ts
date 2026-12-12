import * as THREE from 'three';
import { PLAY, heightAt } from './world';
import { clamp } from './noise';

/** RTS-kamera: fast lutning, mjuk panorering och zoom mot markören. */
export class RtsCamera {
  cam: THREE.PerspectiveCamera;
  target = new THREE.Vector3(2, 2.5, 4);
  yaw = 0.0; pitch = 0.92; dist = 52;
  private tT = new THREE.Vector3(2, 2.5, 4); private tYaw = 0.0; private tDist = 52;
  private keys = new Set<string>(); private drag = false; private rpend: { x: number; y: number } | null = null; wasDrag = false; private lx = 0; private ly = 0;
  mouse = new THREE.Vector2(0, 0); px = 0; py = 0; edge = true; intro = 0; introOn = false; width = 1; height = 1; inside = false;
  private ray = new THREE.Raycaster();
  constructor(private el: HTMLElement) {
    this.cam = new THREE.PerspectiveCamera(38, 1, 0.5, 900);
    addEventListener('keydown', e => { if ((e.target as HTMLElement).tagName === 'INPUT') return; this.keys.add(e.code); if (e.code === 'Space') this.introOn = false; if (e.code === 'Home') { this.tT.set(2, 2.5, 4); this.tYaw = 0; this.tDist = 52; } });
    addEventListener('keyup', e => this.keys.delete(e.code));
    el.addEventListener('mousedown', e => { if (e.button === 2) { this.rpend = { x: e.clientX, y: e.clientY }; this.wasDrag = false; } if (e.button === 1) { this.drag = true; this.lx = e.clientX; this.ly = e.clientY; e.preventDefault(); this.introOn = false; } });
    addEventListener('mouseup', () => { if (this.drag) this.el.style.cursor = ''; this.drag = false; this.rpend = null; });
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('mouseenter', () => this.inside = true); el.addEventListener('mouseleave', () => this.inside = false);
    addEventListener('mousemove', e => {
      this.mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); this.px = e.clientX; this.py = e.clientY;
      if (this.rpend && !this.drag && Math.hypot(e.clientX - this.rpend.x, e.clientY - this.rpend.y) > 7) { this.drag = true; this.wasDrag = true; this.lx = e.clientX; this.ly = e.clientY; this.introOn = false; this.el.style.cursor = 'grabbing'; }
      if (this.drag) {
        const k = this.tDist * 0.0016, dx = e.clientX - this.lx, dy = e.clientY - this.ly; this.lx = e.clientX; this.ly = e.clientY;
        if (e.shiftKey) this.tYaw -= dx * 0.005; else this.pan(-dx * k, -dy * k);
      }
    });
    el.addEventListener('wheel', e => {
      e.preventDefault(); this.introOn = false;
      const f = Math.exp(e.deltaY * 0.0012); const nd = clamp(this.tDist * f, 14, 120);
      // zooma mot markören: flytta målet mot punkten under pekaren
      const p = this.groundAt(this.mouse); if (p) { const k = 1 - nd / this.tDist; this.tT.x += (p.x - this.tT.x) * k * 0.6; this.tT.z += (p.z - this.tT.z) * k * 0.6; }
      this.tDist = nd;
    }, { passive: false });
  }
  moveTo(x: number, z: number) { this.tT.set(x, 2.5, z); this.introOn = false; }
  focus(x:number,z:number,yaw:number,dist:number) {
    this.moveTo(x,z);
    this.tYaw = this.yaw + Math.atan2(Math.sin(yaw-this.yaw),Math.cos(yaw-this.yaw));
    this.tDist = dist;
  }
  get dest() { return this.tT; }
  pan(rx: number, rz: number) {
    const s = Math.sin(this.tYaw), c = Math.cos(this.tYaw);
    this.tT.x += rx * c + rz * s; this.tT.z += -rx * s + rz * c;
  }
  groundAt(m: THREE.Vector2): THREE.Vector3 | null {
    this.ray.setFromCamera(m, this.cam);
    const o = this.ray.ray.origin, d = this.ray.ray.direction; if (d.y > -0.01) return null;
    let t = (2.5 - o.y) / d.y; const p = new THREE.Vector3();
    for (let i = 0; i < 4; i++) { p.copy(o).addScaledVector(d, t); const h = heightAt(p.x, p.z); t = (h - o.y) / d.y; }
    return p.copy(o).addScaledVector(d, t);
  }
  update(dt: number, time: number) {
    const k = this.keys; const sp = this.tDist * 0.9 * dt * (k.has('ShiftLeft') ? 2 : 1);
    let ix = 0, iz = 0;
    if (k.has('KeyW') || k.has('ArrowUp')) iz -= 1; if (k.has('KeyS') || k.has('ArrowDown')) iz += 1;
    if (k.has('KeyA') || k.has('ArrowLeft')) ix -= 1; if (k.has('KeyD') || k.has('ArrowRight')) ix += 1;
    if (this.edge && this.inside && !this.drag) { const E = 5; if (this.px < E) ix -= 1; if (this.px > innerWidth - E) ix += 1; if (this.py < E) iz -= 1; if (this.py > innerHeight - E) iz += 1; }
    if (ix || iz) { this.pan(ix * sp, iz * sp); this.introOn = false; }
    if (k.has('KeyQ')) this.tYaw += dt * 1.1; if (k.has('KeyE')) this.tYaw -= dt * 1.1;
    if (k.has('KeyR')) this.tDist = clamp(this.tDist * (1 - dt * 1.2), 14, 120); if (k.has('KeyF')) this.tDist = clamp(this.tDist * (1 + dt * 1.2), 14, 120);
    this.tT.x = clamp(this.tT.x, -PLAY, PLAY); this.tT.z = clamp(this.tT.z, -PLAY, PLAY);
    const a = 1 - Math.exp(-dt * 9);
    if (this.introOn) {
      this.intro += dt; const u = Math.min(1, this.intro / 7.5), e = u * u * (3 - 2 * u);
      // inflygning över havet in mot byn
      const from = new THREE.Vector3(-58, 22, 30), to = new THREE.Vector3(this.tT.x, 0, this.tT.z);
      this.target.set(THREE.MathUtils.lerp(-28, this.tT.x, e), 2.5, THREE.MathUtils.lerp(14, this.tT.z, e));
      this.yaw = THREE.MathUtils.lerp(-0.7, this.tYaw, e); this.dist = THREE.MathUtils.lerp(28, this.tDist, e); this.pitch = THREE.MathUtils.lerp(0.5, 0.92, e);
      void from; void to; if (u >= 1) this.introOn = false;
    } else {
      this.target.lerp(this.tT, a); this.yaw += (this.tYaw - this.yaw) * a; this.dist += (this.tDist - this.dist) * a; this.pitch += (0.92 - this.pitch) * a;
    }
    const gy = heightAt(this.target.x, this.target.z); this.target.y += (gy - this.target.y) * a * 0.6;
    const cp = Math.cos(this.pitch) * this.dist, sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    this.cam.position.set(this.target.x + sy * cp, this.target.y + Math.sin(this.pitch) * this.dist, this.target.z + cy * cp);
    this.cam.lookAt(this.target);
    // lätt andning i kameran under introt ger liv
    if (this.introOn) this.cam.position.y += Math.sin(time * 0.6) * 0.1;
  }
  resize(w: number, h: number) { this.width = w; this.height = h; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
}
