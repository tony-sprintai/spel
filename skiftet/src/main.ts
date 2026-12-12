import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { buildTerrain, buildHeightTexture, shared } from './terrain';
import { Ai, makeCfg, MISSIONS, FOLK, TRACKS } from './sim';
import { sfx } from './audio';
import { harborScene } from './harborview';
import { harborPanel } from './harborpanel';
import { buildWater, waterUniforms, coastalReflection } from './water';
import { Atmosphere } from './sky';
import { buildProps, buildAO, treePositions } from './props';
import { buildAll, buildingUniforms, ship } from './buildings';
import { buildingMaterial } from './buildings';
import { measure } from './measure';
import { Crowd, Agent } from './units';
import { buildFx, fxUniforms, Gulls } from './fx';
import { RtsCamera } from './camera';
import { reseed } from './world';
import { resetScatter } from './scatter';
import { MAP_SIZE } from './mapsize';
import { heightAt, place, slopeAt, blocked, inPond, PLAY } from './world';
import { theme } from './theme';
import { SimView } from './view';

const qs = new URLSearchParams(location.search);
const campQ = parseInt(qs.get('camp') ?? '-1', 10);
const seedWanted = campQ >= 0 && MISSIONS[campQ] ? MISSIONS[campQ].seed : parseInt(qs.get('seed') ?? '', 10) || 7;
export const mapSeed = reseed(seedWanted); resetScatter(); (window as any).__seed = mapSeed;
type Q = 'low' | 'med' | 'high';
const canvas = document.getElementById('c') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const rc = new RtsCamera(canvas);
const atmo = new Atmosphere(scene);
const startHour = parseFloat(qs.get('t') ?? '16.4'); atmo.update(startHour);

// --- värld
const t0 = performance.now();
const terrain = buildTerrain(360); scene.add(terrain);
const water = buildWater(buildHeightTexture(512)); scene.add(water);
const propsRes = buildProps(scene, 16000);
const bld = buildAll(scene);
const aoList = [...propsRes.ao];
for (const id of ['hearth', 'house1', 'house2', 'house3', 'house4', 'house5', 'store', 'barracks', 'tower']) { const p = place(id); const r = id === 'hearth' ? 8.5 : id === 'barracks' ? 7 : id === 'store' ? 5.5 : id === 'tower' ? 3.6 : 3.4; aoList.push({ x: p.x, z: p.z, r, a: 0.5 }); }
scene.add(buildAO(aoList));
const fxList = buildFx(scene);
const gulls = new Gulls(scene, 12);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

// skepp
const matA = buildingMaterial('A');
const shipGeo = ship('A');
const mkShip = () => { const m = new THREE.Mesh(shipGeo, matA); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m; };
const moored = mkShip(); moored.position.set(-45.5, 0.3, 13.2);
const sailing = mkShip();

// --- liv i världen
const crowd = new Crowd(scene, 120);
const view = new SimView(scene, rc, canvas, bld.objects, propsRes.hide);
const coastScene = harborScene(scene,view,terrain,rc.cam);
const panelUpdate = harborPanel(view);
const reflect = coastalReflection(scene,water,renderer);
let stressPos: { cx: number; cz: number } | null = null;

// --- kvalitet
let qual: Q = 'high'; let auto = true;
const bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.34, 0.65, 1.0);
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uTilt: { value: 0.55 }, uVig: { value: 1.0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTilt, uVig; varying vec2 vUv;
    void main(){
      vec2 c = vUv - 0.5; float edge = smoothstep(0.18, 0.62, abs(c.y)); float rad = edge*uTilt*2.2;
      vec3 col = texture2D(tDiffuse, vUv).rgb * 0.4;
      vec2 px = rad / uRes; float wsum = 0.4;
      for (int i=0;i<8;i++){ float a = float(i)*0.785398; vec2 o = vec2(cos(a), sin(a))*px*(1.0 + 0.6*float(i%2)); col += texture2D(tDiffuse, vUv+o).rgb*0.075; wsum += 0.075; }
      col /= wsum;
      float lum = dot(col, vec3(0.2126,0.7152,0.0722));
      col = mix(vec3(lum), col, 1.1);
      col *= mix(vec3(0.97,1.0,1.04), vec3(1.05,1.0,0.93), smoothstep(0.1, 1.2, lum));
      float v = smoothstep(0.55, 1.15, length(c*vec2(1.0,1.15)));
      col *= 1.0 - 0.42*v*uVig;
      gl_FragColor = vec4(col, 1.0);
    }`,
});
let composer: EffectComposer | null = null;
function buildComposer() {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4, stencilBuffer: true });
  composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, rc.cam)); composer.addPass(bloom); composer.addPass(grade); composer.addPass(new OutputPass());
  composer.setSize(innerWidth, innerHeight); composer.setPixelRatio(renderer.getPixelRatio());
  bloom.resolution.set(size.x / 2, size.y / 2);
}
function setQuality(q: Q) {
  qual = q;
  const dpr = devicePixelRatio || 1;
  renderer.setPixelRatio(q === 'low' ? 1 : q === 'med' ? Math.min(dpr, 1.5) : Math.min(dpr, 2));
  const sm = q === 'low' ? 0 : q === 'med' ? 1024 : 2048;
  renderer.shadowMap.enabled = sm > 0;
  atmo.sun.castShadow = sm > 0;
  if (sm > 0) { atmo.sun.shadow.mapSize.set(sm, sm); atmo.sun.shadow.map?.dispose(); (atmo.sun.shadow as any).map = null; atmo.sun.shadow.bias = -0.0004; atmo.sun.shadow.normalBias = 0.05; atmo.sun.shadow.radius = q === 'high' ? 3 : 2; }
  scene.traverse(o => { const m = (o as any).material; if (m) (Array.isArray(m) ? m : [m]).forEach((x: THREE.Material) => x.needsUpdate = true); });
  propsRes.group.children.forEach(c => { if ((c as any).isInstancedMesh && (c as THREE.InstancedMesh).material && ((c as THREE.InstancedMesh).geometry.attributes.position.count < 20)) { /* gräs */ } });
  if (q === 'high') { if (!composer) buildComposer(); composer!.setPixelRatio(renderer.getPixelRatio()); composer!.setSize(innerWidth, innerHeight); }
  fxUniforms.uPx.value = renderer.getPixelRatio() * innerHeight / 1000;
  document.querySelectorAll('#qrow button').forEach(b => b.classList.toggle('on', (b as HTMLElement).dataset.q === (auto ? 'auto' : q)));
}
function resize() {
  renderer.setSize(innerWidth, innerHeight, false); rc.resize(innerWidth, innerHeight);
  composer?.setSize(innerWidth, innerHeight); grade.uniforms.uRes.value.set(innerWidth * renderer.getPixelRatio(), innerHeight * renderer.getPixelRatio());
  fxUniforms.uPx.value = renderer.getPixelRatio() * innerHeight / 1000;
}
addEventListener('resize', resize);

// --- UI
const $ = (id: string) => document.getElementById(id)!;
const fpsEl = $('fps'), panel = $('panel');
let playDay = false; let hour = startHour;
$('gear').onclick = () => { panel.style.display = panel.style.display === 'block' ? 'none' : 'block'; };
addEventListener('keydown', e => {
  if (e.code === 'F3') $('fps').style.display = $('fps').style.display === 'none' ? 'block' : 'none';
  if (!view.started || view.sim.winner >= 0 || e.repeat || $('brief').style.display === 'flex') return;
  if (e.code === 'KeyP') { setPause(!view.paused); return; }
  if (e.code !== 'Escape') return;
  if (view.paused) setPause(false);
  else if (!$('harborPanel').hidden) $('harborPanel').hidden=true;
  else if (!$('tracks').hidden) $('tracks').hidden = true;
  else if ($('skpop').style.display === 'flex') $('skpop').style.display = 'none';
  else if (view.ecoV.placing) view.ecoV.cancelPlace();
  else if (view.amoveMode) { view.amoveMode = false; view.canvas.style.cursor = ''; view.ecoV.toast('Anfallsmarsch avbruten'); }
  else if (panel.style.display === 'block') panel.style.display = 'none';
  else setPause(true);
});
document.querySelectorAll('#qrow button').forEach(b => (b as HTMLElement).onclick = () => { const v = (b as HTMLElement).dataset.q!; if (v === 'auto') { auto = true; autoT = 0; setQuality('med'); } else { auto = false; setQuality(v as Q); } });
($('hour') as HTMLInputElement).oninput = (e) => { hour = parseFloat((e.target as HTMLInputElement).value); setHour(hour); };
function setHour(h: number) { hour = ((h % 24) + 24) % 24; atmo.update(hour); ($('hour') as HTMLInputElement).value = String(hour); const hh = Math.floor(hour), mm = Math.floor((hour - hh) * 60); $('hlab').textContent = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0'); renderer.toneMappingExposure = atmo.exposure; }
$('play').onclick = () => { playDay = !playDay; $('play').classList.toggle('on', playDay); };
$('goldn').onclick = () => setHour(17.6); $('night').onclick = () => setHour(22.5);
$('edge').onclick = () => { rc.edge = !rc.edge; $('edge').classList.toggle('on', rc.edge); };
$('intro').onclick = () => { rc.intro = 0; rc.introOn = true; };
$('stress').onclick = () => { if (!stressPos) { stressPos = view.stress(400); rc.introOn = false; } };

// --- mätning
const frames: number[] = []; let benching = 0; let benchStart = 0;
function runBench() {
  frames.length = 0; benching = 1; benchStart = performance.now(); showCard('Mäter i 10 sekunder. Rör inte kameran eller musen.', false);
}
function showCard(t: string, buttons = true) { $('card').style.display = 'block'; $('cardtxt').textContent = t; $('cardcopy').textContent = 'Kopiera'; $('cardcopy').style.display = buttons ? 'inline-block' : 'none'; $('cardclose').style.display = buttons ? 'inline-block' : 'none'; const r = $('res'); r.style.display = 'block'; r.textContent = t; }
$('bench').onclick = runBench; $('benchbtn').onclick = runBench;
$('cardclose').onclick = () => { $('card').style.display = 'none'; };
$('cardcopy').onclick = () => { navigator.clipboard?.writeText($('cardtxt').textContent ?? '').then(() => { $('cardcopy').textContent = 'Kopierad'; }).catch(() => {}); };
addEventListener('keydown', e => { if (e.code === 'KeyM' && !benching) runBench(); });
function finishBench() {
  benching = 0; const s = [...frames].sort((a, b) => a - b); const p = (q: number) => s[Math.min(s.length - 1, Math.floor(s.length * q))];
  const avg = frames.reduce((a, b) => a + b, 0) / frames.length;
  const gl = renderer.getContext(); const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'okänd';
  const txt = `Skiftet · mätning\nGPU: ${gpu}\nKvalitet: ${auto ? 'auto (' + qual + ')' : qual}\nUpplösning: ${renderer.domElement.width}x${renderer.domElement.height}\nEnheter: ${crowd.count + view.crowd.count}\nBildrutor: ${frames.length}\nSnitt: ${avg.toFixed(1)} ms (${(1000 / avg).toFixed(0)} fps)\np50: ${p(0.5).toFixed(1)} ms  p95: ${p(0.95).toFixed(1)} ms  värsta: ${s[s.length - 1].toFixed(1)} ms`;
  showCard(txt); (window as any).__benchResult = { gpu, avg, p50: p(0.5), p95: p(0.95), worst: s[s.length - 1], frames: frames.length, quality: qual, units: crowd.count + view.crowd.count, w: renderer.domElement.width, h: renderer.domElement.height };
  navigator.clipboard?.writeText(txt).catch(() => {});
}

// --- slinga
let autoLock = false; const clock = new THREE.Clock(); let acc = 0, nFr = 0, autoT = 0, autoCnt = 0, autoDt = 0, hintT = 0;
const Z = new THREE.Vector3();
let seaV = 0;
function frame() {
  const dtRaw = clock.getDelta(); const dt = Math.min(dtRaw, 0.1);
  shared.time.value += dt;
  if (playDay) setHour(hour + dt * 0.35);
  fxUniforms.uNight.value = atmo.glow; buildingUniforms.uNight.value = atmo.glow;
  seaV += (view.sim.skifte.sea - seaV) * ((window as any).__seaSnap ? 1 : Math.min(1, dt * 0.35)); water.position.y = seaV; waterUniforms.uSea.value = seaV;
  const shift = view.sim.skifte, warning = shift.pending;
  const wet = warning?.variant === 0 && shift.revealed(0);
  shared.tide.value.set(seaV, wet ? Math.max(0, 1 - (warning.at - view.sim.tick) / 1200) : 0);
  measureFrame?.(dtRaw);
  rc.update(dt, shared.time.value);
  crowd.update(dt);
  if (!measureFrame) {
    view.fogV.on = view.started;
    view.update(dt, rc.dist);
    coastScene(seaV,qual==='low',reduceMotion.matches);
    panelUpdate();
  }
  reflect(qual==='high'&&view.started&&rc.target.x<5);
  const t = shared.time.value;
  gulls.mesh.visible = qual !== 'low' && !reduceMotion.matches;
  if (gulls.mesh.visible) gulls.update(t + shared.tide.value.y * 6);
  // skepp guppar
  moored.position.y = seaV + 0.3 + Math.sin(t * 1.1) * 0.06; moored.rotation.z = Math.sin(t * 0.9) * 0.025; moored.rotation.x = Math.sin(t * 0.7 + 1) * 0.02;
  const sa = t * 0.012; const sx = -66 + Math.cos(sa) * 12, sz = Math.sin(sa) * 44; sailing.position.set(sx, seaV + 0.3 + Math.sin(t * 1.3) * 0.07, sz);
  sailing.rotation.set(Math.sin(t * 0.8) * 0.02, Math.atan2(-Math.cos(sa) * 44, -(-Math.sin(sa)) * 12 * -1) , Math.sin(t * 1.0) * 0.045);
  sailing.rotation.y = -Math.atan2(Math.cos(sa) * 44, -Math.sin(sa) * 12) + 0.0;
  // sol och skuggkarta följer kameran
  const ext = THREE.MathUtils.clamp(rc.dist * 0.95 + 16, 34, 100);
  const sc = atmo.sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 10; sc.far = 340; sc.updateProjectionMatrix();
  atmo.follow(rc.target, (2 * ext) / Math.max(512, atmo.sun.shadow.mapSize.x));
  renderer.toneMappingExposure = atmo.exposure;
  if (composer && qual === 'high') composer.render(dt); else renderer.render(scene, rc.cam);
  // mätare
  acc += dtRaw; nFr++;
  if (acc > 0.5) { fpsEl.textContent = `${(nFr / acc).toFixed(0)} fps · ${(acc / nFr * 1000).toFixed(1)} ms · ${qual}${auto ? ' (auto)' : ''}`; acc = 0; nFr = 0; }
  if (benching) { frames.push(dtRaw * 1000); if (performance.now() - benchStart > 10000) finishBench(); }
  // autokvalitet
  if (auto && !rc.introOn) { autoT += dtRaw; autoDt += dtRaw; autoCnt++; if (autoT > 3) { const avg = autoDt / autoCnt * 1000; autoT = 0; autoDt = 0; autoCnt = 0; if (avg > 30 && qual !== 'low') { autoLock = true; setQuality(qual === 'high' ? 'med' : 'low'); } else if (avg < 9 && qual !== 'high' && !autoLock) { setQuality(qual === 'low' ? 'med' : 'high'); } } }
  hintT += dtRaw; if (hintT > 22) $('hint').style.opacity = '0';
  (window as any).__frames = ((window as any).__frames ?? 0) + 1;
  requestAnimationFrame(frame);
}

// start
const folk = $('folk') as HTMLSelectElement;
FOLK.forEach((f, i) => folk.add(new Option(f.name, String(i))));
const showFolk = () => { $('folkinfo').textContent = FOLK[folk.selectedIndex].info; };
folk.onchange = showFolk; showFolk();
$('seaLearn').onclick = () => { location.search='?start=1&camp='+MISSIONS.findIndex(m=>m.goal==='harbor'); };
$('speedGame').onclick = () => { view.speed = view.speed===4 ? 1 : view.speed*2; $('speedGame').textContent=view.speed+'×'; };
$('learn').onclick = () => { location.href = location.pathname + '?start=1&camp=0'; };
$('science').onclick = () => {
  $('harborPanel').hidden=true;
  const box = $('tracks'), r = view.sim.research;
  if (!box.hidden) { box.hidden = true; return; }
  $('skpop').style.display = 'none';
  box.textContent = 'Ett permanent val per inlärt Skifte. Två steg per inriktning.';
  TRACKS.forEach((track, kind) => {
    const level = r.levels[0][kind], b = document.createElement('button');
    b.disabled = level >= 2 || !r.available(0);
    b.textContent = track.title + ' · ' + level + '/2';
    const effect = document.createElement('small');
    effect.textContent = track.effects[level] ?? 'Färdigforskat';
    b.append(effect);
    b.onclick = () => { view.sim.command({ type: 'research', ids: [], kind }); box.hidden = true; };
    box.append(b);
  });
  box.hidden = false;
};
const qp = qs.get('q');
if (qp === 'low' || qp === 'med' || qp === 'high') { auto = false; setQuality(qp); } else { auto = true; setQuality('med'); }
setHour(startHour);
resize();
rc.introOn = !reduceMotion.matches && qs.get('intro') !== '0';
let measureFrame: ReturnType<typeof measure> | undefined;
if (qs.get('measure') === '1' && !['start','load','stress'].some(k => qs.has(k))) {
  auto = false; $('menu').style.display = 'none';
  view.fogV.on = false; view.fogV.update();
  measureFrame = measure(crowd, rc, setQuality);
}
if (qs.get('start') && campQ >= 0 && MISSIONS[campQ]) view.startMission(campQ, !qs.get('nobrief'));
else if (qs.get('start')) { if (qs.get('league')) view.enableLeague(); view.start(parseInt(qs.get('ai') ?? '1', 10), parseInt(qs.get('p') ?? '0', 10), parseInt(qs.get('f') ?? '0', 10), parseInt(qs.get('of') ?? '-1', 10)); }
document.querySelectorAll('#menu [data-lv]').forEach(b => (b as HTMLElement).onclick = () => { if (($('leaguechk') as HTMLInputElement).checked) view.enableLeague(); view.start(parseInt((b as HTMLElement).dataset.lv!, 10), parseInt(($('persona') as HTMLSelectElement).value, 10), parseInt(($('folk') as HTMLSelectElement).value, 10)); });
const MAPQ = MAP_SIZE ? '&map=1' : '';
($('mapsize') as HTMLSelectElement).value = String(MAP_SIZE); $('mapsize').onchange = () => { location.href = location.pathname + '?seed=' + mapSeed + (($('mapsize') as HTMLSelectElement).value === '1' ? '&map=1' : ''); };
$('newmap').onclick = () => { const sd = Math.floor(Math.random() * 90000) + 10; location.href = location.pathname + '?seed=' + sd + MAPQ; };
$('seedtxt').textContent = 'Karta ' + mapSeed;
const saveGame = () => {
  const msg = view.save() ? 'Partiet sparat' : 'Kunde inte spara. Kontrollera ledigt utrymme.';
  $('saveStatus').textContent = msg;
  view.ecoV.toast(msg);
};
$('savebtn').onclick = saveGame;
$('loadbtn').onclick = () => {
  if (SimView.hasSave() || SimView.hasSave(true)) view.load(!SimView.hasSave());
  else view.ecoV.toast('Inget sparat parti');
};
if (qs.has('load')) view.load(qs.get('load') === 'auto');
if (SimView.hasSave()) { $('contbtn').style.display = 'inline-block'; $('contbtn').onclick = () => view.load(); }
if (SimView.hasSave(true)) { $('autoBtn').hidden = false; $('autoBtn').onclick = () => view.load(true); }
try {
  if (localStorage.getItem('skiftet.save')) $('saveError').textContent = 'En äldre sparfil finns kvar. Den kräver föregående spelversion.';
} catch { $('saveError').textContent = 'Webbläsaren tillåter inte lokala sparfiler.'; }
$('tipx').onclick = () => { (view as any).tipOff = true; document.querySelectorAll('.guide').forEach(n => n.classList.remove('guide')); $('tip2').style.display = 'none'; };
$('again').onclick = () => { location.href = location.pathname + '?start=1&ai=' + view.level + '&p=' + view.persona + '&f=' + view.folks[0] + '&of=' + view.folks[1] + '&seed=' + mapSeed + MAPQ + (view.camp >= 0 ? '&camp=' + view.camp : '') + (view.league && view.camp < 0 ? '&league=1' : ''); };
if (qs.get('stress')) { stressPos = view.stress(parseInt(qs.get('stress')!, 10)); }
if (qs.get('cam')) { const [x, z, d, y] = qs.get('cam')!.split(',').map(Number); rc.target.set(x, 2.5, z); (rc as any).tT.set(x, 2.5, z); rc.dist = (rc as any).tDist = d; if (y !== undefined) rc.yaw = (rc as any).tYaw = y; rc.introOn = false; }
setTimeout(() => { $('loading').style.opacity = '0'; setTimeout(() => $('loading').remove(), 900); }, 400);
(window as any).__ready = true; (window as any).__buildMs = performance.now() - t0; (window as any).__setHour = setHour; (window as any).__runBench = runBench; (window as any).__setQ = (q: Q) => { auto = false; setQuality(q); };
(window as any).__crowd = crowd; (window as any).__cam = (x: number, z: number, d: number, y: number) => { rc.target.set(x, 2.5, z); (rc as any).tT.set(x, 2.5, z); rc.dist = (rc as any).tDist = d; rc.yaw = (rc as any).tYaw = y; rc.introOn = false; }; (window as any).__stressPos = () => stressPos; (window as any).__stress = (n: number) => { if (!stressPos) stressPos = view.stress(n); return stressPos; }; (window as any).__view = view; (window as any).__bot = (lv: number, p: number) => { view.sim.ais.push(new Ai(view.sim, 0, makeCfg(lv, p))); };
frame();
void Z; void PLAY; void theme;

// ljud: startar vid första klicket, volym och ljud av i ⚙
addEventListener('pointerdown', () => { sfx.init(); sfx.startMusic(); if (!(document.querySelector('#menu') as HTMLElement).style.display || (document.querySelector('#menu') as HTMLElement).style.display === 'none') sfx.click(); }, true);
const volEl = $('vol') as HTMLInputElement, muteEl = $('mute');
const applyVol = () => { let m = false; try { m = localStorage.getItem('skiftet.mute') === '1'; } catch {} sfx.set(parseFloat(volEl.value), m); muteEl.textContent = m ? 'Ljud av' : 'Ljud på'; };
try { volEl.value = localStorage.getItem('skiftet.vol') ?? '0.5'; } catch { /* */ }
volEl.oninput = () => { try { localStorage.setItem('skiftet.vol', volEl.value); } catch { /* */ } applyVol(); };
muteEl.onclick = () => { try { localStorage.setItem('skiftet.mute', localStorage.getItem('skiftet.mute') === '1' ? '0' : '1'); } catch { /* */ } applyVol(); };
applyVol();

// pausmeny, omstart och nytt parti
const pm = $('pausemenu');
function setPause(on: boolean) { $('saveStatus').textContent = ''; view.paused = on; pm.style.display = on ? 'flex' : 'none'; }
(window as any).__setPause = setPause;
const restart = () => { if (confirm('Starta om partiet från början? Ej sparade framsteg går förlorade.')) location.href = location.pathname + '?start=1&ai=' + view.level + '&p=' + view.persona + '&f=' + view.folks[0] + '&of=' + view.folks[1] + '&seed=' + mapSeed + MAPQ + (view.camp >= 0 ? '&camp=' + view.camp : '') + (view.league && view.camp < 0 ? '&league=1' : ''); };
const newGame = () => { if (confirm('Avsluta partiet och gå till startmenyn? Spara först om du vill fortsätta senare.')) location.href = location.pathname + '?seed=' + mapSeed; };
$('pm-resume').onclick = () => setPause(false); $('pm-restart').onclick = restart; $('pm-new').onclick = newGame;
$('pm-save').onclick = saveGame;
$('restartbtn').onclick = restart; $('newbtn').onclick = newGame;
$('tomenu').onclick = () => { location.href = location.pathname + '?seed=' + mapSeed; };

// kampanj: sju uppdrag, nästa låses upp när förra vunnits
{
  const done = SimView.campDone(); const box = $('camp');
  box.innerHTML = '<div style="font-size:13px;opacity:.8;margin-bottom:4px">Kampanj</div>' + MISSIONS.map((m, i) => `<button data-c="${i}" ${i > done && m.goal!=='harbor' ? 'disabled style="opacity:.4"' : ''} style="margin:2px">${i + 1}. ${m.name}</button>`).join('');
  box.querySelectorAll('button').forEach(b => (b as HTMLElement).onclick = () => { const i = parseInt((b as HTMLElement).dataset.c!, 10); if (i > done && MISSIONS[i].goal!=='harbor') return; location.href = location.pathname + `?start=1&camp=${i}`; });
  $('nextm').onclick = () => { location.href = location.pathname + `?start=1&camp=${view.camp + 1}`; };
}

const musEl = $('music'); const applyMus = () => { let on = true; try { on = localStorage.getItem('skiftet.music') !== '0'; } catch {} sfx.setMusic(on); musEl.textContent = on ? 'Musik på' : 'Musik av'; };
musEl.onclick = () => { try { localStorage.setItem('skiftet.music', localStorage.getItem('skiftet.music') === '0' ? '1' : '0'); } catch { /* */ } applyMus(); }; applyMus();
setInterval(() => { if (!view.started) return; const s = view.sim; let m = 0; if (s.skifte.pending) m = 2; else { for (const b of s.eco.buildings) { if (b.team !== 0 || b.dead || b.kind === 3) continue; for (let i = 0; i < s.count && m === 0; i++) if (s.team[i] === 1 && s.combat.alive[i] && s.type[i] !== 0 && Math.abs(s.x[i] / 256 - b.x) < 24 && Math.abs(s.z[i] / 256 - b.z) < 24) m = 1; if (m) break; } } sfx.setMood(m); }, 1000);
