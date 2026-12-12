import * as THREE from 'three';
import { house, store, field, barracks, tower, camp, market, beacon, buildingMaterial } from './buildings';
import { Builder, mat, ico, cone } from './geom';
import { heightAt, FOOT } from './world';
import { RES, BK, BNAME, BCOST, BSIZE, BTIME, TRAINS, UCOST, UTIME, UNAMES, FOLK_BUILD, RNode } from './sim/eco';
import { FOLK } from './sim/combat';
import type { SimView } from './view';
import { sfx } from './audio';
import { VARIANT, MAXL, ROMAN } from './sim/skifte';

const UNAME = UNAMES;
const $ = (id: string) => document.getElementById(id)!;
const costTxt = (c: number[]) => c.map((v, k) => v ? `${v} ${RES[k]}` : '').filter(Boolean).join(' · ') || 'gratis';
const HOT: Record<string, number> = { KeyH: BK.house, KeyL: BK.store, KeyG: BK.field, KeyK: BK.barracks, KeyY: BK.tower, KeyB: BK.camp, KeyV: BK.market, KeyN: BK.beacon };

/** Ekonomins delar av bilden: byggnader som växer, fyndigheter, resursrad, byggmeny, träningsknappar. */
export class EcoView {
  meshes: (THREE.Object3D | null)[] = []; nStatic: number; selBld = -1; selVillage = -1; placing = 0; shiftKeep = false;
  private ghost: THREE.Mesh | null = null; private ghostGeo: Record<number, THREE.BufferGeometry> = {}; private ghostPos = { x: 0, z: 0, ok: false };
  private matA = buildingMaterial('A'); private matB = buildingMaterial('B'); private ray = new THREE.Raycaster(); private houseN = 3;
  private berries: THREE.InstancedMesh; private ores: THREE.InstancedMesh; private groves: THREE.InstancedMesh; private groveIdx = new Map<number, number>(); private reeds: THREE.InstancedMesh; private reedIdx = new Map<number, number>(); private oreN = 0; private berryIdx = new Map<number, number>(); private oreIdx = new Map<number, number>();
  private sig = ''; private sigT = 0; private lastNodeTip = -1; private toastT = 0; private mouse = { x: 0, y: 0 };
  private collapse = new Map<number, number>(); private statics: THREE.Object3D[]; private outline: THREE.LineLoop;
  constructor(private v: SimView, private scene: THREE.Scene, staticByName: Record<string, THREE.Object3D>, private hideProp: (k: string, i: number) => void) {
    const eco = v.sim.eco; this.nStatic = FOOT.length + 2;
    this.statics = FOOT.map(f => staticByName[f.id]); this.meshes = this.statics.slice();
    // bär på buskarna och malmkristaller på de stora stenarna
    const bg = new Builder(); for (let k = 0; k < 6; k++) { const a = k * 1.05; bg.add(ico(0.1, 1), mat(Math.cos(a) * 0.36, 0.55 + (k % 2) * 0.22, Math.sin(a) * 0.36), 0xffffff, {}); }
    const bgeo = bg.build();
    const nb = eco.nodes.filter(n => n.kind === 'bus').length, no = eco.nodes.filter(n => n.kind === 'ore').length;
    this.berries = new THREE.InstancedMesh(bgeo, new THREE.MeshStandardMaterial({ color: 0xc8283c, roughness: 0.5, emissive: 0x3a0610 }), Math.max(1, nb));
    const og = new Builder(); for (let k = 0; k < 5; k++) { const a = k * 1.3; og.add(cone(0.34, 1.3 + (k % 3) * 0.35, 5), mat(Math.cos(a) * 0.7, 0.2, Math.sin(a) * 0.7, 1, 1, 1, 0.15 * k, a, 0.2), 0xffffff, {}); }
    this.ores = new THREE.InstancedMesh(og.build(), new THREE.MeshStandardMaterial({ color: 0x4fd1b0, roughness: 0.3, metalness: 0.2, emissive: 0x0c4a3c, flatShading: true }), no + 6 * MAXL);
    const rg = new Builder(); for (let k = 0; k < 7; k++) { const a = k * 0.9; rg.add(cone(0.07, 1.5 + (k % 3) * 0.4, 4), mat(Math.cos(a) * 0.4, 0.7, Math.sin(a) * 0.4, 1, 1, 1, 0.12 * (k % 3 - 1), a, 0.1), 0xffffff, {}); }
    this.reeds = new THREE.InstancedMesh(rg.build(), new THREE.MeshStandardMaterial({ color: 0x8cc05a, roughness: 0.8, flatShading: true }), 14 * MAXL); this.reeds.count = 0; this.reeds.frustumCulled = false; this.reeds.castShadow = true; scene.add(this.reeds);
    const gg = new Builder(); for (let k = 0; k < 4; k++) { const a = k * 1.6; gg.add(cone(0.9, 2.6 - (k % 2) * 0.5, 7), mat(Math.cos(a) * 0.9, 0.2, Math.sin(a) * 0.9), 0xffffff, {}); }
    this.groves = new THREE.InstancedMesh(gg.build(), new THREE.MeshStandardMaterial({ color: 0x3f7f3a, roughness: 0.9, flatShading: true }), 10 * MAXL); this.groves.count = 0; this.groves.frustumCulled = false; this.groves.castShadow = true; scene.add(this.groves);
    const d = new THREE.Object3D(); let bi = 0, oi = 0;
    eco.nodes.forEach((n, k) => {
      if (n.kind === 'bus') { d.position.set(n.x, heightAt(n.x, n.z), n.z); d.scale.setScalar(1.15); d.rotation.set(0, k, 0); d.updateMatrix(); this.berries.setMatrixAt(bi, d.matrix); this.berryIdx.set(k, bi++); }
      else if (n.kind === 'ore') { d.position.set(n.x, heightAt(n.x, n.z) + 0.1, n.z); d.scale.setScalar(Math.max(0.8, n.reach * 0.3)); d.rotation.set(0, k * 2, 0); d.updateMatrix(); this.ores.setMatrixAt(oi, d.matrix); this.oreIdx.set(k, oi++); }
    });
    this.oreN = oi; this.berries.count = bi; this.ores.count = oi; for (const m of [this.berries, this.ores]) { m.frustumCulled = false; m.castShadow = true; m.instanceMatrix.needsUpdate = true; scene.add(m); }
    this.outline = new THREE.LineLoop(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(12), 3)), new THREE.LineBasicMaterial({ color: 0xf0d27a, depthTest: false, transparent: true }));
    this.outline.renderOrder = 9; this.outline.frustumCulled = false; this.outline.visible = false; scene.add(this.outline);
    this.bindUI(); this.bindSkifte();
  }

  private geoFor(kind: number, k = 0) {
    if (kind === BK.house) return house(k, 'A'); if (kind === BK.store) return store(); if (kind === BK.field) return field(k); if (kind === BK.tower) return tower('A'); if (kind === BK.camp) return camp(); if (kind === BK.market) return market(); if (kind === BK.beacon) return beacon(); return barracks('A');
  }
  private groundH(x: number, z: number, hw: number, hd: number) { return Math.max(heightAt(x, z), heightAt(x - hw, z - hd), heightAt(x + hw, z - hd), heightAt(x - hw, z + hd), heightAt(x + hw, z + hd)); }

  update(dt: number) {
    const eco = this.v.sim.eco;
    // nya byggnader och byggnadsframsteg
    for (const b of eco.buildings) {
      if (b.id < this.nStatic) continue;
      let m = this.meshes[b.id];
      if (!m) {
        const g = this.geoFor(b.kind, this.houseN++ % 5 + (b.id % 5)); const mesh = new THREE.Mesh(g, b.team ? this.matB : this.matA); mesh.castShadow = true; mesh.receiveShadow = true;
        mesh.position.set(b.x, this.groundH(b.x, b.z, b.hw, b.hd) - (b.kind === BK.field ? 0.02 : 0.1), b.z); if (b.kind === BK.field) mesh.scale.set(0.62, 1, 0.62);
        this.scene.add(mesh); this.meshes[b.id] = m = mesh;
      }
      if (b.dead) continue; const f = b.done ? 1 : 0.12 + 0.88 * b.prog / b.total;
      if (b.kind !== BK.field) m.scale.y = f; else m.scale.y = 0.2 + 0.8 * f;
    }
    for (const b of eco.buildings) {
      const m = this.meshes[b.id]; if (!m) continue;
      if (b.dead) { const t = (this.collapse.get(b.id) ?? 0) + dt; this.collapse.set(b.id, t); m.scale.y = Math.max(0.01, 1 - t * 1.3); m.visible = t < 0.9; }
      else if (b.team !== 0) m.visible = this.v.sim.fog.at(0, b.x, b.z) > 0;
    }
    // sluttömda fyndigheter
    for (const e of eco.events.splice(0)) {
      if (e.kind === 'msg') this.toast(e.text!);
      else if (e.kind === 'node') this.addNode(e.node!);
      else if (e.kind === 'shift') this.shiftEvent(e);
      else if (e.kind === 'depleted') { const n = eco.nodes[e.node!]; this.nodeGone(e.node!, n); }
      else if (e.kind === 'built') { const b = eco.buildings[e.bld!]; if (b.team === 0 && b.id >= this.nStatic) { this.toast(BNAME[b.kind] + ' klar'); sfx.build(); } }
    }
    this.growGroves(dt);
    this.toastT -= dt; if (this.toastT < 0) $('toast').style.opacity = '0';
    this.sigT -= dt;
    this.updateGhost();
    const sb = this.selBld >= 0 ? eco.buildings[this.selBld] : null; this.outline.visible = !!sb;
    if (sb) {
      const pos = (this.outline.geometry.attributes.position as THREE.BufferAttribute); const m = 0.5;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sz], k) => { const lx = sx * (sb.hw + m), lz = sz * (sb.hd + m) + sb.cz; const x = sb.x + lx * sb.c + lz * sb.s, z = sb.z - lx * sb.s + lz * sb.c; pos.setXYZ(k, x, heightAt(x, z) + 0.25, z); });
      pos.needsUpdate = true;
    }
    this.refresh(false);
  }
  restoreNodes(initial: number) {
    this.v.sim.eco.nodes.forEach((nd, k) => {
      if (k >= initial && nd.alive) this.addNode(k);
      if (k < initial && !nd.alive) this.nodeGone(k, nd);
    });
    for (const b of this.v.sim.eco.buildings) if (b.dead) this.collapse.set(b.id, 1);
  }
  private nodeGone(k: number, n: RNode) {
    this.growing.delete(k);
    if (n.kind === 'reed') {
      const i = this.reedIdx.get(k);
      if (i !== undefined) { this.reeds.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); this.reeds.instanceMatrix.needsUpdate = true; }
    }
    else if (n.kind === 'bus') { this.hideProp('bus', n.idx); const i = this.berryIdx.get(k); if (i !== undefined) { this.berries.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); this.berries.instanceMatrix.needsUpdate = true; } }
    else if (n.kind === 'ore') { const i = this.oreIdx.get(k); if (i !== undefined) { this.ores.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); this.ores.instanceMatrix.needsUpdate = true; } }
    else if (n.kind === 'sapl') { const i = this.groveIdx.get(k); if (i !== undefined) { this.groves.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); this.groves.instanceMatrix.needsUpdate = true; } }
    else if (n.kind !== 'field' && n.idx >= 0) this.hideProp(n.kind, n.idx);
  }
  private growing = new Map<number, number>();
  private growGroves(dt: number) {
    if (!this.growing.size) return; const d = new THREE.Object3D();
    for (const [k, t] of this.growing) { const n = this.v.sim.eco.nodes[k]; const nt = Math.min(1, t + dt / 6); d.position.set(n.x, heightAt(n.x, n.z), n.z); d.rotation.set(0, k, 0); d.scale.setScalar(0.1 + nt * 1.05); d.updateMatrix(); this.groves.setMatrixAt(this.groveIdx.get(k)!, d.matrix); if (nt >= 1) this.growing.delete(k); else this.growing.set(k, nt); }
    this.groves.instanceMatrix.needsUpdate = true;
  }
  private addNode(k: number) {
    const n = this.v.sim.eco.nodes[k]; const d = new THREE.Object3D(); d.position.set(n.x, (n.kind === 'ore' ? heightAt(n.x, n.z) + 0.1 : heightAt(n.x, n.z) + 0.05), n.z); d.rotation.set(0, k * 2, 0);
    if (n.kind === 'ore') { d.scale.setScalar(1.1); d.updateMatrix(); this.ores.setMatrixAt(this.oreN, d.matrix); this.oreIdx.set(k, this.oreN++); this.ores.count = this.oreN; this.ores.instanceMatrix.needsUpdate = true; }
    else if (n.kind === 'sapl') { d.scale.setScalar(0.1); d.position.y = heightAt(n.x, n.z); d.updateMatrix(); const i = this.groves.count++; this.groves.setMatrixAt(i, d.matrix); this.groveIdx.set(k, i); this.growing.set(k, 0); }
    else if (n.kind === 'reed') { d.scale.setScalar(1.2); d.updateMatrix(); const i = this.reeds.count++; this.reeds.setMatrixAt(i, d.matrix); this.reedIdx.set(k, i); this.reeds.instanceMatrix.needsUpdate = true; }
  }
  private shiftEvent(e: { text?: string; node?: number; bld?: number; unit?: number }) {
    const sk = this.v.sim.skifte; const nm = VARIANT[e.node ?? 0];
    if (e.text === 'warn') sfx.horn(); if (e.text === 'done') { sfx.shift(); this.v.shiftShow(e.node ?? 0); }
    if (e.text === 'warn' && sk.revealed(0)) this.toast(`Skifte ${ROMAN[e.bld ?? 0]} nalkas: ${nm}`);
    else if (e.text === 'done') { this.toast(`Skiftet kom: ${nm}. Kartan har ändrats`); }
    else if (e.text === 'follow' && e.unit === 0) this.toast('Du har lärt dig Skiftet');
    void sk;
  }
  private skHud() {
    const sim = this.v.sim, sk = sim.skifte, eco = sim.eco; const btn = $('skbtn'), ban = $('skban'), pop = $('skpop');
    const science = $('science'), points = sim.research.available(0);
    science.hidden = !this.v.started || !sk.level[0] || sim.winner >= 0;
    science.textContent = points ? 'Forskning +' + points : 'Forskning';
    if (sim.winner >= 0) $('tracks').hidden = true;
    const cost = sk.cost(0); const fmt = (c: number[]) => ['Mat', 'Virke', 'Malm'].map((n, i) => c[i] ? `${c[i]} ${n}` : '').filter(Boolean).join(' + ');
    const lead = sk.level[0] === sk.stage && !sk.pending && sk.stage < MAXL; const fol = sk.level[0] < sk.stage && sk.follow[0] < 0;
    const early = sk.pending && sim.folk[0] !== 1 && sk.pending.team !== 0 && sk.pending.at - sim.tick > 600;
    if (sk.pending && early) { ban.style.display = 'block'; ban.innerHTML = '<b>Något rör sig i världen</b><br><small>Stäppvandrarna hade sett det komma. Du får veta mer om en stund.</small>'; }
    else if (sk.pending) { const sec = Math.max(0, Math.ceil((sk.pending.at - sim.tick) / 20)); ban.style.display = 'block'; ban.innerHTML = `<b>Skiftet kommer: ${VARIANT[sk.pending.variant]}</b> om ${sec} s<br><small>${sk.pending.variant === 2 ? 'Storm: skogen rycks upp och nya lundar växer.' : sk.pending.variant ? 'Havet drar sig tillbaka. Strandnära byggnader står kvar, ny malm visar sig.' : 'Havet stiger. Byggnader nära stranden rasar, ny vass växer på vattnet.'}</small>`; }
    else if (sk.follow[0] >= 0) { ban.style.display = 'block'; ban.textContent = `Du lär dig Skiftet: ${Math.max(0, Math.ceil((sk.follow[0] - sim.tick) / 20))} s`; }
    else ban.style.display = 'none';
    if (sk.pending?.variant === 0 && !early) {
      const risks = eco.buildings.filter(b => !b.dead && b.team === 0 && sk.threatened(0, b.x, b.z));
      ban.innerHTML += '<br>Hotade byggnader på minikartan · ' + risks.length;
    }
    if (ban.style.display === 'block') pop.style.display = 'none';
    btn.style.display = sk.level[0] >= MAXL || (!lead && !fol && sk.follow[0] < 0 && !sk.pending) || sim.winner >= 0 ? 'none' : 'inline-block';
    if (!cost) {btn.style.display='none'; pop.style.display='none'; return;}
    if (lead) { btn.textContent = `Skifte ${ROMAN[sk.stage]}`; btn.title = cost ? fmt(cost) : ''; btn.classList.add('go'); }
    else if (fol) { const left = Math.max(0, Math.ceil((1800 - (sim.tick - sk.lastDone)) / 20)); btn.textContent = left > 0 ? `Eftersken: halv kostnad ${left} s` : 'Lär Skiftet'; btn.title = cost ? fmt(cost) : ''; btn.classList.toggle('go', left > 0); }
    else btn.style.display = 'none';
    if (!lead && !fol) pop.style.display = 'none';
    void eco;
  }
  private bindSkifte() {
    const pop = $('skpop');
    $('skbtn').addEventListener('click', () => {
      $('tracks').hidden = true;
      const sim = this.v.sim, sk = sim.skifte;
      if (sk.level[0] < sk.stage) { sim.command({ type: 'shift', ids: [], kind: 0, team: 0 }); return; }
      const c = sk.cost(0); if (!c) return; const ok = [0, 1, 2].every(k => sim.eco.res[k] >= c[k]);
      const one = (v: number, t: string, d: string) => `<button data-v="${v}" class="${ok ? '' : 'no'}"><b>${t}</b>${d}<br><small>${['Mat', 'Virke', 'Malm'].map((n, i) => c[i] ? c[i] + ' ' + n : '').filter(Boolean).join(' + ')}</small></button>`;
      const storm = sim.folk[0] === 3 ? one(2, 'Storm', 'Havsvandrarnas eget Skifte: en del av skogen rycks upp, nya lundar växer på öppna platser. Havet står still.') : '';
      const risks = sim.eco.buildings.filter(b => !b.dead && b.team === 0 && sk.threatened(0, b.x, b.z));
      pop.innerHTML = one(0, 'Vått · ' + risks.length + (risks.length === 1 ? ' hotad byggnad' : ' hotade byggnader'), 'Havet stiger. Låga byggnader rasar, bärbuskar och malm i lågland försvinner. Ny vass ger Mat. Nya vägar stängs.') + one(1, 'Torrt', 'Havet sjunker. Nya passager öppnas, ny malm i den torra botten, en del bärbuskar vissnar.') + storm;
      pop.style.display = pop.style.display === 'flex' ? 'none' : 'flex';
      pop.onmouseleave = () => { this.v.preview = -1; };
      pop.querySelectorAll('button').forEach(b => {
        b.onmouseenter = b.onfocus = () => { this.v.preview = Number(b.dataset.v); };
      });
      pop.querySelectorAll('button').forEach(b => (b as HTMLElement).onclick = () => { if (!ok) { this.toast('För lite resurser'); return; } sim.command({ type: 'shift', ids: [], kind: parseInt((b as HTMLElement).dataset.v!, 10), team: 0 }); pop.style.display = 'none'; });
    });
  }
  toast(t: string) { if (/^(För lite|Här går det inte)/.test(t)) sfx.err(); const el = $('toast'); el.textContent = t; el.style.opacity = '1'; this.toastT = 2.6; }

  // --- plockning
  nodeAt(px: number, py: number, maxPx = 30): number {
    const eco = this.v.sim.eco; const v = new THREE.Vector3(); let best = -1, bd = maxPx;
    for (let k = 0; k < eco.nodes.length; k++) {
      const n = eco.nodes[k]; if (!n.alive) continue;
      const hgt = n.kind === 'field' ? 0.2 : n.type === 1 ? 1.6 : n.type === 2 ? 0.9 : 0.5;
      v.set(n.x, heightAt(n.x, n.z) + hgt, n.z).project(this.v.rc.cam); if (v.z > 1) continue;
      const d = Math.hypot((v.x * 0.5 + 0.5) * innerWidth - px, (-v.y * 0.5 + 0.5) * innerHeight - py); if (d < bd) { bd = d; best = k; }
    }
    return best;
  }
  buildingAt(px: number, py: number): number {
    const eco = this.v.sim.eco; this.ray.setFromCamera(new THREE.Vector2((px / innerWidth) * 2 - 1, -(py / innerHeight) * 2 + 1), this.v.rc.cam);
    let best = -1, bd = 1e9;
    for (const b of eco.buildings) { const m = this.meshes[b.id]; if (!m || b.kind === BK.field && false) continue; if (b.kind === BK.tower) continue; const h = this.ray.intersectObject(m, false); if (h.length && h[0].distance < bd) { bd = h[0].distance; best = b.id; } }
    return best;
  }
  selectBld(i: number) { this.selBld = i; this.selVillage = -1; this.refresh(true); }
  selectVillage(i: number) { this.selVillage = i; this.selBld = -1; this.refresh(true); }

  // --- placering
  startPlace(kind: number) {
    this.v.amoveMode = false; this.cancelPlace(); const ws = [...this.v.selected].filter(i => this.v.sim.type[i] === 0); if (!ws.length) return;
    this.placing = kind; const g = new THREE.Mesh(this.geoFor(kind, 1), new THREE.MeshBasicMaterial({ color: 0x66ff88, transparent: true, opacity: 0.45, depthWrite: false }));
    if (kind === BK.field) g.scale.set(0.62, 1, 0.62);
    g.renderOrder = 6; this.scene.add(g); this.ghost = g; this.v.canvas.style.cursor = 'copy';
  }
  cancelPlace() { if (this.ghost) { this.scene.remove(this.ghost); (this.ghost.material as THREE.Material).dispose(); this.ghost = null; } this.placing = 0; this.v.canvas.style.cursor = ''; }
  private updateGhost() {
    if (!this.ghost) return; const g = this.v.rc.groundAt(new THREE.Vector2((this.mouse.x / innerWidth) * 2 - 1, -(this.mouse.y / innerHeight) * 2 + 1)); if (!g) return;
    const [hw, hd] = BSIZE[this.placing]; const x = Math.round(g.x * 2) / 2, z = Math.round(g.z * 2) / 2;
    const why = this.v.sim.eco.canPlace(this.placing, x, z, 0); this.ghostPos = { x, z, ok: !why };
    this.ghost.position.set(x, this.groundH(x, z, hw, hd) + 0.05, z); (this.ghost.material as THREE.MeshBasicMaterial).color.setHex(why ? 0xff5544 : 0x66ff88);
  }
  tryPlace(): boolean {
    if (!this.placing) return false;
    if (!this.ghostPos.ok) { this.toast(this.v.sim.eco.canPlace(this.placing, this.ghostPos.x, this.ghostPos.z, 0) ?? 'Välj en plats på marken'); return true; }
    const ws = [...this.v.selected].filter(i => this.v.sim.type[i] === 0).sort((a, b) => a - b);
    this.v.sim.command({ type: 'build', ids: ws, kind: this.placing, x: this.ghostPos.x, z: this.ghostPos.z });
    if (!this.shiftKeep) this.cancelPlace(); return true;
  }

  // --- högerklick
  /** Returnerar true om kommandot togs hand om. */
  context(px: number, py: number, gx: number, gz: number, append = false): boolean {
    const v = this.v, sim = v.sim; const sel = [...v.selected];
    if (this.placing) { this.cancelPlace(); return true; }
    if (!sel.length && this.selBld >= 0) {
      const b = sim.eco.buildings[this.selBld]; if (!b || !sim.eco.trainable(b).length) return true;
      const nk = this.nodeAt(px, py); sim.command({ type: 'rally', ids: [], bld: b.id, x: gx, z: gz, node: nk }); v.flash(nk >= 0 ? sim.eco.nodes[nk].x : gx, nk >= 0 ? sim.eco.nodes[nk].z : gz); return true;
    }
    const workers = sel.filter(i => sim.type[i] === 0); if (!workers.length) return false;
    const bi = this.buildingAt(px, py);
    if (bi >= 0) { const b = sim.eco.buildings[bi]; if (b.team === 0 && !b.done) { sim.command({ type: 'assist', append, ids: workers, bld: bi }); const others = sel.filter(i => sim.type[i] !== 0); if (others.length) sim.command({ type: 'move', append, ids: others, x: gx, z: gz }); return true; } }
    const nk = this.nodeAt(px, py);
    if (nk >= 0) { sim.command({ type: 'gather', append, ids: workers, node: nk }); const n = sim.eco.nodes[nk]; v.flash(n.x, n.z); const others = sel.filter(i => sim.type[i] !== 0); if (others.length) sim.command({ type: 'move', append, ids: others, x: gx, z: gz }); return true; }
    return false;
  }
  hover(px: number, py: number) {
    this.mouse.x = px; this.mouse.y = py; const tip = $('tip');
    if (this.v.amoveMode) { tip.style.display = 'none'; this.v.canvas.style.cursor = 'crosshair'; return; }
    if (this.placing) { tip.style.display = 'none'; return; }
    const k = this.nodeAt(px, py, 24);
    if (k < 0) { tip.style.display = 'none'; this.v.canvas.style.cursor = ''; return; }
    const n = this.v.sim.eco.nodes[k]; const nm = n.kind === 'sapl' ? 'Ny lund' : n.kind === 'reed' ? 'Vass' : n.kind === 'bus' ? 'Bärbuske' : n.kind === 'ore' ? 'Malmåder' : n.kind === 'field' ? 'Åker' : 'Träd';
    tip.style.display = 'block'; tip.style.left = px + 14 + 'px'; tip.style.top = py + 14 + 'px';
    tip.textContent = n.kind === 'field' ? nm : `${nm} · ${n.amt} ${RES[Math.min(2, n.type)]} kvar`;
    const canGather = [...this.v.selected].some(i => this.v.sim.type[i] === 0);
    if (canGather) tip.textContent += ' · Högerklicka för att samla';
    this.v.canvas.style.cursor = canGather ? 'pointer' : '';
  }

  // --- gränssnitt
  private bindUI() {
    addEventListener('keydown', e => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if (!this.v.started || this.v.paused || this.v.sim.winner >= 0) return;
      if (e.code in HOT && [...this.v.selected].some(i => this.v.sim.type[i] === 0)) { const k = HOT[e.code]; if (FOLK_BUILD[k] !== undefined && FOLK_BUILD[k] !== this.v.sim.folk[0]) this.toast('Det är inte ditt folks byggnad'); else this.startPlace(k); }
      if (e.code === 'KeyT' && this.selBld >= 0) { const b = this.v.sim.eco.buildings[this.selBld]; const t = this.v.sim.eco.trainable(b)[0]; if (t !== undefined) this.v.sim.command({ type: 'train', ids: [], bld: b.id, utype: t }); }
      if (e.code === 'Period') this.selectIdle();
      if (e.code === 'Comma') this.selectSoldiers(true);
      if (e.code === 'Slash' || e.code === 'Minus' || e.code === 'NumpadSubtract') this.selectSoldiers(false);
      this.shiftKeep = e.shiftKey;
    });
    addEventListener('keyup', e => { this.shiftKeep = e.shiftKey; });
    $('selpanel').addEventListener('click', e => {
      const t = (e.target as HTMLElement).closest('[data-a]') as HTMLElement | null; if (!t || (t as HTMLButtonElement).disabled) return;
      const a = t.dataset.a!, n = +t.dataset.n!;
      if (a === 'build') this.startPlace(n);
      else if (a === 'train') this.v.sim.command({ type: 'train', ids: [], bld: this.selBld, utype: n });
      else if (a === 'feed') this.v.sim.command({ type: 'feed', ids: [], kind: n });
      else if (a === 'trade') this.v.sim.command({ type: 'trade', ids: [], kind: n });
      else if (a === 'pack') this.v.sim.command({ type: 'pack', ids: [], tbld: this.selBld });
      else if (a === 'cancel') this.v.sim.command({ type: 'cancel', ids: [], bld: this.selBld, slot: n });
    });
    $('idle').addEventListener('click', () => this.selectIdle());
    $('idlesol').addEventListener('click', () => this.selectSoldiers(true));
    $('allsol').addEventListener('click', () => this.selectSoldiers(false));
  }
  /** Mina soldater; idle = bara de som står still utan order och utan mål. */
  soldiers(idle: boolean) {
    const s = this.v.sim, c = s.combat, out: number[] = [];
    for (let i = 0; i < s.count; i++) if (s.team[i] === 0 && c.alive[i] && s.type[i] !== 0 && (!idle || (s.ord[i] === 0 && c.tgt[i] < 0 && c.tgtB[i] < 0))) out.push(i);
    return out;
  }
  private solTap = { t: 0, idle: false };
  selectSoldiers(idle: boolean) {
    const ids = this.soldiers(idle); if (!ids.length) { this.toast(idle ? 'Inga lediga soldater' : 'Inga soldater'); return; }
    this.v.setSelection(ids); this.selBld = -1; const now = performance.now();
    // lediga soldater: kameran följer med direkt; alla soldater: tryck två gånger för att hoppa dit
    if (idle || (this.solTap.idle === idle && now - this.solTap.t < 450)) { const o = this.v.centre(ids); if (o) this.v.rc.moveTo(o.x, o.z); }
    this.solTap = { t: now, idle }; this.toast(`${ids.length} ${idle ? 'lediga soldater' : 'soldater'} valda. Högerklicka där de ska gå.`);
  }
  selectIdle() {
    const ids = this.v.sim.eco.idleWorkers(0); if (!ids.length) { this.toast('Inga lediga arbetare'); return; }
    this.v.setSelection(ids); this.selBld = -1; const o = this.v.centre(ids); if (o) this.v.rc.moveTo(o.x, o.z);
  }
  /** Bygger om panelen när något ändrats. */
  refresh(force: boolean) {
    const eco = this.v.sim.eco, sim = this.v.sim;
    const idle = eco.idleWorkers(0).length, pop = eco.pop(0, false), cap = eco.popCap(0);
    const rb = `<span class="r r0">${RES[0]} <b>${eco.res[0]}</b></span><span class="r r1">${RES[1]} <b>${eco.res[1]}</b></span><span class="r r2">${RES[2]} <b>${eco.res[2]}</b></span><span class="r rp ${pop >= cap ? 'full' : ''}">Folk <b>${pop}/${cap}</b></span>`;
    if (rb !== this._rb) { $('resvals').innerHTML = rb; this._rb = rb; }
    this.skHud(); const idl = $('idle'); idl.innerHTML = `Lediga arbetare ${idle} <kbd>.</kbd>`; idl.classList.toggle('on', idle > 0);
    const is = this.soldiers(true).length, as = this.soldiers(false).length; const se = $('idlesol'); se.innerHTML = `Lediga soldater ${is} <kbd>,</kbd>`; se.classList.toggle('on', is > 0); $('allsol').innerHTML = `Alla soldater ${as} <kbd>-</kbd>`;
    if (this.v.selected.size && this.selBld >= 0) this.selBld = -1;
    if (eco.buildings[this.selBld]?.dead) this.selBld = -1;
    const b = this.selBld >= 0 ? eco.buildings[this.selBld] : null;
    const hasW = [...this.v.selected].some(i => sim.type[i] === 0);
    const vl = sim.villages, sv = this.selVillage >= 0 ? vl.list[this.selVillage] : null;
    const sg = JSON.stringify([sv ? [sv.owner, sv.trust >> 2, eco.res[0] >= 60] : 0, vl.on ? vl.held(0) * 3 + vl.held(1) : 0, this.v.selSig(), this.selBld, b ? [b.prog * 20 / Math.max(1, b.total) | 0, b.queue, (b.timer / 20) | 0, b.done] : 0, hasW ? [eco.res[0] >> 4, eco.res[1] >> 3, eco.res[2] >> 3, this.placing] : 0, eco.res.slice(0, 3).map(r => r >= 0 ? 1 : 0), this.afford(b)]);
    if (!force && sg === this.sig) return; this.sig = sg;
    const el = $('selpanel');
    if (sv && !b) {
      const mine = sv.owner === 0, theirs = sv.owner === 1;
      el.innerHTML = `<div class="tot">${sv.name} (by)</div><div class="bar"><i style="width:${sv.trust | 0}%"></i></div><div class="sub">Trohet ${sv.trust | 0} %. ${mine ? 'Du försörjer byn: 20 Mat per minut.' : theirs ? 'Datorn försörjer byn. Plundra den med soldater för att skaka trohet.' : 'Ingen försörjer byn.'} Förbundsseger: håll tre byar med minst 50 % trohet i fem minuter.</div><div class="btns"><button data-a="feed" data-n="${this.selVillage}" ${mine || eco.res[0] >= 60 ? '' : 'class="no"'}>${mine ? 'Släpp byn' : 'Försörj byn <small>60 Mat + 20 Mat/min</small>'}</button></div>`; return;
    }
    if (b) {
      let h = `<div class="tot">${BNAME[b.kind]}${b.team ? ' (fiende)' : ''}</div>`;
      if (!b.done) h += `<div class="bar"><i style="width:${(100 * b.prog / b.total) | 0}%"></i></div><div class="sub">Byggs ${(100 * b.prog / b.total) | 0}%. Högerklicka med arbetare för att hjälpa till.</div>`;
      else {
        const opts = this.v.sim.eco.trainable(b);
        if (opts.length) {
          h += '<div class="btns">'; for (const u of opts) { const locked = u === 3 && !sim.skifte.level[0]; const ok = !locked && this.canAfford(UCOST[u]); h += `<button data-a="train" data-n="${u}" ${ok ? '' : 'class="no"'}>${UNAME[u]}<small>${locked ? 'Kräver Skifte I' : costTxt(UCOST[u]) + ' · ' + (UTIME[u] / 20) + ' s'}</small></button>`; } h += '</div>';
          if (b.queue.length) { h += '<div class="chips">'; b.queue.forEach((u, i) => { h += `<span class="chip" data-a="cancel" data-n="${i}" title="Avbryt">${UNAME[u]}${i === 0 ? ' ' + Math.ceil(b.timer / 20) + ' s' : ''} ✕</span>`; }); h += '</div>'; }
          h += '<div class="sub">Högerklicka för att välja samlingsplats. T tränar första enheten.</div>';
        } else if (b.kind === BK.house) h += '<div class="sub">Ger +'+ (8 + 2 * sim.research.levels[0][1]) +' i folkgräns.</div>'; else if (b.kind === BK.store) h += '<div class="sub">Arbetare lämnar virke och malm här.</div>'; else if (b.kind === BK.field) h += '<div class="sub">Högst 5 arbetare, tar aldrig slut.</div>';
        else if (b.kind === BK.tower) h += '<div class="sub">Skjuter mot fiender inom 12 meter.</div>';
      }
      if (b.done) h += this.folkExtra(b);
      el.innerHTML = h; return;
    }
    this.v.renderUnitPanel(el, hasW ? this.buildMenu() : '');
  }
  private _rb = '';
  private folkExtra(b: { kind: number; team: number }): string {
    let h = '';
    if (b.kind === BK.camp && b.team === 0) h += '<div class="btns"><button data-a="pack">Packa lägret <small>50 Virke tillbaka</small></button></div><div class="sub">+4 i folkgräns, arbetare lämnar här. Packa och bygg om där du behöver.</div>';
    if (b.kind === BK.market && b.team === 0) { h += '<div class="sub">Växla 100 mot 75 (25 % förlust). Hyrlingar kostar Malm och försvinner efter 5 min.</div><div class="btns">'; for (let f = 0; f < 3; f++) for (let t = 0; t < 3; t++) if (f !== t) h += `<button data-a="trade" data-n="${f * 3 + t}" ${this.v.sim.eco.res[f] >= 100 ? '' : 'class="no"'}>100 ${RES[f]} \u2192 75 ${RES[t]}</button>`; h += '</div>'; }
    return h;
  }
  private afford(b: any) { return [this.canAfford(BCOST[1]), this.canAfford(BCOST[2]), this.canAfford(BCOST[3]), this.canAfford(BCOST[4]), b ? UCOST.map((_, u) => this.canAfford(UCOST[u]) ? 1 : 0) : 0, [0, 1, 2].map(k => this.v.sim.eco.res[k] >= 100 ? 1 : 0)]; }
  private canAfford(c: number[]) { const r = this.v.sim.eco.res; return r[0] >= c[0] && r[1] >= c[1] && r[2] >= c[2]; }
  private buildMenu() {
    const items: [number, string][] = [[BK.house, 'H'], [BK.store, 'L'], [BK.field, 'G'], [BK.barracks, 'K']]; const fk = this.v.sim.folk[0]; items.push(fk === 0 ? [BK.tower, 'Y'] : fk === 1 ? [BK.camp, 'B'] : fk === 2 ? [BK.market, 'V'] : [BK.beacon, 'N']);
    return '<div class="btns build">' + items.map(([k, key]) => `<button data-a="build" data-n="${k}" ${this.canAfford(BCOST[k]) ? '' : 'class="no"'}>${BNAME[k]} <kbd>${key}</kbd><small>${costTxt(BCOST[k])} · ${BTIME[k] / 20} s</small></button>`).join('') + '</div>';
  }
}
