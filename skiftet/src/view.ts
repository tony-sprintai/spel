import * as THREE from 'three';
import { Sim, buildWorldGrid, SPEED, TICK_HZ, FX, UType } from './sim';
import { Crowd, UnitType } from './units';
import { RtsCamera } from './camera';
import { heightAt, place, inPond, PLAY } from './world';
import { theme } from './theme';
import { EcoView } from './ecoview';
import { FogView, CombatView } from './combatview';
import { BK } from './sim/eco';

const NAMES = ['Arbetare', 'Hållare', 'Kastare', 'Löpare', 'Hövding'];
const TNAME: UnitType[] = ['worker', 'holder', 'slinger', 'runner', 'chief'];
const $ = (id: string) => document.getElementById(id)!;

/** Kopplar den deterministiska simen till bilden: interpolering, markering, kommandon, minikarta. */
export class SimView {
  sim: Sim; crowd: Crowd; ecoV: EcoView; fogV: FogView; cv: CombatView; selected = new Set<number>(); groups: number[][] = []; agents: any[] = [];
  acc = 0; private lastGroupKey = ''; private lastGroupT = 0;
  private discs: THREE.InstancedMesh; private rings: THREE.InstancedMesh; private marker: THREE.Mesh; private markerT = 9;
  private box = $('selbox'); private down: { x: number; y: number; shift: boolean } | null = null; private boxing = false;
  private mini = $('mini') as HTMLCanvasElement; private miniBase: HTMLCanvasElement; private miniDrag = false;
  private tmp = new THREE.Vector3(); private d = new THREE.Object3D(); private lastTap = { t: 0, id: -1 };
  private selDirty = true;

  constructor(private scene: THREE.Scene, public rc: RtsCamera, public canvas: HTMLCanvasElement, staticB: Record<string, THREE.Object3D>, hideProp: (k: string, i: number) => void) {
    this.sim = new Sim(buildWorldGrid(), 1200); this.sim.setupVillage();
    this.crowd = new Crowd(scene, 500);
    const teamCol = [new THREE.Color(theme.teamA), new THREE.Color(theme.teamB)];
    // lagdisk under varje enhet, vit ring under markerade
    const discGeo = new THREE.RingGeometry(0.34, 0.54, 20); discGeo.rotateX(-Math.PI / 2);
    const dm = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    this.discs = new THREE.InstancedMesh(discGeo, dm, 1200); this.discs.frustumCulled = false; this.discs.renderOrder = 2; this.discs.count = 0; scene.add(this.discs);
    const ringGeo = new THREE.RingGeometry(0.58, 0.72, 24); ringGeo.rotateX(-Math.PI / 2);
    const rm = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    this.rings = new THREE.InstancedMesh(ringGeo, rm, 1200); this.rings.frustumCulled = false; this.rings.renderOrder = 3; this.rings.count = 0; scene.add(this.rings);
    const mg = new THREE.RingGeometry(0.7, 0.9, 28); mg.rotateX(-Math.PI / 2);
    this.marker = new THREE.Mesh(mg, new THREE.MeshBasicMaterial({ color: 0xf0d27a, transparent: true, opacity: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    this.marker.visible = false; this.marker.renderOrder = 4; scene.add(this.marker);
    this.discs.userData.col = teamCol;
    this.spawnArmies();
    this.ecoV = new EcoView(this, scene, staticB, hideProp);
    this.fogV = new FogView(this, scene, rc.cam); this.cv = new CombatView(this, scene);
    this.miniBase = this.buildMiniBase();
    this.bind();
  }

  private freeNear(x: number, z: number): [number, number] {
    const ok = (a: number, b: number) => !this.sim.isBlocked(a, b) && !this.sim.isBlocked(a + 0.5, b) && !this.sim.isBlocked(a - 0.5, b) && !this.sim.isBlocked(a, b + 0.5) && !this.sim.isBlocked(a, b - 0.5);
    for (let r = 0; r < 14; r += 0.9) for (let a = 0; a < 6.3; a += 0.7) {
      const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
      if (ok(px, pz)) return [px, pz];
    }
    return [NaN, NaN];
  }
  addUnit(t: UType, team: number, x: number, z: number) {
    if (Number.isNaN(x)) return -1;
    const id = this.sim.spawn(t, team, x, z); if (id < 0) return -1;
    const ag = this.crowd.add({ type: TNAME[t], team: team ? 'B' : 'A', x, z, yaw: team ? Math.PI / 2 : -Math.PI / 2, mode: 'idle', speed: SPEED[t], loop: false, route: [] });
    this.agents[id] = ag; return id;
  }
  spawnArmies() {
    const bar = place('barracks'); const px = bar.x + Math.sin(bar.rot) * 8.5, pz = bar.z + Math.cos(bar.rot) * 8.5;
    const plan: UType[] = [0, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 2, 2, 3];
    plan.forEach((t, i) => { const [x, z] = this.freeNear(px - 5 + (i % 6) * 1.5, pz - 2 + Math.floor(i / 6) * 1.6); this.addUnit(t, 0, x, z); });
    // startjobb: två på varje åker, två på närmaste träd
    const eco = this.sim.eco; const ws: number[] = []; for (let i = 0; i < this.sim.count; i++) if (this.sim.type[i] === 0) ws.push(i);
    const fields = eco.nodes.map((n, k) => ({ n, k })).filter(o => o.n.kind === 'field');
    if (fields.length >= 2) { this.sim.command({ type: 'gather', ids: ws.slice(0, 2), node: fields[0].k }); this.sim.command({ type: 'gather', ids: ws.slice(2, 4), node: fields[1].k }); }
    let tk = -1, td = 1e9; eco.nodes.forEach((n, k) => { if (n.type === 1) { const d = Math.hypot(n.x - px, n.z - pz); if (d < td) { td = d; tk = k; } } });
    if (tk >= 0) this.sim.command({ type: 'gather', ids: ws.slice(4, 6), node: tk });
    // en motståndargrupp på äng i öster, bara stående så man ser skillnaden i lagfärg
    // fiendens utpost: en nåbar plats långt från byn
    const g = this.sim.grid, n = g.n; const seen = new Uint8Array(n * n); const hc = this.sim.cellOf(px, pz); const q = [hc.j * n + hc.i]; seen[q[0]] = 1;
    for (let h = 0; h < q.length; h++) { const k = q[h], ci = k % n, cj = (k / n) | 0; for (let d = 0; d < 4; d++) { const a2 = ci + [1, -1, 0, 0][d], b2 = cj + [0, 0, 1, -1][d]; if (a2 < 0 || b2 < 0 || a2 >= n || b2 >= n) continue; const kk = b2 * n + a2; if (seen[kk] || g.blocked[kk]) continue; seen[kk] = 1; q.push(kk); } }
    let ob: any = null; let bestD = 0, bx = 0, bz = 0;
    for (let z = -66; z <= 66; z += 3) for (let x = -66; x <= 66; x += 3) {
      const d = Math.hypot(x - px, z - pz); if (d < 30 || d > 70) continue; const c = this.sim.cellOf(x, z); if (!seen[c.j * n + c.i]) continue;
      if (this.sim.eco.canPlace(4, x, z, 1)) continue; if (d > bestD) { bestD = d; bx = x; bz = z; }
    }
    if (bestD > 0) { ob = this.sim.eco.placeBuilding(4, 1, bx, bz); for (let r = 0; r < 20 && ob; r += 2.5) if (this.sim.eco.placeBuilding(1, 1, ob.x + 10 + r, ob.z + 2)) break; }
    const ex = ob ? ob.x - 2 : 18, ez = ob ? ob.z + 8 : 20;
    for (let i = 0; i < 12; i++) { const [x, z] = this.freeNear(ex + (i % 4) * 1.6, ez + Math.floor(i / 4) * 1.6); this.addUnit((i % 3 === 0 ? 2 : 1) as UType, 1, x, z); }
  }
  /** Fyller på n slumpade enheter (bara för stresstest, deterministiskt frö). */
  stress(n: number) {
    let s = 12345; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    const mid = this.freeNear(2, 32); const cx = mid[0], cz = mid[1];
    const ids: number[] = [];
    for (let i = 0; i < n; i++) {
      const team = i & 1; const t = ([1, 1, 2, 3] as UType[])[(i >> 1) & 3];
      const [x, z] = this.freeNear(cx + (team ? 24 : -24) + (rnd() - 0.5) * 10, cz + (rnd() - 0.5) * 20);
      const id = this.addUnit(t, team, x, z); if (id >= 0) ids.push(id);
    }
    for (const id of ids) { /* mot varandra */ }
    const a = ids.filter(i => this.sim.team[i] === 0), b = ids.filter(i => this.sim.team[i] === 1);
    this.sim.command({ type: 'move', ids: a, x: cx + 2, z: cz }); this.sim.command({ type: 'move', ids: b, x: cx - 2, z: cz });
    return { cx, cz };
  }

  posOf(i: number) { const s = this.sim; if (i < 0 || i >= s.count) return null; return new THREE.Vector3(s.wx(i), heightAt(s.wx(i), s.wz(i)), s.wz(i)); }
  bldPos(bi: number) { const b = this.sim.eco.buildings[bi]; return b ? new THREE.Vector3(b.x, heightAt(b.x, b.z) + 1.5, b.z) : null; }
  visible(i: number) { return this.sim.combat.alive[i] === 1 && (this.sim.team[i] === 0 || this.sim.fog.at(0, this.sim.wx(i), this.sim.wz(i)) === 2); }

  // --- uppdatering
  update(dt: number, camDist: number) {
    this.acc += Math.min(dt, 0.25);
    let n = 0; const step = 1 / TICK_HZ;
    while (this.acc >= step && n < 6) { this.sim.step(); this.acc -= step; n++; }
    if (n === 6) this.acc = 0;
    const al = this.acc / step; const s = this.sim;
    this.crowd.lod = THREE.MathUtils.clamp(camDist / 42, 1, 1.7);
    const ev = this.sim.eco.events;
    for (const e of ev) {
      if (e.kind === 'shot' && e.text === 'r') { const f = this.posOf(e.unit!), t = e.node !== undefined ? this.posOf(e.node) : this.bldPos(e.bld!); if (f && t) this.cv.shot(f.setY(f.y + 1.1), t.setY(t.y + 0.9)); }
      if (e.kind === 'died') { const a = this.agents[e.unit!]; if (a) a.dying = true; this.selected.delete(e.unit!); this.selDirty = true; }
    }
    for (let i = 0; i < s.count; i++) {
      const a = this.agents[i]; if (!a) continue;
      const alive = s.combat.alive[i] === 1;
      const x = (s.px[i] + (s.x[i] - s.px[i]) * al) / FX, z = (s.pz[i] + (s.z[i] - s.pz[i]) * al) / FX;
      const seen = s.team[i] === 0 || s.fog.at(0, x, z) === 2;
      const target = alive && seen ? 1 : 0; a.vis = a.vis ?? 1; a.vis += (target - a.vis) * Math.min(1, dt * (alive ? 10 : 2.5)); a.sink = alive ? 0 : (1 - a.vis) * 0.5;
      const dx = s.x[i] - s.px[i], dz = s.z[i] - s.pz[i];
      const mv = dx * dx + dz * dz > 4;
      const fighting = alive && !mv && (s.combat.tgt[i] >= 0 || s.combat.tgtB[i] >= 0);
      a.x = x; a.z = z; const jb = this.sim.eco.job[i]; a.mode = !alive ? 'idle' : mv ? 'walk' : fighting ? 'fight' : (jb === 2 || jb === 5 ? 'work' : 'idle'); a.speed = Math.max(0.8, Math.hypot(dx, dz) / FX * TICK_HZ);
      if (mv) a.targetYaw = Math.atan2(dx, dz); else if (fighting) a.targetYaw = s.combat.face[i] / 1000;
    }
    this.crowd.update(dt);
    this.ecoV.update(dt);
    ev.length = 0;
    this.fogV.update(); this.cv.update(dt, this.crowd.lod);
    this.updateMarkers(dt);
    this.drawMini();
    if (this.selDirty) { this.ecoV.refresh(true); this.selDirty = false; }
  }
  private updateMarkers(dt: number) {
    const s = this.sim; let nd = 0, nr = 0; const col = this.discs.userData.col as THREE.Color[];
    const al = this.acc * TICK_HZ;
    for (let i = 0; i < s.count; i++) {
      if (!this.visible(i)) continue;
      const x = (s.px[i] + (s.x[i] - s.px[i]) * al) / FX, z = (s.pz[i] + (s.z[i] - s.pz[i]) * al) / FX;
      const y = heightAt(x, z) + 0.06; const big = i === 0 && false ? 1 : (s.type[i] === 4 ? 1.35 : 1) * this.crowd.lod;
      this.d.position.set(x, y, z); this.d.scale.setScalar(big); this.d.rotation.set(0, 0, 0); this.d.updateMatrix();
      this.discs.setMatrixAt(nd, this.d.matrix); this.discs.setColorAt(nd, col[s.team[i]]); nd++;
      if (this.selected.has(i)) { this.rings.setMatrixAt(nr++, this.d.matrix); }
    }
    this.discs.count = nd; this.rings.count = nr;
    this.discs.instanceMatrix.needsUpdate = true; if (this.discs.instanceColor) this.discs.instanceColor.needsUpdate = true; this.rings.instanceMatrix.needsUpdate = true;
    if (this.markerT < 1) {
      this.markerT += dt * 1.8; const k = this.markerT; this.marker.scale.setScalar(0.6 + k * 1.1);
      (this.marker.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.95 * (1 - k)); this.marker.visible = k < 1;
    }
  }

  // --- markering och kommandon
  private screenOf(i: number, out: { x: number; y: number }) {
    const s = this.sim; this.tmp.set(s.wx(i), heightAt(s.wx(i), s.wz(i)) + 0.75 * this.crowd.lod, s.wz(i)).project(this.rc.cam);
    out.x = (this.tmp.x * 0.5 + 0.5) * innerWidth; out.y = (-this.tmp.y * 0.5 + 0.5) * innerHeight; return this.tmp.z < 1;
  }
  pick(px: number, py: number): number {
    let best = -1, bd = 1e9; const o = { x: 0, y: 0 }; const rad = 16 * Math.max(0.8, 40 / this.rc.dist * 0.8 + 0.2);
    for (let i = 0; i < this.sim.count; i++) { if (!this.visible(i) || !this.screenOf(i, o)) continue; const d = Math.hypot(o.x - px, o.y - py - 4); if (d < rad && d < bd) { bd = d; best = i; } }
    return best;
  }
  setSelection(ids: number[], add = false) {
    if (!add) this.selected.clear(); if (ids.length || !add) this.ecoV.selBld = -1;
    for (const i of ids) if (this.sim.team[i] === 0) this.selected.add(i);
    this.selDirty = true;
  }
  private boxSelect(x0: number, y0: number, x1: number, y1: number, add: boolean) {
    const lx = Math.min(x0, x1), hx = Math.max(x0, x1), ly = Math.min(y0, y1), hy = Math.max(y0, y1); const o = { x: 0, y: 0 }; const ids: number[] = [];
    for (let i = 0; i < this.sim.count; i++) { if (this.sim.team[i] !== 0 || !this.visible(i)) continue; if (!this.screenOf(i, o)) continue; if (o.x >= lx && o.x <= hx && o.y >= ly && o.y <= hy) ids.push(i); }
    this.setSelection(ids, add);
  }
  command(px: number, py: number) {
    if (!this.selected.size && this.ecoV.selBld < 0) return;
    const g = this.rc.groundAt(new THREE.Vector2((px / innerWidth) * 2 - 1, -(py / innerHeight) * 2 + 1)); if (!g) return;
    const soldiers = [...this.selected].filter(i => this.sim.type[i] !== 0 && this.sim.combat.alive[i]);
    if (soldiers.length) {
      const id = this.pick(px, py);
      if (id >= 0 && this.sim.team[id] !== 0) { this.sim.command({ type: 'attack', ids: soldiers, target: id }); this.flash(this.sim.wx(id), this.sim.wz(id)); return; }
      const bi = this.ecoV.buildingAt(px, py); const bb = bi >= 0 ? this.sim.eco.buildings[bi] : null;
      if (bb && bb.team !== 0 && !bb.dead && this.sim.fog.at(0, bb.x, bb.z) > 0) { this.sim.command({ type: 'attack', ids: soldiers, tbld: bi }); this.flash(bb.x, bb.z); return; }
    }
    if (this.ecoV.context(px, py, g.x, g.z)) return;
    this.moveTo(g.x, g.z);
  }
  flash(x: number, z: number) { this.marker.position.set(x, heightAt(x, z) + 0.1, z); this.markerT = 0; this.marker.visible = true; }
  moveTo(x: number, z: number) {
    if (!this.selected.size) return;
    this.sim.command({ type: 'move', ids: [...this.selected].sort((a, b) => a - b), x, z });
    this.marker.position.set(x, heightAt(x, z) + 0.1, z); this.markerT = 0; this.marker.visible = true;
  }
  private groupKey(n: number) { return 'g' + n; }
  private bind() {
    const c = this.canvas;
    c.addEventListener('mousedown', e => {
      if (e.button === 0) { if (this.ecoV.tryPlace()) return; this.down = { x: e.clientX, y: e.clientY, shift: e.shiftKey }; this.boxing = false; }
      else if (e.button === 2) { this.command(e.clientX, e.clientY); }
    });
    addEventListener('mousemove', e => {
      if (e.target === this.canvas) this.ecoV.hover(e.clientX, e.clientY);
      if (!this.down) return;
      if (!this.boxing && Math.hypot(e.clientX - this.down.x, e.clientY - this.down.y) > 6) this.boxing = true;
      if (this.boxing) {
        const b = this.box.style; b.display = 'block'; b.left = Math.min(this.down.x, e.clientX) + 'px'; b.top = Math.min(this.down.y, e.clientY) + 'px';
        b.width = Math.abs(e.clientX - this.down.x) + 'px'; b.height = Math.abs(e.clientY - this.down.y) + 'px';
      }
    });
    addEventListener('mouseup', e => {
      if (e.button === 0 && this.down) {
        const d = this.down; this.down = null; this.box.style.display = 'none';
        if (this.boxing) this.boxSelect(d.x, d.y, e.clientX, e.clientY, d.shift);
        else {
          const id = this.pick(e.clientX, e.clientY); const now = performance.now();
          if (id >= 0 && this.sim.team[id] === 0 && now - this.lastTap.t < 380 && this.lastTap.id >= 0 && this.sim.type[this.lastTap.id] === this.sim.type[id]) {
            const ids: number[] = []; const o = { x: 0, y: 0 };
            for (let i = 0; i < this.sim.count; i++) if (this.sim.team[i] === 0 && this.visible(i) && this.sim.type[i] === this.sim.type[id] && this.screenOf(i, o) && o.x > 0 && o.y > 0 && o.x < innerWidth && o.y < innerHeight) ids.push(i);
            this.setSelection(ids, d.shift);
          } else if (id >= 0) { if (d.shift && this.selected.has(id)) { this.selected.delete(id); this.selDirty = true; } else this.setSelection([id], d.shift); }
          else { const bi = d.shift ? -1 : this.ecoV.buildingAt(e.clientX, e.clientY); if (bi >= 0 && this.sim.eco.buildings[bi].team === 0) { this.setSelection([]); this.ecoV.selectBld(bi); } else if (!d.shift) this.setSelection([]); }
          this.lastTap = { t: now, id };
        }
        this.boxing = false;
      }
    });
    addEventListener('keydown', e => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      const m = /^Digit([1-9])$/.exec(e.code);
      if (m) {
        const n = +m[1];
        if (e.ctrlKey || e.metaKey) { this.groups[n] = [...this.selected]; e.preventDefault(); }
        else if (this.groups[n]?.length) {
          const now = performance.now(); const ids = this.groups[n].filter(i => i < this.sim.count);
          this.setSelection(ids, e.shiftKey);
          if (this.lastGroupKey === this.groupKey(n) && now - this.lastGroupT < 450) { const o = this.centre(ids); if (o) this.rc.moveTo(o.x, o.z); }
          this.lastGroupKey = this.groupKey(n); this.lastGroupT = now;
        }
      }
      if (e.code === 'KeyX' && this.selected.size) this.sim.command({ type: 'stop', ids: [...this.selected].sort((a, b) => a - b) });
      if (e.code === 'KeyA' && e.ctrlKey) { e.preventDefault(); this.boxSelect(0, 0, innerWidth, innerHeight, false); }
    });
    // minikarta
    const mm = (e: MouseEvent) => { const r = this.mini.getBoundingClientRect(); const u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height; return { x: (u - 0.5) * 2 * PLAY * 1.15, z: (v - 0.5) * 2 * PLAY * 1.15 }; };
    this.mini.addEventListener('mousedown', e => { e.preventDefault(); e.stopPropagation(); const p = mm(e); if (e.button === 2) this.moveTo(p.x, p.z); else { this.miniDrag = true; this.rc.moveTo(p.x, p.z); } });
    addEventListener('mousemove', e => { if (this.miniDrag) { const p = mm(e); this.rc.moveTo(p.x, p.z); } });
    addEventListener('mouseup', () => { this.miniDrag = false; });
    this.mini.addEventListener('contextmenu', e => e.preventDefault());
  }
  centre(ids: number[]) { if (!ids.length) return null; let x = 0, z = 0; for (const i of ids) { x += this.sim.wx(i); z += this.sim.wz(i); } return { x: x / ids.length, z: z / ids.length }; }

  // --- panel
  selSig() { const cnt = [0, 0, 0, 0, 0]; for (const i of this.selected) cnt[this.sim.type[i]]++; return cnt; }
  renderUnitPanel(el: HTMLElement, extra: string) {
    const cnt = this.selSig();
    if (!this.selected.size) { el.innerHTML = '<div class="empty">Dra en ruta eller klicka på dina enheter eller byggnader. Högerklick flyttar, samlar eller hjälper till att bygga.</div>'; return; }
    let h = `<div class="tot">${this.selected.size} markerade</div><div class="chips">`;
    for (let t = 0; t < 5; t++) if (cnt[t]) h += `<span class="chip t${t}">${cnt[t]} ${NAMES[t]}</span>`;
    h += '</div>' + extra; el.innerHTML = h;
  }

  // --- minikarta
  private buildMiniBase() {
    const S = 180, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d')!; const img = g.createImageData(S, S); const R = PLAY * 1.15;
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const x = (i / S - 0.5) * 2 * R, z = (j / S - 0.5) * 2 * R; const h = heightAt(x, z); let r: number, gg: number, b: number;
      if (h < 0.15) { const d = Math.min(1, -h / 3); r = 34 - 14 * d; gg = 96 - 30 * d; b = 120 - 25 * d; }
      else if (inPond(x, z, -3.5)) { r = 40; gg = 100; b = 118; }
      else { const k = Math.min(1, (h - 0.5) / 12); r = 128 + 70 * k; gg = 140 + 20 * k - 30 * k * k; b = 78 + 90 * k; const sh = (heightAt(x - 1.5, z - 1.5) - heightAt(x + 1.5, z + 1.5)) * 10; r += sh; gg += sh; b += sh; }
      const o = (j * S + i) * 4; img.data[o] = r; img.data[o + 1] = gg; img.data[o + 2] = b; img.data[o + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    // byggnader
    g.fillStyle = '#3a2a1a'; for (const id of ['hearth', 'house1', 'house2', 'house3', 'house4', 'house5', 'store', 'barracks', 'tower']) { const p = place(id); const r = id === 'hearth' ? 3.4 : 2.2; g.fillRect((p.x / R / 2 + 0.5) * S - r, (p.z / R / 2 + 0.5) * S - r, r * 2, r * 2); }
    return c;
  }
  private miniFog?: HTMLCanvasElement; private miniFogVer = -1;
  private drawMiniFog(g: CanvasRenderingContext2D, S: number, R: number) {
    const f = this.sim.fog; if (!this.miniFog) { this.miniFog = document.createElement('canvas'); this.miniFog.width = this.miniFog.height = f.n; }
    if (f.version !== this.miniFogVer) { this.miniFogVer = f.version; const c = this.miniFog.getContext('2d')!; const im = c.createImageData(f.n, f.n); const st = f.state[0]; for (let k = 0; k < st.length; k++) { im.data[k * 4] = 4; im.data[k * 4 + 1] = 6; im.data[k * 4 + 2] = 10; im.data[k * 4 + 3] = st[k] === 0 ? 235 : st[k] === 1 ? 110 : 0; } c.putImageData(im, 0, 0); }
    // dimmans rutnät täcker -80..80, minikartan -R..R
    const k = S / (2 * R); g.imageSmoothingEnabled = true; g.drawImage(this.miniFog, (f.n ? (-80 + R) * k : 0), (-80 + R) * k, f.n * k, f.n * k);
  }
  private drawMini() {
    const g = this.mini.getContext('2d')!; const S = this.mini.width; const R = PLAY * 1.15; g.clearRect(0, 0, S, S); g.drawImage(this.miniBase, 0, 0, S, S);
    const u = (v: number) => (v / R / 2 + 0.5) * S; const s = this.sim;
    for (let i = 0; i < s.count; i++) { if (!this.visible(i)) continue; g.fillStyle = s.team[i] ? '#e0452d' : '#3fa6e0'; const big = s.type[i] === 4 ? 3.4 : 2.6; g.fillRect(u(s.wx(i)) - big / 2, u(s.wz(i)) - big / 2, big, big); if (this.selected.has(i)) { g.strokeStyle = '#fff'; g.lineWidth = 1; g.strokeRect(u(s.wx(i)) - 2.4, u(s.wz(i)) - 2.4, 4.8, 4.8); } }
    for (const b of this.sim.eco.buildings) { if (b.kind === BK.field && b.id < 11) continue; g.fillStyle = b.team ? '#a0301f' : b.kind === BK.field ? '#c9ad4c' : '#3a2a1a'; if (!b.done) g.globalAlpha = 0.5; g.fillRect(u(b.x - b.hw * 0.7), u(b.z - b.hd * 0.7), Math.max(2, u(b.x + b.hw * 0.7) - u(b.x - b.hw * 0.7)), Math.max(2, u(b.z + b.hd * 0.7) - u(b.z + -b.hd * 0.7))); g.globalAlpha = 1; }
    this.drawMiniFog(g, S, R);
    // kamerans synfält
    g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); const pts: [number, number][] = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
    pts.forEach(([mx, my], k) => { const p = this.rc.groundAt(new THREE.Vector2(mx, my)); if (!p) return; const px = u(p.x), pz = u(p.z); if (k === 0) g.moveTo(px, pz); else g.lineTo(px, pz); });
    g.closePath(); g.stroke();
  }
}
