import * as THREE from 'three';
import { Sim, snapshot, restore, SAVE_VERSION, buildWorldGrid, SPEED, TICK_HZ, FX, UType } from './sim';
import { Crowd, UnitType, setTeamColors } from './units';
import { setBuildingColors } from './buildings';
import { VillageView } from './villageview';
import { RtsCamera } from './camera';
import { heightAt, place, inPond, PLAY } from './world';
import { HALF, MAP_SIZE } from './mapsize';
import { theme } from './theme';
import { EcoView } from './ecoview';
import { FogView, CombatView } from './combatview';
import { BK } from './sim/eco';
import { Ai, LEVELS, makeCfg } from './sim/ai';
import { sfx } from './audio';
import { FOLK } from './sim/combat';

import { UNAMES } from './sim/eco';
import { MISSIONS, setupMission, goalLine } from './sim/missions';
const NAMES = UNAMES;
const TNAME: UnitType[] = ['worker', 'holder', 'slinger', 'runner', 'chief', 'breaker', 'rider', 'hireling', 'stormer', 'guard', 'archer', 'bodyguard', 'wavebreaker'];
const $ = (id: string) => document.getElementById(id)!;

/** Kopplar den deterministiska simen till bilden: interpolering, markering, kommandon, minikarta. */
export class SimView {
  sim: Sim; crowd: Crowd; ecoV: EcoView; fogV: FogView; cv: CombatView; selected = new Set<number>(); groups: number[][] = []; agents: any[] = [];
  formation = 0; preview = -1;
  acc = 0; started = false; level = 1; private over = false; amoveMode = false; private lastGroupKey = ''; private lastGroupT = 0;
  private discs: THREE.InstancedMesh; private rings: THREE.InstancedMesh; private marker: THREE.Mesh; private markerT = 9;
  private box = $('selbox'); private down: { x: number; y: number; shift: boolean } | null = null; private boxing = false;
  private mini = $('mini') as HTMLCanvasElement; private miniBase: HTMLCanvasElement; private miniDrag = false;
  private tmp = new THREE.Vector3(); private d = new THREE.Object3D(); private lastTap = { t: 0, id: -1 };
  private selDirty = true;

  constructor(private scene: THREE.Scene, public rc: RtsCamera, public canvas: HTMLCanvasElement, staticB: Record<string, THREE.Object3D>, hideProp: (k: string, i: number) => void) {
    this.sim = new Sim(buildWorldGrid(), 1200); this.sim.setupMatch();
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
    this.syncAgents();
    this.ecoV = new EcoView(this, scene, staticB, hideProp); this.vv = new VillageView(this, scene);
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
    const id = this.sim.spawn(t, team, x, z); if (id < 0) return -1; this.syncAgents(); return id;
  }
  /** Skapar en figur för varje enhet i simen som saknar en (startenheter och nytränade). */
  syncAgents() {
    const s = this.sim;
    for (let i = this.agents.length; i < s.count; i++) {
      if (!s.combat.alive[i]) { this.agents[i] = null; continue; }
      const t = s.type[i], team = s.team[i];
      this.agents[i] = this.crowd.add({ type: TNAME[t], team: team ? 'B' : 'A', x: s.wx(i), z: s.wz(i), yaw: team ? Math.PI / 2 : -Math.PI / 2, mode: 'idle', speed: SPEED[t], loop: false, route: [] });
    }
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

  private saveT = 0; private tipsT = 0; private tipOff = false; private tutIdx = 0;
  save(auto = false) {
    if (!this.started || this.sim.winner >= 0) return false;
    try {
      const data = { v: SAVE_VERSION, map: MAP_SIZE, seed: (window as any).__seed,
        level: this.level, persona: this.persona, state: snapshot(this.sim) };
      localStorage.setItem(auto ? 'skiftet.auto5' : 'skiftet.manual5', JSON.stringify(data));
      return true;
    } catch { return false; }
  }
  static hasSave(auto = false) {
    try { return !!localStorage.getItem(auto ? 'skiftet.auto5' : 'skiftet.manual5'); }
    catch { return false; }
  }
  load(auto = false) {
    try {
      const raw = localStorage.getItem(auto ? 'skiftet.auto5' : 'skiftet.manual5');
      if (!raw) throw new Error('Ingen sparfil');
      const d = JSON.parse(raw);
      if (d.v !== SAVE_VERSION || !Number.isInteger(d.seed) || ![0, 1].includes(d.map)) throw new Error('Version');
      if (this.started || d.map !== MAP_SIZE || d.seed !== (window as any).__seed) {
        location.href = location.pathname + '?seed=' + d.seed + (d.map ? '&map=1' : '') + '&load=' + (auto ? 'auto' : 'manual');
        return;
      }
      const restored = restore(buildWorldGrid(), d.state);
      const initialNodes = this.sim.eco.nodes.length;
      this.sim = restored;
      this.level = d.level; this.persona = d.persona;
      this.folks = restored.folk.slice(); this.applyColors();
      this.camp = restored.scn?.idx ?? -1;
      this.league = restored.villages.on;
      if (this.league) this.vv.build();
      this.ecoV.restoreNodes(initialNodes);
      this.started = true; $('menu').style.display = 'none';
      this.ecoV.toast('Partiet laddat');
    } catch {
      $('saveError').textContent = 'Kunde inte läsa sparfilen. Prova den andra sparplatsen.';
    }
  }
  private tips() {
    const e = this.sim.eco, s = this.sim; const el = $('tip2'); if (this.tipOff || this.sim.winner >= 0) { el.style.display = 'none'; return; }
    const pop = e.pop(0, false), cap = e.popCap(0); let gathering = 0, soldiers = 0; for (let i = 0; i < s.count; i++) if (s.team[i] === 0 && s.combat.alive[i]) { if (s.type[i] === 0 && e.job[i] >= 1 && e.job[i] <= 3) gathering++; else if (s.type[i] !== 0) soldiers++; }
    const idle = e.idleWorkers(0).length; const hearth = e.buildings[0];
    if (s.scn && MISSIONS[s.scn.idx].goal==='harbor') {
      const port=s.harbor.ports[0]; el.style.display='block';
      $('showMe').hidden=false;
      $('showMe').onclick=()=>{if ($('harborPanel').hidden) $('harborToggle').click(); $('seePort').click();};
      $('tip2txt').textContent=port?.work===0?'Kajbygget pågår. Behåll 60 mat till Fyrön.':!port?.done[0]?'Öppna Hamn i resursraden. Bygg en kaj för att börja handla med Fyrön.':port.pledge!==2?'Välj Ge löfte och sedan Skicka hjälp i Hamn.':!port.done[2]&&!port.done[5]&&!port.done[6]?'Skydda hamnen med en vall, pålhus eller Flytta lager.':'Håll leden öppen. Försvara hamnen och lämna mat till färjan.';
      return;
    }
    const p = s.progress;
    type Step = [string, boolean, number?, string?];
    const steps: Step[] = [
      ['Markera en arbetare och högerklicka på ett träd eller en åker. Visa på kartan väljer en arbetare åt dig.', p.gathered, -1],
      ['Markera Hjärtat, tryck T och vänta tills din nya arbetare är klar.', p.trained[0] > 0, BK.hearth, '[data-a=train]'],
      ['Markera en arbetare. Tryck H och klicka på grön mark. Vänta tills huset är klart.', p.built[BK.house] > 0, -1, '[data-a=build][data-n="1"]'],
    ];
    if (this.camp === 0) steps.push(
      ['Markera en arbetare. Tryck L och bygg ett lager nära skogen.', p.built[BK.store] > 0, -1, '[data-a=build][data-n="2"]'],
      ['Träna fler arbetare vid Hjärtat med T tills du har 24 invånare. Skicka arbetare till åkrarna om maten tar slut.', pop >= 24, BK.hearth, '[data-a=train]']);
    else steps.push(
      ['Tryck K med en arbetare vald. Bygg en ny kasern för att kunna träna fler samtidigt.', p.built[BK.barracks] > 0, -1, '[data-a=build][data-n="4"]'],
      ['Markera kasernen och träna en soldat. Vänta tills den är klar.', p.trained[1] > 0, BK.barracks, '[data-a=train]'],
      ['Välj Alla soldater. Tryck C och klicka en bit från byn för anfallsmarsch.', p.marched, undefined, '#allsol'],
      ...(this.league ? [['Klicka på en neutral by och välj Försörj byn. Samla 60 mat först.', s.villages.list.some(v => v.owner === 0), -2, '[data-a=feed]'] as Step] : []),
      ['Välj ett Skifte. Håll pekaren över Vått eller Torrt för att se prognosen på minikartan. Vänta tills Skiftet är klart.', s.skifte.level[0] > 0, undefined, '#skbtn'],
      ['Välj din första forskningsinriktning. Varje nytt Skifte ger ytterligare ett val.', s.research.levels[0].some(n => n > 0), undefined, '#science']);
    while (this.tutIdx < steps.length && steps[this.tutIdx][1]) this.tutIdx++;
    document.querySelectorAll('.guide').forEach(n => n.classList.remove('guide'));
    const show = $('showMe');
    show.hidden = true;
    if (this.tutIdx < steps.length && (this.camp === 0 || s.tick < 20 * 60 * 25)) {
      const [text, , kind, selector] = steps[this.tutIdx];
      el.style.display = 'block';
      $('tip2txt').textContent = 'Steg ' + (this.tutIdx + 1) + ' av ' + steps.length + ' · ' + text;
      if (selector) document.querySelector(selector)?.classList.add('guide');
      show.hidden = kind === undefined;
      show.onclick = () => {
        if (kind === -1) {
          const i = s.team.findIndex((team, id) => !team && !!s.combat.alive[id] && !s.type[id] && e.job[id] < 4);
          if (i >= 0) { this.setSelection([i]); this.rc.moveTo(s.wx(i), s.wz(i)); }
        } else if (kind === -2) {
          const k = s.villages.list.findIndex(v => v.owner < 0);
          if (k >= 0) { const v = s.villages.list[k]; this.setSelection([]); this.ecoV.selectVillage(k); this.rc.moveTo(v.x, v.z); }
        } else {
          const b = e.buildings.find(b => b.team === 0 && b.kind === kind && b.done && !b.dead);
          if (b) { this.setSelection([]); this.ecoV.selectBld(b.id); this.rc.moveTo(b.x, b.z); }
        }
      };
      return;
    }
    let t = '';
    if (s.tick < 20 * 90 && !p.gathered) t = 'Markera arbetare (vänsterklick eller dra en ruta) och högerklicka på en bärbuske, ett träd eller en åker för att samla.';
    else if (idle > 0 && s.tick > 20 * 20) t = `${idle} arbetare står stilla. Tryck på Lediga arbetare uppe i mitten, eller punkt, och ge dem något att göra.`;
    else if (!p.trained[0]) t = 'Klicka på Hjärtat och träna fler arbetare, eller tryck T när Hjärtat är markerat.';
    else if (pop + 3 >= cap) t = 'Folkgränsen närmar sig. Markera arbetare och bygg ett Hus med H.';
    else if (!e.buildings.some(b => b.team === 0 && b.id >= 11 && b.kind === 2) && s.tick > 20 * 150) t = 'Bygg ett Lager (L) nära skogen eller åkrarna så att arbetarna går kortare.';
    else if (soldiers < 8 && s.tick > 20 * 120) t = 'Träna soldater i Kasernen. Hållare är starka mot Löpare, Kastare mot Hållare, Löpare mot Kastare.';
    else if (soldiers >= 10) t = 'Markera soldater och tryck C, sedan klicka, för anfallsmarsch. Datorns bas ligger långt bort. Förstör dess Hjärta och Kasern för att vinna.';
    if (!t || hearth.dead) { el.style.display = 'none'; return; } el.style.display = 'block'; $('tip2txt').textContent = t;
  }
  speed = 1;
  persona = 0; paused = false; camp = -1;
  static campDone(): number { try { return parseInt(localStorage.getItem('skiftet.camp') ?? '0', 10); } catch { return 0; } }
  vv: VillageView; folks = [0, 0]; league = false;
  /** Slår på Förbundsseger: byar placeras och byggs. */
  enableLeague() { this.league = true; this.sim.villages.on = true; this.sim.villages.setup(); this.vv.build(); }
  /** Folkfärger för enheter och byggnader; samma folk på båda sidor ger datorn en mörkare ton. */
  applyColors() {
    const a = FOLK[this.folks[0]].color; let b = FOLK[this.folks[1]].color; if (this.folks[0] === this.folks[1]) b = new THREE.Color(b).multiplyScalar(0.55).getHex();
    setTeamColors(a, b, this.crowd); setBuildingColors(a, b);
  }
  start(level: number, persona = 0, folk = 0, oppFolk = -1) {
    this.folks = [folk, oppFolk >= 0 ? oppFolk : (folk + 1 + ((window as any).__seed ?? 0)) % 4]; this.sim.folk = this.folks.slice(); this.applyColors();

    this.level = level; this.persona = persona; this.started = true; this.sim.ais.push(new Ai(this.sim, 1, makeCfg(level, persona)));
    $('menu').style.display = 'none'; this.ecoV.toast('Lycka till! Du är ' + FOLK[this.folks[0]].name + ', datorn är ' + makeCfg(level, persona).name + ' (' + FOLK[this.folks[1]].name + ')');
  }
  /** Startar ett kampanjuppdrag: samma uppställning varje gång, med inledning innan klockan går. */
  startMission(i: number, brief = true) {
    this.camp = i; const m = MISSIONS[i]; const cfg = setupMission(this.sim, i); this.level = m.level; this.persona = m.persona; this.folks = this.sim.folk.slice();
    if (m.league) { this.league = true; this.vv.build(); }
    this.applyColors(); this.sim.ais.push(new Ai(this.sim, 1, cfg)); this.started = true; $('menu').style.display = 'none';
    if (brief) {
      $('brieftitle').textContent = `Uppdrag ${i + 1} av ${MISSIONS.length}: ${m.name}`; $('briefbody').innerHTML = m.intro.map(t => `<p>${t}</p>`).join('') + `<p class="goal">Mål: ${m.goalText}</p><p class="sub">${m.tip}</p>`;
      $('brief').style.display = 'flex'; this.paused = true; $('briefgo').onclick = () => { $('brief').style.display = 'none'; this.paused = false; };
    }
  }
  private goalT = 0;
  private checkOver() {
    if (!this.over && this.sim.winner === 0 && this.camp >= 0 && MISSIONS[this.camp].goal !== 'harbor') { try { localStorage.setItem('skiftet.camp', String(Math.max(SimView.campDone(), this.camp + 1))); } catch { /* */ } }
    if (this.over || this.sim.winner < 0) return; this.over = true; if (this.sim.winner === 0) sfx.win(); else sfx.lose(); const w = this.sim.winner === 0; const cap = this.sim.reason === 'kapitulation'; const m = Math.floor(this.sim.endTick / 1200), sc = Math.floor((this.sim.endTick % 1200) / 20);
    $('overtitle').textContent = w ? 'Seger' : 'Nederlag'; $('overtitle').className = w ? 'win' : 'lose';
    const rs = this.sim.reason; const lead = rs === 'sjöhandel' ? 'Du höll löftet till Fyrön och tryggade leden' : rs === 'löftesbrott' ? 'Löftet till Fyrön bröts' : rs === 'hamnbas' ? 'Du förlorade Hjärtat' : rs === 'förbund' ? (w ? 'Byarna skrev under förbundet' : 'Datorn samlade byarna i ett förbund') : rs === 'överlevde' ? 'Du höll ut och Skiftet gick över' : rs === 'hövding' ? 'Hövdingen föll och riket föll med honom' : rs === 'handledning' ? 'Byn klarar vintern' : w ? (cap ? 'Datorn gav upp: Hjärtat föll och armén var slut' : 'Datorns bas föll') : (cap ? 'Du gav upp' : 'Din bas föll');
    $('overtxt').textContent = `${lead} efter ${m} min ${sc} s. Du besegrade ${this.sim.combat.kills[0]} fiender och förlorade ${this.sim.combat.kills[1]}.`;
    const nx = $('nextm'); nx.style.display = w && this.camp >= 0 && this.camp + 1 < MISSIONS.length ? 'inline-block' : 'none';
    $('over').style.display = 'flex';
  }

  // --- uppdatering
  update(dt: number, camDist: number) {
    this.syncAgents(); if (!this.started || this.paused || this.over) dt = 0;
    if (this.started && !this.over) {
      this.saveT += dt; this.tipsT += dt;
      if (this.saveT >= 30) {
        this.saveT = 0;
        if (!this.save(true)) this.ecoV.toast('Kunde inte autospara. Kontrollera ledigt utrymme.');
      }
      if (this.tipsT > 1) { this.tipsT = 0; this.tips(); }
    }
    this.acc += Math.min(dt, 0.25) * this.speed;
    let n = 0; const step = 1 / TICK_HZ;
    while (this.acc >= step && n < 20 && this.sim.winner < 0) { this.sim.step(); this.acc -= step; n++; }
    if (n === 20) this.acc = 0;
    const al = this.acc / step; const s = this.sim;
    this.crowd.lod = THREE.MathUtils.clamp(camDist / 42, 1, 1.7);
    const ev = this.sim.eco.events;
    for (const e of ev) {
      if (e.kind === 'shot') { const p = e.unit !== undefined ? this.posOf(e.unit) : null; if (p && p.distanceTo(this.rc.target) < 45) { if (e.text === 'r') sfx.shot(); else sfx.hit(); } }
      if (e.kind === 'destroyed') sfx.collapse();
      if (e.kind === 'shot' && e.text === 'r') { const f = this.posOf(e.unit!), t = e.node !== undefined ? this.posOf(e.node) : this.bldPos(e.bld!); if (f && t) this.cv.shot(f.setY(f.y + 1.1), t.setY(t.y + 0.9)); }
      if (e.kind === 'died') { if (this.visible(e.unit!)) sfx.die(); const a = this.agents[e.unit!]; if (a) a.dying = true; this.selected.delete(e.unit!); this.groups = this.groups.map(ids => ids.filter(id => id !== e.unit)); this.selDirty = true; }
    }
    for (let i = 0; i < s.count; i++) {
      const a = this.agents[i]; if (!a) continue;
      const alive = s.combat.alive[i] === 1;
      if (!alive && (a.vis ?? 1) < 0.02) {
        this.crowd.release(a); this.agents[i] = null; continue;
      }
      const x = (s.px[i] + (s.x[i] - s.px[i]) * al) / FX, z = (s.pz[i] + (s.z[i] - s.pz[i]) * al) / FX;
      const seen = s.team[i] === 0 || s.fog.at(0, x, z) === 2;
      const target = alive && seen ? 1 : 0; a.vis = a.vis ?? 1; a.vis += (target - a.vis) * Math.min(1, dt * (alive ? 10 : 2.5)); a.sink = alive ? 0 : (1 - a.vis) * 0.5;
      if(alive && s.harbor.bridge(x,z)) a.sink=heightAt(x,z)-Math.max(3, s.skifte.sea+.45);
      const dx = s.x[i] - s.px[i], dz = s.z[i] - s.pz[i];
      const mv = dx * dx + dz * dz > 4;
      const fighting = alive && !mv && (s.combat.tgt[i] >= 0 || s.combat.tgtB[i] >= 0);
      a.x = x; a.z = z; const jb = this.sim.eco.job[i]; a.mode = !alive ? 'idle' : mv ? 'walk' : fighting ? 'fight' : (jb === 2 || jb === 5 ? 'work' : 'idle'); a.speed = Math.max(0.8, Math.hypot(dx, dz) / FX * TICK_HZ);
      if (mv) a.targetYaw = Math.atan2(dx, dz); else if (fighting) a.targetYaw = s.combat.face[i] / 1000;
    }
    this.crowd.update(dt);
    this.ecoV.update(dt);
    ev.length = 0; this.checkOver();
    this.goalT -= dt; if (this.goalT <= 0) { this.goalT = 0.5; const g = goalLine(this.sim); const el = $('goal'); el.textContent = g; el.style.display = g && this.started ? 'block' : 'none'; }
    this.vv.update(); this.fogV.update(); this.cv.update(dt, this.crowd.lod);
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
    if (!add) this.selected.clear(); if (ids.length || !add) this.ecoV.selBld = -1; this.ecoV.selVillage = -1;
    for (const i of ids) if (this.sim.team[i] === 0 && this.sim.combat.alive[i]) this.selected.add(i);
    this.selDirty = true;
  }
  private boxSelect(x0: number, y0: number, x1: number, y1: number, add: boolean) {
    const lx = Math.min(x0, x1), hx = Math.max(x0, x1), ly = Math.min(y0, y1), hy = Math.max(y0, y1); const o = { x: 0, y: 0 }; const ids: number[] = [];
    for (let i = 0; i < this.sim.count; i++) { if (this.sim.team[i] !== 0 || !this.visible(i)) continue; if (!this.screenOf(i, o)) continue; if (o.x >= lx && o.x <= hx && o.y >= ly && o.y <= hy) ids.push(i); }
    // fångar rutan både arbetare och soldater väljs bara soldaterna (Alt behåller alla)
    const sol = ids.filter(i => this.sim.type[i] !== 0); this.setSelection(sol.length && !this.altKeep ? sol : ids, add);
  }
  command(px: number, py: number, append = false) {
    if (!this.selected.size && this.ecoV.selBld < 0) return;
    const g = this.rc.groundAt(new THREE.Vector2((px / innerWidth) * 2 - 1, -(py / innerHeight) * 2 + 1)); if (!g) return;
    const soldiers = [...this.selected].filter(i => this.sim.type[i] !== 0 && this.sim.combat.alive[i]);
    if (soldiers.length) {
      const id = this.pick(px, py);
      if (id >= 0 && this.sim.team[id] !== 0) { this.sim.command({ type: 'attack', append, ids: soldiers, target: id }); this.flash(this.sim.wx(id), this.sim.wz(id)); return; }
      const bi = this.ecoV.buildingAt(px, py); const bb = bi >= 0 ? this.sim.eco.buildings[bi] : null;
      if (bb && bb.team !== 0 && !bb.dead && this.sim.fog.at(0, bb.x, bb.z) > 0) { this.sim.command({ type: 'attack', append, ids: soldiers, tbld: bi }); this.flash(bb.x, bb.z); return; }
    }
    if (this.ecoV.context(px, py, g.x, g.z, append)) return;
    this.moveTo(g.x, g.z, append);
  }
  flash(x: number, z: number) { this.marker.position.set(x, heightAt(x, z) + 0.1, z); this.markerT = 0; this.marker.visible = true; }
  moveTo(x: number, z: number, append = false) {
    if (!this.selected.size) return;
    this.sim.command({ type: 'move', append, formation: this.formation, ids: [...this.selected].sort((a, b) => a - b), x, z });
    this.marker.position.set(x, heightAt(x, z) + 0.1, z); this.markerT = 0; this.marker.visible = true;
  }
  altKeep = false;
  private rdown: { x: number; y: number } | null = null;
  private groupKey(n: number) { return 'g' + n; }
  private bind() {
    const c = this.canvas;
    c.addEventListener('mousedown', e => {
      if (e.button === 0 && this.amoveMode) { const g = this.rc.groundAt(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1)); this.amoveMode = false; this.canvas.style.cursor = ''; const sol = [...this.selected].filter(i => this.sim.type[i] !== 0); if (g && sol.length) { this.sim.command({ type: 'move', append: e.shiftKey, formation: this.formation, ids: sol, x: g.x, z: g.z, amove: true }); this.flash(g.x, g.z); } return; }
      if (e.button === 0) { if (this.ecoV.tryPlace()) return; this.down = { x: e.clientX, y: e.clientY, shift: e.shiftKey }; this.boxing = false; }
      else if (e.button === 2) { this.rdown = { x: e.clientX, y: e.clientY }; }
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
      if (e.button === 2 && this.rdown) { const r = this.rdown; this.rdown = null; if (!this.rc.wasDrag && Math.hypot(e.clientX - r.x, e.clientY - r.y) <= 7) this.command(e.clientX, e.clientY, e.shiftKey); return; }
      if (e.button === 0 && this.down) {
        const d = this.down; this.down = null; this.box.style.display = 'none';
        this.altKeep = e.altKey; if (this.boxing) this.boxSelect(d.x, d.y, e.clientX, e.clientY, d.shift);
        else {
          const id = this.pick(e.clientX, e.clientY); const now = performance.now();
          if (id >= 0 && this.sim.team[id] === 0 && this.sim.team[this.lastTap.id] === 0 && now - this.lastTap.t < 380 && this.lastTap.id >= 0 && this.sim.type[this.lastTap.id] === this.sim.type[id]) {
            const ids: number[] = []; const o = { x: 0, y: 0 };
            for (let i = 0; i < this.sim.count; i++) if (this.sim.team[i] === 0 && this.visible(i) && this.sim.type[i] === this.sim.type[id] && this.screenOf(i, o) && o.x > 0 && o.y > 0 && o.x < innerWidth && o.y < innerHeight) ids.push(i);
            this.setSelection(ids, d.shift);
          } else if (id >= 0) { if (d.shift && this.selected.has(id)) { this.selected.delete(id); this.selDirty = true; } else this.setSelection([id], d.shift); }
          else { const vi = d.shift ? -1 : this.vv.pick(e.clientX, e.clientY); if (vi >= 0) { this.setSelection([]); this.ecoV.selectVillage(vi); this.lastTap = { t: now, id }; return; } const bi = d.shift ? -1 : this.ecoV.buildingAt(e.clientX, e.clientY); if (bi >= 0 && this.sim.eco.buildings[bi].team === 0) { this.setSelection([]); this.ecoV.selectBld(bi); } else if (!d.shift) this.setSelection([]); }
          this.lastTap = { t: now, id };
        }
        this.boxing = false;
      }
    });
    addEventListener('keydown', e => {
      if (!this.started || this.paused || this.over || (e.target as HTMLElement).tagName === 'INPUT') return;
      const m = /^Digit([1-9])$/.exec(e.code);
      if (m) {
        const n = +m[1];
        if (e.ctrlKey || e.metaKey) { this.groups[n] = [...this.selected]; e.preventDefault(); }
        else if (this.groups[n]?.length) {
          const now = performance.now(); const ids = this.groups[n].filter(i => this.sim.combat.alive[i]);
          this.setSelection(ids, e.shiftKey);
          if (this.lastGroupKey === this.groupKey(n) && now - this.lastGroupT < 450) { const o = this.centre(ids); if (o) this.rc.moveTo(o.x, o.z); }
          this.lastGroupKey = this.groupKey(n); this.lastGroupT = now;
        }
      }
      if (e.code === 'KeyC' && [...this.selected].some(i => this.sim.type[i] !== 0)) { this.ecoV.cancelPlace(); this.amoveMode = true; this.canvas.style.cursor = 'crosshair'; this.ecoV.toast('Anfallsmarsch: klicka var de ska gå'); }
      if (e.code === 'KeyX' && this.selected.size) this.sim.command({ type: 'stop', ids: [...this.selected].sort((a, b) => a - b) });
      if (e.code === 'KeyA' && e.ctrlKey) { e.preventDefault(); this.boxSelect(0, 0, innerWidth, innerHeight, false); }
    });
    // minikarta
    const mm = (e: MouseEvent) => { const r = this.mini.getBoundingClientRect(); const u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height; return { x: (u - 0.5) * 2 * PLAY * 1.15, z: (v - 0.5) * 2 * PLAY * 1.15 }; };
    this.mini.addEventListener('mousedown', e => { e.preventDefault(); e.stopPropagation(); const p = mm(e); if (e.button === 2) this.moveTo(p.x, p.z, e.shiftKey); else { this.miniDrag = true; this.rc.moveTo(p.x, p.z); } });
    addEventListener('mousemove', e => { if (this.miniDrag) { const p = mm(e); this.rc.moveTo(p.x, p.z); } });
    addEventListener('mouseup', () => { this.miniDrag = false; });
    this.mini.addEventListener('contextmenu', e => e.preventDefault());
  }
  centre(ids: number[]) { if (!ids.length) return null; let x = 0, z = 0; for (const i of ids) { x += this.sim.wx(i); z += this.sim.wz(i); } return { x: x / ids.length, z: z / ids.length }; }

  // --- panel
  selSig() { const cnt = NAMES.map(() => 0); for (const i of this.selected) cnt[this.sim.type[i]]++; return cnt; }
  renderUnitPanel(el: HTMLElement, extra: string) {
    const cnt = this.selSig();
    if (!this.selected.size) { el.innerHTML = '<div class="empty">Dra en ruta eller klicka på dina enheter eller byggnader. Högerklick flyttar, samlar eller hjälper till att bygga. Shift + högerklick köar nästa order. En ruta över både arbetare och soldater väljer bara soldaterna (håll Alt för alla).<br><small>Tangenter: X stopp · C anfallsmarsch · H hus · L lager · G åker · K kasern · T träna · , lediga soldater · . lediga arbetare · - alla soldater · Ctrl+1..9 grupper · håll höger och dra för att flytta kartan · WASD · Q/E vrid</small></div>'; return; }
    let h = `<div class="tot">${this.selected.size} markerade</div><div class="chips">`;
    for (let t = 0; t < NAMES.length; t++) if (cnt[t]) h += `<span class="chip t${t}">${cnt[t]} ${NAMES[t]}</span>`;
    const hasSol = [...this.selected].some(i => this.sim.type[i] !== 0);
    h += '</div><div class="btns cmd"><button data-k="KeyX">Stopp <small>X</small></button>' + (hasSol ? '<button data-k="KeyC">Anfallsmarsch <small>C</small></button>' : '') + '</div>' + extra; el.innerHTML = h;
    if (hasSol) {
      const form = document.createElement('button');
      const labels = ['Kompakt', 'Linje', 'Utspridd'];
      form.textContent = labels[this.formation];
      form.title = 'Växla formation för nästa marsch';
      form.onclick = () => { this.formation = (this.formation + 1) % labels.length; form.textContent = labels[this.formation]; };
      el.querySelector('.cmd')!.append(form);
    }
    el.querySelectorAll('.cmd button[data-k]').forEach(b => (b as HTMLElement).onclick = () => dispatchEvent(new KeyboardEvent('keydown', { code: (b as HTMLElement).dataset.k })));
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
    // dimmans rutnät täcker -HALF..HALF, minikartan -R..R
    const k = S / (2 * R); g.imageSmoothingEnabled = true; g.drawImage(this.miniFog, (f.n ? (-HALF + R) * k : 0), (-HALF + R) * k, f.n * k, f.n * k);
  }
  private shiftCv: HTMLCanvasElement | null = null; private shiftVer = -1; shiftPulse = 0;
  /** Minikartan: vad Skiftena har tagit (blått) och gett (sand), med en pulserande ring efter ett Skifte. */
  private drawMiniShift(g: CanvasRenderingContext2D, S: number, R: number) {
    const sk = this.sim.skifte; if (!sk.diff) return; const n = this.sim.grid.n, gr = this.sim.grid;
    if (this.shiftVer !== sk.stage) {
      this.shiftVer = sk.stage; const c = this.shiftCv = document.createElement('canvas'); c.width = c.height = n; const cc = c.getContext('2d')!; const im = cc.createImageData(n, n);
      for (let k = 0; k < n * n; k++) { const d = sk.diff[k]; if (!d) continue; im.data[k * 4] = d > 0 ? 40 : 232; im.data[k * 4 + 1] = d > 0 ? 130 : 200; im.data[k * 4 + 2] = d > 0 ? 230 : 110; im.data[k * 4 + 3] = 230; }
      cc.putImageData(im, 0, 0);
    }
    const k = S / (2 * R); g.imageSmoothingEnabled = false; g.drawImage(this.shiftCv!, (gr.ox + R) * k, (gr.oz + R) * k, n * k, n * k);
    if (this.shiftPulse > 0 && sk.changed.length) { let cx = 0, cz = 0; for (const p of sk.changed) { cx += p.x; cz += p.z; } cx /= sk.changed.length; cz /= sk.changed.length; const t = this.shiftPulse; g.strokeStyle = `rgba(255,230,140,${Math.min(1, t / 3)})`; g.lineWidth = 2; g.beginPath(); g.arc((cx / R / 2 + 0.5) * S, (cz / R / 2 + 0.5) * S, 8 + (10 - t) * 3, 0, 6.3); g.stroke(); this.shiftPulse = Math.max(0, t - 1 / 60); }
  }
  /** Markera händelsen utan att flytta spelarens kamera. */
  shiftShow(variant: number) {
    this.shiftPulse = 10;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fl = $('skflash');
    fl.style.background = variant ? 'radial-gradient(#ffd27a55,#d98a2a22)' : 'radial-gradient(#6ab8ff55,#1f5fb022)';
    fl.style.opacity = '1';
    setTimeout(() => { fl.style.opacity = '0'; }, 2600);
  }
  private projected?: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private projectForecast(delta: Int8Array, variant: number) {
    const { grid: g, skifte } = this.sim;
    if (!this.projected) {
      this.projected = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({
        transparent: true, opacity: .48, depthWrite: false, side: THREE.DoubleSide
      }));
      this.scene.add(this.projected);
    }
    const verts: number[] = [];
    delta.forEach((v, k) => {
      if (!v) return;
      const x = g.ox + k % g.n, z = g.oz + Math.floor(k / g.n);
      for (const [dx,dz] of [[0,0],[0,1],[1,1],[1,1],[1,0],[0,0]]) {
        verts.push(x+dx, Math.max(heightAt(x+dx,z+dz), skifte.sea) + .18, z+dz);
      }
    });
    this.projected.geometry.dispose();
    this.projected.geometry = new THREE.BufferGeometry();
    this.projected.geometry.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));
    this.projected.material.color.setHex(variant ? 0xffc457 : 0x30ddff);
  }
  private forecastKey = '';
  private forecastCanvas = document.createElement('canvas');
  private drawForecast(ctx: CanvasRenderingContext2D, size: number, radius: number) {
    const s = this.sim, sk = s.skifte;
    const variant = sk.revealed(0) ? sk.pending!.variant : $('skpop').style.display === 'flex' ? this.preview : -1;
    const scale = size / (radius * 2), u = (v: number) => (v + radius) * scale;
    const site = s.eco.startSites[1];
    if (site && !s.fog.at(0, site.x, site.z)) {
      ctx.strokeStyle = '#ff9274'; ctx.lineWidth = 2; ctx.strokeRect(u(site.x) - 4, u(site.z) - 4, 8, 8);
    }
    if (this.projected) this.projected.visible = variant === 0 || variant === 1;
    if (variant !== 0 && variant !== 1) return;
    const key = sk.stage + '/' + sk.sea + '/' + variant, g = s.grid;
    if (key !== this.forecastKey) {
      this.forecastKey = key;
      const canvas = this.forecastCanvas;
      canvas.width = canvas.height = g.n;
      const c = canvas.getContext('2d')!;
      c.fillStyle = variant === 0 ? '#3ccfffcc' : '#f7d06bd9';
      const delta = sk.forecast(variant);
      this.projectForecast(delta, variant);
      delta.forEach((value, k) => { if (value) c.fillRect(k % g.n, Math.floor(k / g.n), 1, 1); });
    }
    ctx.drawImage(this.forecastCanvas, u(g.ox), u(g.oz), g.n * scale, g.n * scale);
    ctx.strokeStyle = '#ff563f'; ctx.lineWidth = 2;
    for (const b of s.eco.buildings) if (!b.dead && !b.team && sk.threatened(variant, b.x, b.z)) {
      ctx.beginPath(); ctx.arc(u(b.x), u(b.z), 5, 0, 2 * Math.PI); ctx.stroke();
    }
  }
  private drawMini() {
    const g = this.mini.getContext('2d')!; const S = this.mini.width; const R = PLAY * 1.15; g.clearRect(0, 0, S, S); g.drawImage(this.miniBase, 0, 0, S, S);
    const u = (v: number) => (v / R / 2 + 0.5) * S; const s = this.sim;
    for (let i = 0; i < s.count; i++) { if (!this.visible(i)) continue; g.fillStyle = s.team[i] ? '#e0452d' : '#3fa6e0'; const big = s.type[i] === 4 ? 3.4 : 2.6; g.fillRect(u(s.wx(i)) - big / 2, u(s.wz(i)) - big / 2, big, big); if (this.selected.has(i)) { g.strokeStyle = '#fff'; g.lineWidth = 1; g.strokeRect(u(s.wx(i)) - 2.4, u(s.wz(i)) - 2.4, 4.8, 4.8); } }
    for (const b of this.sim.eco.buildings) { if (b.dead || (b.team && !s.fog.at(0, b.x, b.z)) || (b.kind === BK.field && b.id < 11)) continue; g.fillStyle = b.team ? '#a0301f' : b.kind === BK.field ? '#c9ad4c' : '#3a2a1a'; if (!b.done) g.globalAlpha = 0.5; g.fillRect(u(b.x - b.hw * 0.7), u(b.z - b.hd * 0.7), Math.max(2, u(b.x + b.hw * 0.7) - u(b.x - b.hw * 0.7)), Math.max(2, u(b.z + b.hd * 0.7) - u(b.z + -b.hd * 0.7))); g.globalAlpha = 1; }
    for (const vi of this.sim.villages.on ? this.sim.villages.list : []) { g.beginPath(); g.arc(u(vi.x), u(vi.z), 4, 0, 6.3); g.fillStyle = vi.owner < 0 ? '#999' : '#' + FOLK[this.folks[vi.owner]].color.toString(16).padStart(6, '0'); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1; g.stroke(); }
    this.drawMiniShift(g, S, R);
    this.drawMiniFog(g, S, R);
    this.drawForecast(g, S, R);
    for(const [team,p] of s.harbor.ports.entries()){
      const x=u(p.x),z=u(p.z);
      g.save();
      g.strokeStyle=team?'#ff8b79':'#83f0d7';g.lineWidth=1.6;
      g.beginPath();g.moveTo(x-4,z-3);g.lineTo(x,z+3);g.lineTo(x+4,z-3);g.stroke();
      g.beginPath();g.moveTo(x,z-5);g.lineTo(x,z+3);g.stroke();
      if(!team&&p.blocked){g.strokeStyle='#ff4f32';g.beginPath();g.arc(x,z,7,0,Math.PI*2);g.stroke();}
      if(!team&&p.done[0]){g.beginPath();g.setLineDash([2,2]);g.moveTo(x,z);g.lineTo(u(p.x-13),z);g.stroke();}
      g.restore();
    }
    // kamerans synfält
    g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); const pts: [number, number][] = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
    pts.forEach(([mx, my], k) => { const p = this.rc.groundAt(new THREE.Vector2(mx, my)); if (!p) return; const px = u(p.x), pz = u(p.z); if (k === 0) g.moveTo(px, pz); else g.lineTo(px, pz); });
    g.closePath(); g.stroke();
  }
}
