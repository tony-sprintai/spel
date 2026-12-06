import * as THREE from 'three';
import { house, buildingMaterial } from './buildings';
import { heightAt } from './world';
import type { SimView } from './view';
import { FOLK } from './sim/combat';

/** Byarna: tre kojor, en flaggstång i ägarens folkfärg, och en trohetsring som växer. */
export class VillageView {
  private flags: THREE.Mesh[] = []; private rings: THREE.Mesh[] = []; private built = false; private mat = buildingMaterial('A'); private ray = new THREE.Vector3();
  constructor(private v: SimView, private scene: THREE.Scene) {}
  build() {
    if (this.built) return; const vl = this.v.sim.villages; if (!vl.list.length) return; this.built = true;
    vl.list.forEach((vi, k) => {
      for (let i = 0; i < 3; i++) { const a = i * 2.1 + k, r = 3.2 + (i % 2) * 0.8; const m = new THREE.Mesh(house(k + i, 'A'), this.mat); m.scale.setScalar(0.62); m.position.set(vi.x + Math.cos(a) * r, heightAt(vi.x + Math.cos(a) * r, vi.z + Math.sin(a) * r) - 0.05, vi.z + Math.sin(a) * r); m.rotation.y = -a + 1.2; m.castShadow = m.receiveShadow = true; this.scene.add(m); }
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 4.6, 6), new THREE.MeshStandardMaterial({ color: 0x4a3320 })); pole.position.set(vi.x, heightAt(vi.x, vi.z) + 2.3, vi.z); pole.castShadow = true; this.scene.add(pole);
      const flag = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.9, 0.06), new THREE.MeshStandardMaterial({ color: 0x888888, emissive: 0x222222 })); flag.position.set(vi.x + 0.85, heightAt(vi.x, vi.z) + 4.0, vi.z); this.scene.add(flag); this.flags.push(flag);
      const ring = new THREE.Mesh(new THREE.RingGeometry(4.6, 5.0, 40, 1, 0, 0.01), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.set(vi.x, heightAt(vi.x, vi.z) + 0.15, vi.z); ring.renderOrder = 3; this.scene.add(ring); this.rings.push(ring);
    });
  }
  update() {
    if (!this.built) return; const vl = this.v.sim.villages, folks = this.v.folks;
    vl.list.forEach((vi, k) => {
      const col = vi.owner < 0 ? 0x888888 : new THREE.Color(FOLK[folks[vi.owner]].color).multiplyScalar(vi.owner === 1 && folks[0] === folks[1] ? 0.55 : 1).getHex();
      const fm = this.flags[k].material as THREE.MeshStandardMaterial; fm.color.setHex(col); fm.emissive.setHex(col).multiplyScalar(0.25);
      const frac = Math.max(0.02, vi.trust / 100); const old = this.rings[k].geometry as THREE.RingGeometry; const key = Math.round(frac * 40);
      if ((this.rings[k].userData.key ?? -1) !== key) { this.rings[k].userData.key = key; old.dispose(); this.rings[k].geometry = new THREE.RingGeometry(4.6, 5.0, 40, 1, 0, Math.PI * 2 * frac); }
      (this.rings[k].material as THREE.MeshBasicMaterial).color.setHex(col); this.rings[k].visible = vi.owner >= 0 && this.v.sim.fog.at(0, vi.x, vi.z) > 0;
    });
  }
  pick(px: number, py: number): number {
    if (!this.built) return -1; let best = -1, bd = 46;
    this.v.sim.villages.list.forEach((vi, k) => { this.ray.set(vi.x, heightAt(vi.x, vi.z) + 2, vi.z).project(this.v.rc.cam); if (this.ray.z > 1) return; const d = Math.hypot((this.ray.x * 0.5 + 0.5) * innerWidth - px, (-this.ray.y * 0.5 + 0.5) * innerHeight - py); if (d < bd) { bd = d; best = k; } });
    return best;
  }
}
