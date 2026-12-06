import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { buildTerrain, buildHeightTexture, shared } from './terrain';
import { buildWater } from './water';
import { Atmosphere } from './sky';
import { buildProps, buildAO, treePositions } from './props';
import { buildAll, buildingUniforms, ship } from './buildings';
import { buildingMaterial } from './buildings';
import { Crowd, Agent } from './units';
import { buildFx, fxUniforms, Gulls } from './fx';
import { RtsCamera } from './camera';
import { heightAt, place, slopeAt, blocked, inPond, PLAY } from './world';
import { theme } from './theme';

const qs = new URLSearchParams(location.search);
type Q = 'low' | 'med' | 'high';
const canvas = document.getElementById('c') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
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
const gulls = { update(_t: number) { /* måsarna parkerade i M0 */ } }; void Gulls;

// skepp
const matA = buildingMaterial('A');
const shipGeo = ship('A');
const mkShip = () => { const m = new THREE.Mesh(shipGeo, matA); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m; };
const moored = mkShip(); moored.position.set(-45.5, 0.3, 13.2);
const sailing = mkShip();

// --- liv i världen
const crowd = new Crowd(scene, 520);
const hub = place('hearth');
const store = place('store');
const rr = (a: number, b: number) => a + Math.random() * (b - a);
function worker(route: Agent['route'], x: number, z: number, speed = 1.25) { return crowd.add({ type: 'worker', team: 'A', x, z, yaw: 0, mode: 'walk', speed, route, loop: true }); }
const storeDoor = { x: store.x + 0.6, z: store.z + 5.0 };
const f1 = place('field1'), f2 = place('field2');
for (let i = 0; i < 7; i++) {
  const f = i % 2 ? f2 : f1;
  const pts = Array.from({ length: 3 }, () => ({ x: f.x + rr(-3.2, 3.2), z: f.z + rr(-2.5, 2.5), wait: rr(5, 9), mode: 'work' as const }));
  worker([pts[0], { x: storeDoor.x + rr(-1, 1), z: storeDoor.z, wait: 1.2, mode: 'idle' }, pts[1], pts[2], { x: hub.x + rr(-1, 1), z: hub.z + 7.8, wait: 1.5, mode: 'idle' }], f.x + rr(-5, 5), f.z + rr(5, 8));
}
const woodTrees = treePositions.filter(t => { const d = Math.hypot(t.x - hub.x, t.z - hub.z); return d > 16 && d < 40 && heightAt(t.x, t.z) > 1.5; });
for (let i = 0; i < 6 && woodTrees.length; i++) {
  const t = woodTrees[Math.floor(Math.random() * woodTrees.length)];
  const dx = hub.x - t.x, dz = hub.z - t.z, dl = Math.hypot(dx, dz);
  const tp = { x: t.x + dx / dl * 1.6, z: t.z + dz / dl * 1.6, wait: rr(6, 10), mode: 'work' as const, face: Math.atan2(-dx, -dz) };
  worker([tp, { x: hub.x + rr(-4, 4), z: hub.z + 7.6, wait: 1.2, mode: 'idle' }], hub.x + rr(-3, 3), hub.z + 8);
}
const stroll = [[-8, -2], [-12, 8], [-4, 12], [6, 14], [10, 4], [-16, -8]] as [number, number][];
for (let i = 0; i < 5; i++) { const o = i * 2; const rt = [0, 1, 2].map(k => { const [x, z] = stroll[(o + k * 2) % stroll.length]; return { x: x + rr(-1, 1), z: z + rr(-1, 1), wait: rr(1.5, 4), mode: 'idle' as const }; }); worker(rt, rt[0].x, rt[0].z, 1.05); }
// exercis på paradplatsen
const bar = place('barracks'); const drill = { x: bar.x + Math.sin(bar.rot) * 6.8 - 0.0, z: bar.z + Math.cos(bar.rot) * 6.8 };
for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
  const ax = drill.x - 4 + c * 1.1, bz = drill.z - 1.2 + r * 1.2;
  crowd.add({ type: 'holder', team: 'A', x: ax, z: bz, yaw: 1.57, mode: 'walk', speed: 1.1, loop: true, route: [{ x: ax + 7, z: bz, wait: 2.2, mode: 'idle', face: -1.57 }, { x: ax, z: bz, wait: 2.2, mode: 'idle', face: 1.57 }] });
}
for (let i = 0; i < 5; i++) crowd.add({ type: 'slinger', team: 'A', x: drill.x + 5 + i, z: drill.z + 4, yaw: 0, mode: 'walk', speed: 1.3, loop: true, route: [{ x: drill.x + 5 + i, z: drill.z - 9, wait: 1.5, mode: 'idle' }, { x: drill.x + 5 + i, z: drill.z + 4, wait: 1.5, mode: 'idle' }] });
for (let i = 0; i < 3; i++) crowd.add({ type: 'runner', team: 'A', x: hub.x + i, z: hub.z + 9, yaw: 0, mode: 'walk', speed: 2.8, loop: true, route: [{ x: 14, z: -20 + i * 2, wait: 0.5, mode: 'idle' }, { x: hub.x + i, z: hub.z + 9, wait: 0.8, mode: 'idle' }] });
crowd.add({ type: 'chief', team: 'A', x: hub.x + 0.3, z: hub.z + 8.2, yaw: 0.0, mode: 'idle', speed: 1, loop: false, route: [] });
// träningsduell
crowd.add({ type: 'holder', team: 'A', x: 9.0, z: 12.0, yaw: Math.PI / 2, mode: 'fight', speed: 1, loop: false, route: [] });
crowd.add({ type: 'holder', team: 'B', x: 10.5, z: 12.0, yaw: -Math.PI / 2, mode: 'fight', speed: 1, loop: false, route: [] });
for (const [x, z, yw] of [[8, 14.3, 0.3], [11, 14.2, -0.3], [12.5, 10.5, -1.1]] as number[][]) crowd.add({ type: 'worker', team: 'A', x, z, yaw: yw, mode: 'idle', speed: 1, loop: false, route: [] });

function stress(n: number) {
  // hitta en jämn äng
  let best = { x: -10, z: 30, s: 1e9 };
  for (let x = -50; x <= 50; x += 4) for (let z = -50; z <= 50; z += 4) {
    if (heightAt(x, z) < 1.2 || blocked(x, z, 12) || inPond(x, z, 6)) continue;
    let s = slopeAt(x, z) + slopeAt(x + 8, z) + slopeAt(x - 8, z) + slopeAt(x, z + 8) + slopeAt(x, z - 8);
    for (const tp of treePositions) if (Math.hypot(tp.x - x, tp.z - z) < 24) s += 0.35;
    for (const dx of [-22, -11, 11, 22]) if (heightAt(x + dx, z) < 1.0) s += 3;
    const hubD = Math.hypot(x - 2, z - 2); if (hubD < 20) continue;
    if (s < best.s) best = { x, z, s };
  }
  const cx = best.x, cz = best.z; const types: ('holder' | 'slinger' | 'runner')[] = ['holder', 'holder', 'slinger', 'runner'];
  for (let i = 0; i < n; i++) {
    const team: 'A' | 'B' = i % 2 ? 'B' : 'A'; const k = (i / 2) | 0; const row = k % 14, col = (k / 14) | 0;
    const side = team === 'A' ? -1 : 1; const t = types[k % 4];
    const sx = cx + side * (15 + col * 1.1), sz = cz + (row - 7) * 1.15;
    const mx = cx + side * (1.0 + col * 1.15 + (t === 'slinger' ? 2.5 : 0) + Math.random() * 0.3), mz = sz + rr(-0.35, 0.35);
    crowd.add({ type: t, team, x: sx, z: sz, yaw: -side * Math.PI / 2, mode: 'walk', speed: t === 'runner' ? 3.0 : 2.0, loop: false, route: [{ x: mx, z: mz, wait: 1e9, mode: 'fight', face: -side * Math.PI / 2 }] });
  }
  return { cx, cz };
}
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
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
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
addEventListener('keydown', e => { if (e.code === 'Escape') panel.style.display = panel.style.display === 'block' ? 'none' : 'block'; if (e.code === 'F3') $('fps').style.display = $('fps').style.display === 'none' ? 'block' : 'none'; });
document.querySelectorAll('#qrow button').forEach(b => (b as HTMLElement).onclick = () => { const v = (b as HTMLElement).dataset.q!; if (v === 'auto') { auto = true; autoT = 0; setQuality('med'); } else { auto = false; setQuality(v as Q); } });
($('hour') as HTMLInputElement).oninput = (e) => { hour = parseFloat((e.target as HTMLInputElement).value); setHour(hour); };
function setHour(h: number) { hour = ((h % 24) + 24) % 24; atmo.update(hour); ($('hour') as HTMLInputElement).value = String(hour); const hh = Math.floor(hour), mm = Math.floor((hour - hh) * 60); $('hlab').textContent = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0'); renderer.toneMappingExposure = atmo.exposure; }
$('play').onclick = () => { playDay = !playDay; $('play').classList.toggle('on', playDay); };
$('goldn').onclick = () => setHour(17.6); $('night').onclick = () => setHour(22.5);
$('edge').onclick = () => { rc.edge = !rc.edge; $('edge').classList.toggle('on', rc.edge); };
$('intro').onclick = () => { rc.intro = 0; rc.introOn = true; };
$('stress').onclick = () => { if (!stressPos) { stressPos = stress(400); rc.introOn = false; } };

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
  const txt = `Skiftet M0 mätning\nGPU: ${gpu}\nKvalitet: ${auto ? 'auto (' + qual + ')' : qual}\nUpplösning: ${renderer.domElement.width}x${renderer.domElement.height}\nEnheter: ${crowd.count}\nBildrutor: ${frames.length}\nSnitt: ${avg.toFixed(1)} ms (${(1000 / avg).toFixed(0)} fps)\np50: ${p(0.5).toFixed(1)} ms  p95: ${p(0.95).toFixed(1)} ms  värsta: ${s[s.length - 1].toFixed(1)} ms`;
  showCard(txt); (window as any).__benchResult = { gpu, avg, p50: p(0.5), p95: p(0.95), worst: s[s.length - 1], frames: frames.length, quality: qual, units: crowd.count, w: renderer.domElement.width, h: renderer.domElement.height };
  navigator.clipboard?.writeText(txt).catch(() => {});
}

// --- slinga
let autoLock = false; const clock = new THREE.Clock(); let acc = 0, nFr = 0, autoT = 0, autoCnt = 0, autoDt = 0, hintT = 0;
const Z = new THREE.Vector3();
function frame() {
  const dtRaw = clock.getDelta(); const dt = Math.min(dtRaw, 0.1);
  shared.time.value += dt;
  if (playDay) setHour(hour + dt * 0.35);
  fxUniforms.uNight.value = atmo.glow; buildingUniforms.uNight.value = atmo.glow;
  rc.update(dt, shared.time.value);
  crowd.update(dt);
  const t = shared.time.value;
  gulls.update(t);
  // skepp guppar
  moored.position.y = 0.3 + Math.sin(t * 1.1) * 0.06; moored.rotation.z = Math.sin(t * 0.9) * 0.025; moored.rotation.x = Math.sin(t * 0.7 + 1) * 0.02;
  const sa = t * 0.012; const sx = -66 + Math.cos(sa) * 12, sz = Math.sin(sa) * 44; sailing.position.set(sx, 0.3 + Math.sin(t * 1.3) * 0.07, sz);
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
const qp = qs.get('q');
if (qp === 'low' || qp === 'med' || qp === 'high') { auto = false; setQuality(qp); } else { auto = true; setQuality('med'); }
setHour(startHour);
resize();
rc.introOn = qs.get('intro') !== '0';
if (qs.get('stress')) { stressPos = stress(parseInt(qs.get('stress')!, 10)); }
if (qs.get('cam')) { const [x, z, d, y] = qs.get('cam')!.split(',').map(Number); rc.target.set(x, 2.5, z); (rc as any).tT.set(x, 2.5, z); rc.dist = (rc as any).tDist = d; if (y !== undefined) rc.yaw = (rc as any).tYaw = y; rc.introOn = false; }
setTimeout(() => { $('loading').style.opacity = '0'; setTimeout(() => $('loading').remove(), 900); }, 400);
(window as any).__ready = true; (window as any).__buildMs = performance.now() - t0; (window as any).__setHour = setHour; (window as any).__runBench = runBench; (window as any).__setQ = (q: Q) => { auto = false; setQuality(q); };
(window as any).__crowd = crowd; (window as any).__cam = (x: number, z: number, d: number, y: number) => { rc.target.set(x, 2.5, z); (rc as any).tT.set(x, 2.5, z); rc.dist = (rc as any).tDist = d; rc.yaw = (rc as any).tYaw = y; rc.introOn = false; }; (window as any).__stressPos = () => stressPos; (window as any).__stress = (n: number) => { if (!stressPos) stressPos = stress(n); return stressPos; };
frame();
void Z; void PLAY; void theme;
