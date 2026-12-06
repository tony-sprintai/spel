// src/noise.ts
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var F2 = 0.5 * (Math.sqrt(3) - 1);
var G2 = (3 - Math.sqrt(3)) / 6;
var GRAD = [[1, 1], [-1, 1], [1, -1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];
var Noise = class {
  constructor(seed = 1) {
    this.perm = new Uint8Array(512);
    const r = mulberry32(seed), p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = p[i];
      p[i] = p[j];
      p[j] = t;
    }
    for (let i = 0; i < 512; i++) this.perm[i] = p[i & 255];
  }
  /** Simplexbrus 2D, ungefär -1..1 */
  n2(x, y) {
    const s = (x + y) * F2, i = Math.floor(x + s), j = Math.floor(y + s), t = (i + j) * G2;
    const x0 = x - (i - t), y0 = y - (j - t);
    const i1 = x0 > y0 ? 1 : 0, j1 = x0 > y0 ? 0 : 1;
    const x1 = x0 - i1 + G2, y1 = y0 - j1 + G2, x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2;
    const ii = i & 255, jj = j & 255, P = this.perm;
    let n = 0, a = 0.5 - x0 * x0 - y0 * y0;
    if (a > 0) {
      const g = GRAD[P[ii + P[jj]] & 7];
      a *= a;
      n += a * a * (g[0] * x0 + g[1] * y0);
    }
    a = 0.5 - x1 * x1 - y1 * y1;
    if (a > 0) {
      const g = GRAD[P[ii + i1 + P[jj + j1]] & 7];
      a *= a;
      n += a * a * (g[0] * x1 + g[1] * y1);
    }
    a = 0.5 - x2 * x2 - y2 * y2;
    if (a > 0) {
      const g = GRAD[P[ii + 1 + P[jj + 1]] & 7];
      a *= a;
      n += a * a * (g[0] * x2 + g[1] * y2);
    }
    return 70 * n;
  }
  fbm(x, y, oct = 4, lac = 2, gain = 0.5) {
    let amp = 1, f = 1, sum = 0, norm = 0;
    for (let o = 0; o < oct; o++) {
      sum += amp * this.n2(x * f, y * f);
      norm += amp;
      amp *= gain;
      f *= lac;
    }
    return sum / norm;
  }
};
var clamp = (v, a, b) => v < a ? a : v > b ? b : v;
var lerp = (a, b, t) => a + (b - a) * t;
var smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// src/world.ts
var noise = new Noise(7);
var noise2 = new Noise(19);
var WORLD_SEED = 7;
var CENTER = { x: 2, z: 2 };
function coastX(z) {
  return -36 + 11 * Math.sin(z * 0.045 + 1.3) + 5 * Math.sin(z * 0.11 + 0.4) + 4 * noise.n2(z * 0.03, 3.1);
}
var POND = { x: 34, z: 24, r: 9 };
function heightAt(x, z) {
  const cx = coastX(z);
  const d = x - cx;
  const edge = Math.max(Math.abs(x), Math.abs(z));
  const edgeF = smoothstep(112, 86, edge);
  const inland = smoothstep(6, 46, d);
  const hills = noise.fbm(x * 0.028 + 4, z * 0.028 - 2, 4) * 5.2 + noise2.fbm(x * 0.09, z * 0.09, 3) * 0.9;
  const ridge = Math.pow(Math.max(0, 1 - Math.abs(noise.n2(x * 0.02 + 9, z * 0.02 + 1))), 3) * 6 * smoothstep(-6, -44, z);
  const north = smoothstep(-30, -62, z) * 11 * (0.55 + 0.45 * noise2.n2(x * 0.045, z * 0.045));
  let land = 2.3 + hills * inland + ridge * inland + north * inland;
  const pr = Math.hypot(x - CENTER.x, (z - CENTER.z) * 1.15);
  const flat = 1 - smoothstep(24, 46, pr);
  land = lerp(land, 2.5 + 0.35 * noise2.n2(x * 0.08, z * 0.08), flat);
  const pd = Math.hypot(x - POND.x, z - POND.z);
  land -= 4.2 * Math.exp(-(pd * pd) / (POND.r * POND.r * 0.75)) * (1 - smoothstep(0, 1, 0));
  let h;
  if (d < 0) h = -(0.9 + clamp(-d * 0.11, 0, 5.5)) + noise2.n2(x * 0.05, z * 0.05) * 0.2;
  else {
    const beach = smoothstep(0, 9, d);
    h = lerp(-0.9 + d * 0.16, land, beach);
    if (d < 5.5) h = Math.max(h, -0.9 + d * 0.22);
  }
  return lerp(-4.5, h, edgeF);
}
function slopeAt(x, z) {
  const e = 0.6;
  const dx = heightAt(x + e, z) - heightAt(x - e, z), dz = heightAt(x, z + e) - heightAt(x, z - e);
  return Math.hypot(dx, dz) / (2 * e);
}
var PATHS = [
  [[4, 8], [2, 14], [-1, 16]],
  [[4, 8], [-4, 8], [-12, 5], [-21, 6], [-30, 9]],
  [[4, 8], [12, 6], [20, 2], [24, -4]],
  [[-4, 8], [-8, 0], [-10, -8]],
  [[12, 6], [18, 12], [22, 8]],
  [[20, 2], [30, -8], [32, -14]],
  [[2, 14], [-6, 17], [-14, 19]],
  [[4, 8], [3, 2], [5, -6], [8, -14], [14, -22]]
];
function pathMask(x, z) {
  let best = 1e9;
  for (const p of PATHS) for (let i = 0; i < p.length - 1; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1];
    const vx = bx - ax, vz = bz - az, wx = x - ax, wz = z - az;
    const t = clamp((vx * wx + vz * wz) / (vx * vx + vz * vz), 0, 1);
    best = Math.min(best, Math.hypot(x - (ax + vx * t), z - (az + vz * t)));
  }
  const wob = noise2.n2(x * 0.5, z * 0.5) * 0.35;
  return 1 - smoothstep(0.9 + wob, 1.9 + wob, best);
}
var PLACES = [
  { id: "hearth", x: 4, z: 0, rot: 0, r: 8 },
  { id: "house1", x: -8, z: -6, rot: 0.4, r: 3.4 },
  { id: "house2", x: -13, z: 3, rot: -0.3, r: 3.4 },
  { id: "house3", x: -6, z: 12, rot: 0.9, r: 3.4 },
  { id: "house4", x: 13, z: -9, rot: -0.5, r: 3.4 },
  { id: "house5", x: -18, z: -5, rot: 0.2, r: 3.4 },
  { id: "store", x: -1, z: 17, rot: 0.1, r: 5 },
  { id: "field1", x: 17, z: 13, rot: 0.15, r: 6 },
  { id: "field2", x: 25, z: 7, rot: -0.1, r: 6 },
  { id: "barracks", x: 24, z: -7, rot: -0.4, r: 6 },
  { id: "tower", x: 32, z: -15, rot: 0, r: 3.5 },
  { id: "pier", x: -32, z: 9, rot: 0, r: 8 },
  { id: "smith", x: -14, z: 16, rot: 0.5, r: 4 }
];
function place(id) {
  const p = PLACES.find((q) => q.id === id);
  if (!p) throw new Error(id);
  return p;
}
function blocked(x, z, margin = 0) {
  for (const p of PLACES) if (Math.hypot(x - p.x, z - p.z) < p.r + margin) return true;
  return false;
}
var FOOT = [
  { id: "hearth", hw: 6.6, hd: 5.2, cz: 0.2 },
  { id: "house1", hw: 2.3, hd: 2.2, cz: 0 },
  { id: "house2", hw: 2.3, hd: 2.2, cz: 0 },
  { id: "house3", hw: 2.3, hd: 2.2, cz: 0 },
  { id: "house4", hw: 2.3, hd: 2.2, cz: 0 },
  { id: "house5", hw: 2.3, hd: 2.2, cz: 0 },
  { id: "store", hw: 4.4, hd: 3.3, cz: 0 },
  { id: "barracks", hw: 6.3, hd: 3.5, cz: -0.8 },
  { id: "tower", hw: 0, hd: 0, cz: 0, r: 2.9 }
];
function footprintBlocked(x, z, margin = 0) {
  for (const f of FOOT) {
    const p = place(f.id);
    const dx = x - p.x, dz = z - p.z;
    if (f.r) {
      if (Math.hypot(dx, dz) < f.r + margin) return true;
      continue;
    }
    const c = Math.cos(p.rot), s = Math.sin(p.rot);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (Math.abs(lx) < f.hw + margin && Math.abs(lz - f.cz) < f.hd + margin) return true;
  }
  return false;
}
function inPond(x, z, margin = 0) {
  return Math.hypot(x - POND.x, z - POND.z) < POND.r + 3 + margin;
}
function pickEnemySite() {
  const N = 160, O = -80;
  const ok = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = O + i + 0.5, z = O + j + 0.5;
    ok[j * N + i] = heightAt(x, z) >= 0.25 && slopeAt(x, z) <= 0.9 && !inPond(x, z, -1.5) ? 1 : 0;
  }
  const seen = new Uint8Array(N * N);
  const si = Math.floor(4 - O), sj = Math.floor(12 - O);
  const q = [sj * N + si];
  seen[q[0]] = 1;
  for (let h = 0; h < q.length; h++) {
    const k = q[h], ci = k % N, cj = k / N | 0;
    for (let d = 0; d < 4; d++) {
      const a = ci + [1, -1, 0, 0][d], b = cj + [0, 0, 1, -1][d];
      if (a < 0 || b < 0 || a >= N || b >= N) continue;
      const kk = b * N + a;
      if (seen[kk] || !ok[kk]) continue;
      seen[kk] = 1;
      q.push(kk);
    }
  }
  let best = null, bs = -1e9;
  for (let z = -62; z <= 62; z += 3) for (let x = -62; x <= 62; x += 3) {
    const d = Math.hypot(x - 4, z);
    if (d < 44 || d > 90) continue;
    let good = true;
    let sl = 0;
    for (let a = 0; a < 16 && good; a++) for (const r of [6, 12, 17]) {
      const px = x + Math.cos(a * 0.3927) * r, pz = z + Math.sin(a * 0.3927) * r;
      const c = Math.floor(pz - O) * N + Math.floor(px - O);
      if (!ok[c] || !seen[c]) {
        good = false;
        break;
      }
      sl += slopeAt(px, pz);
    }
    if (!good || heightAt(x, z) < 1.2) continue;
    const sc = Math.min(d, 70) - sl * 2 - Math.abs(d - 62) * 0.2;
    if (sc > bs) {
      bs = sc;
      best = { x, z };
    }
  }
  return best;
}
var ENEMY_SITE = pickEnemySite();
if (ENEMY_SITE) PLACES.push({ id: "enemy", x: ENEMY_SITE.x, z: ENEMY_SITE.z, rot: 0, r: 20 });
function reseed(seed) {
  for (let k = 0; k < 40; k++) {
    const sd = seed + k * 131;
    noise = new Noise(sd);
    noise2 = new Noise(19 + (sd - 7) * 13);
    WORLD_SEED = sd;
    const i = PLACES.findIndex((p) => p.id === "enemy");
    if (i >= 0) PLACES.splice(i, 1);
    ENEMY_SITE = pickEnemySite();
    if (ENEMY_SITE) {
      PLACES.push({ id: "enemy", x: ENEMY_SITE.x, z: ENEMY_SITE.z, rot: 0, r: 20 });
      return sd;
    }
  }
  return WORLD_SEED;
}

// src/scatter.ts
var cache = null;
function resetScatter() {
  cache = null;
}
function genScatter() {
  if (cache) return cache;
  const rnd = mulberry32(2025);
  const R = (a, b) => a + (b - a) * rnd();
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  void pick;
  const taken = [];
  const free = (x, z, r) => {
    for (const p of taken) if (Math.hypot(p.x - x, p.z - z) < p.r + r) return false;
    return true;
  };
  const aoList = [];
  const cyp = [], oli = [], pin = [], bus = [];
  const tries = 14e3;
  for (let i = 0; i < tries; i++) {
    const x = R(-95, 95), z = R(-95, 95);
    const h = heightAt(x, z);
    if (h < 0.95 || h > 13) continue;
    if (blocked(x, z, 1.4) || inPond(x, z, -1)) continue;
    if (pathMask(x, z) > 0.12) continue;
    const sl = slopeAt(x, z);
    if (sl > 0.75) continue;
    const f = noise.fbm(x * 0.05 + 3, z * 0.05 + 9, 3) * 0.5 + 0.5;
    const nearHub = Math.hypot(x - 2, z - 2);
    const forest = smoothstep(0.5, 0.72, f) * smoothstep(20, 42, nearHub);
    const coast = 1 - smoothstep(1, 4.5, h);
    const r1 = rnd();
    if (r1 < forest * 0.7) {
      const t = rnd();
      const s = R(0.8, 1.35);
      if (h > 5.5 || t < 0.5) {
        const r = 1.6 * s;
        if (free(x, z, r)) {
          pin.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 2 });
          taken.push({ x, z, r });
          aoList.push({ x, z, r: 2.4 * s, a: 0.4 });
        }
      } else if (t < 0.8) {
        const r = 1.3 * s;
        if (free(x, z, r)) {
          cyp.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 0 });
          taken.push({ x, z, r });
          aoList.push({ x, z, r: 1.5 * s, a: 0.35 });
        }
      } else {
        const r = 1.5 * s;
        if (free(x, z, r)) {
          oli.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 1 });
          taken.push({ x, z, r });
          aoList.push({ x, z, r: 2.2 * s, a: 0.35 });
        }
      }
    } else if (coast > 0.2 && r1 < 0.03 + coast * 0.04) {
      const s = R(0.9, 1.3);
      const r = 1.6 * s;
      if (free(x, z, r)) {
        pin.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 2 });
        taken.push({ x, z, r });
        aoList.push({ x, z, r: 2.4 * s, a: 0.4 });
      }
    } else if (nearHub < 40 && r1 > 0.985 && h < 7) {
      const s = R(0.8, 1.15);
      const r = 1.4 * s;
      if (free(x, z, r)) {
        if (rnd() < 0.5) cyp.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 0 });
        else oli.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 1 });
        taken.push({ x, z, r });
        aoList.push({ x, z, r: 1.8 * s, a: 0.33 });
      }
    } else if (r1 > 0.9 && f > 0.4) {
      const s = R(0.7, 1.4);
      const r = 0.7 * s;
      if (free(x, z, r)) {
        bus.push({ x, z, s, rot: R(0, 6.28), tint: rnd(), type: 3 });
        taken.push({ x, z, r: r * 0.7 });
      }
    }
  }
  const rocks = [];
  for (let i = 0; i < 9e3 && rocks.length < 420; i++) {
    const x = R(-100, 100), z = R(-100, 100);
    const h = heightAt(x, z);
    if (h < -0.3 || blocked(x, z, 3.2) || inPond(x, z, -3)) continue;
    const sl = slopeAt(x, z);
    const ok = sl > 0.5 || h > 8 || h > -0.2 && h < 1.2 && rnd() < 0.05 || rnd() < 0.01;
    if (!ok || pathMask(x, z) > 0.2) continue;
    const big = (sl > 0.5 || h > 8) && rnd() < 0.55;
    rocks.push({ x, z, s: big ? R(1.4, 3.4) : R(0.35, 1), rot: R(0, 6.28) });
  }
  for (const r of rocks) if (r.s > 0.8) aoList.push({ x: r.x, z: r.z, r: r.s * 1.5, a: 0.3 });
  const trees = [...cyp, ...oli, ...pin].map((c) => ({ x: c.x, z: c.z, r: 1.2 * c.s }));
  cache = { cyp, oli, pin, bus, rocks, ao: aoList, trees };
  return cache;
}

// src/sim/combat.ts
var HP = [25, 120, 45, 80, 300];
var DMG = [3, 8, 7, 9, 14];
var RANGE = [1.2, 1.2, 7, 1.2, 1.4];
var CD = [20, 20, 28, 16, 20];
var SIGHT = [8, 9, 11, 11, 10];
var BONUS = [[0, 0, 0, 0, 0], [0, 0, 0, 6, 0], [0, 5, 0, 0, 0], [0, 0, 4, 0, 0], [0, 0, 0, 0, 0]];
var BHP = [1500, 250, 350, 150, 800, 600];
var BUILD_DIV = 2;
var FOLK = [
  { name: "Havsfolket", info: "J\xE4mnt och f\xF6rl\xE5tande.", hp: [100, 100, 100, 100, 100], dmg: [100, 100, 100, 100, 100], gather: [100, 100, 100] },
  { name: "Skogsfolket", info: "Virke 25 % snabbare, kastare 20 % mer skada.", hp: [100, 100, 100, 100, 100], dmg: [100, 100, 120, 100, 100], gather: [100, 125, 100] },
  { name: "Bergsfolket", info: "Malm 25 % snabbare, h\xE5llare 25 % t\xE5ligare.", hp: [100, 125, 100, 100, 110], dmg: [100, 100, 100, 100, 100], gather: [100, 100, 125] },
  { name: "Strandfolket", info: "Mat 25 % snabbare, l\xF6pare 20 % t\xE5ligare och mer skada.", hp: [100, 100, 100, 120, 100], dmg: [100, 100, 100, 120, 100], gather: [125, 100, 100] }
];
var Combat = class {
  constructor(sim) {
    this.sim = sim;
    this.kills = [0, 0];
    const c = sim.cap;
    this.hp = new Int32Array(c);
    this.alive = new Uint8Array(c);
    this.tgt = new Int32Array(c).fill(-1);
    this.tgtB = new Int32Array(c).fill(-1);
    this.cd = new Uint8Array(c);
    this.face = new Int32Array(c);
    this.auto = new Uint8Array(c);
    this.amove = new Uint8Array(c);
    this.mvx = new Int32Array(c);
    this.mvz = new Int32Array(c);
  }
  init(id, type) {
    this.hp[id] = Math.round(HP[type] * FOLK[this.sim.folk[this.sim.team[id]] ?? 0].hp[type] / 100);
    this.alive[id] = 1;
    this.tgt[id] = -1;
    this.tgtB[id] = -1;
    this.cd[id] = 0;
  }
  drop(i) {
    this.tgt[i] = -1;
    this.tgtB[i] = -1;
    this.auto[i] = 0;
  }
  amoveTo(ids, x, z) {
    for (const i of ids) if (i >= 0 && i < this.sim.count && this.sim.type[i] !== 0) {
      this.amove[i] = 1;
      this.mvx[i] = Math.round(x * FX);
      this.mvz[i] = Math.round(z * FX);
    }
  }
  attack(ids, unit, bld) {
    const s = this.sim;
    for (const i of ids) {
      if (i < 0 || i >= s.count || !this.alive[i] || s.type[i] === 0) continue;
      if (unit >= 0 && (unit >= s.count || !this.alive[unit] || s.team[unit] === s.team[i])) continue;
      const b = bld >= 0 ? s.eco.buildings[bld] : null;
      if (bld >= 0 && (!b || b.dead || b.team === s.team[i] || b.kind === BK.field)) continue;
      s.eco.clear(i);
      this.amove[i] = 0;
      this.tgt[i] = unit;
      this.tgtB[i] = unit >= 0 ? -1 : bld;
      this.auto[i] = 0;
      s.ord[i] = 2;
      s.stall[i] = 0;
    }
  }
  kill(t, by) {
    const s = this.sim;
    this.alive[t] = 0;
    this.hp[t] = 0;
    s.ord[t] = 0;
    s.eco.clear(t);
    s.eco.carry[t] = 0;
    this.tgt[t] = -1;
    this.tgtB[t] = -1;
    if (by >= 0) this.kills[s.team[by]]++;
    s.eco.events.push({ kind: "died", unit: t });
  }
  hurtBuilding(bi, dmg, by) {
    const b = this.sim.eco.buildings[bi];
    if (!b || b.dead) return;
    b.hp -= dmg;
    if (b.hp <= 0) {
      b.hp = 0;
      this.sim.eco.destroy(bi);
      void by;
    }
  }
  step() {
    const s = this.sim, eco = s.eco, n = s.count;
    for (let i = 0; i < n; i++) {
      if (!this.alive[i]) continue;
      const T = s.type[i];
      if (this.cd[i] > 0) this.cd[i]--;
      if (T === 0) continue;
      let t = this.tgt[i], tb = this.tgtB[i];
      if (t >= 0 && (!this.alive[t] || s.team[t] === s.team[i])) {
        t = this.tgt[i] = -1;
        if (s.ord[i] === 2) s.ord[i] = 0;
      }
      if (tb >= 0 && eco.buildings[tb].dead) {
        tb = this.tgtB[i] = -1;
        if (s.ord[i] === 2) s.ord[i] = 0;
      }
      if (s.ord[i] === 1 && !this.amove[i]) continue;
      const ux = s.x[i] / FX, uz = s.z[i] / FX;
      if (t < 0 && tb < 0) {
        if ((s.tick + i) % 5 !== 0) continue;
        let best = -1, bd = SIGHT[T] * SIGHT[T] * 0.8;
        for (let j = 0; j < n; j++) {
          if (!this.alive[j] || s.team[j] === s.team[i]) continue;
          const dx = s.x[j] / FX - ux, dz = s.z[j] / FX - uz, d = dx * dx + dz * dz;
          if (d < bd) {
            bd = d;
            best = j;
          }
        }
        if (best >= 0) {
          this.tgt[i] = best;
          this.auto[i] = 1;
          t = best;
        } else {
          for (const b of eco.buildings) {
            if (b.dead || b.team === s.team[i] || b.kind === BK.field || !b.done) continue;
            if (eco.distToBld(b, ux, uz) < 6) {
              this.tgtB[i] = b.id;
              this.auto[i] = 1;
              tb = b.id;
              break;
            }
          }
        }
        if (t < 0 && tb < 0) {
          if (this.amove[i] && s.ord[i] === 0 && (s.tick + i) % 10 === 3) {
            const mx = this.mvx[i] / FX, mz = this.mvz[i] / FX;
            if (Math.hypot(mx - ux, mz - uz) > 3.5) s.orderMove([i], mx, mz);
            else this.amove[i] = 0;
          }
          continue;
        }
      }
      if (t >= 0) {
        const tx = s.x[t], tz = s.z[t];
        const dx = tx / FX - ux, dz = tz / FX - uz, d = Math.sqrt(dx * dx + dz * dz);
        this.face[i] = Math.round(Math.atan2(dx, dz) * 1e3);
        if (d <= RANGE[T] + 0.45) {
          s.ord[i] = 0;
          if (this.cd[i] === 0) {
            this.cd[i] = CD[T];
            const dmg = Math.round(DMG[T] * FOLK[s.folk[s.team[i]]].dmg[T] / 100) + BONUS[T][s.type[t]];
            this.hp[t] -= dmg;
            eco.events.push({ kind: "shot", unit: i, node: t, text: RANGE[T] > 3 ? "r" : "m" });
            if (this.hp[t] <= 0) this.kill(t, i);
            else if (s.type[t] !== 0 && this.tgt[t] < 0 && this.tgtB[t] < 0 && s.ord[t] === 0) {
              this.tgt[t] = i;
              this.auto[t] = 1;
            }
          }
        } else if (this.auto[i] && d > SIGHT[T] + 5) {
          this.drop(i);
          if (s.ord[i] === 2) s.ord[i] = 0;
        } else {
          s.ord[i] = 2;
          s.tx[i] = tx;
          s.tz[i] = tz;
        }
      } else if (tb >= 0) {
        const b = eco.buildings[tb];
        const d = eco.distToBld(b, ux, uz);
        const p = eco.edgePoint(b, ux, uz);
        this.face[i] = Math.round(Math.atan2(b.x - ux, b.z - uz) * 1e3);
        if (d <= RANGE[T] + 0.9) {
          s.ord[i] = 0;
          if (this.cd[i] === 0) {
            this.cd[i] = CD[T];
            this.hurtBuilding(tb, Math.max(1, DMG[T] / BUILD_DIV | 0), i);
            eco.events.push({ kind: "shot", unit: i, bld: tb, text: RANGE[T] > 3 ? "r" : "m" });
          }
        } else {
          s.ord[i] = 2;
          s.tx[i] = Math.round(p.x * FX);
          s.tz[i] = Math.round(p.z * FX);
        }
      }
    }
  }
  hash(mix) {
    const s = this.sim;
    for (let i = 0; i < s.count; i++) {
      mix(this.amove[i]);
      mix(this.hp[i]);
      mix(this.alive[i]);
      mix(this.tgt[i]);
      mix(this.tgtB[i]);
    }
  }
};

// src/sim/eco.ts
var RES = ["Mat", "Virke", "Malm"];
var NT_MAT = 0;
var NT_WOOD = 1;
var NT_ORE = 2;
var NT_FIELD = 3;
var GT = [14, 16, 18, 20];
var CARRY = 10;
var FIELD_SLOTS = 5;
var BK = { hearth: 0, house: 1, store: 2, field: 3, barracks: 4, tower: 5 };
var BNAME = ["Hj\xE4rta", "Hus", "Lager", "\xC5ker", "Kasern", "Torn"];
var BCOST = [[0, 0, 0], [0, 40, 0], [0, 60, 0], [0, 60, 0], [0, 100, 0], [0, 0, 0]];
var BTIME = [0, 500, 600, 400, 1e3, 0];
var BSIZE = [[6.6, 5.2], [2.3, 2.2], [4.4, 3.3], [3, 2.5], [6.3, 3.5], [2.9, 2.9]];
var POP_HOUSE = 8;
var POP_BASE = 20;
var POP_MAX = 150;
var UCOST = [[50, 0, 0], [60, 40, 0], [40, 50, 0], [70, 0, 30], [200, 0, 150]];
var UTIME = [300, 400, 400, 440, 800];
var TRAINS = [[0], [], [], [], [1, 2, 3]];
var PROG = [0, 10, 17, 23, 28, 32, 36, 40];
var Eco = class {
  constructor(sim) {
    this.sim = sim;
    this.nodes = [];
    this.buildings = [];
    this.res = new Int32Array(6);
    this.events = [];
    this.enemy = null;
    this.jbld = new Int32Array(1200);
    const c = sim.cap;
    this.job = new Uint8Array(c);
    this.jnode = new Int32Array(c).fill(-1);
    this.carry = new Uint8Array(c);
    this.ctype = new Uint8Array(c);
    this.jtimer = new Uint16Array(c);
    this.jtry = new Uint8Array(c);
  }
  /** Startläge: byn, fyndigheter och startresurser för lag 0 och 1. */
  setupWorld(cos, sin) {
    const sc = genScatter();
    const hub = { x: 4, z: 0 };
    const E = this.findEnemySite();
    this.enemy = E;
    const dh = (a, h) => (a.x - h.x) ** 2 + (a.z - h.z) ** 2;
    const d2 = (a) => E ? Math.min(dh(a, hub), dh(a, E)) : dh(a, hub);
    const addTrees = (list, kind) => list.forEach((t, idx) => {
      if (d2(t) < 55 * 55) this.nodes.push({ x: t.x, z: t.z, type: NT_WOOD, kind, idx, amt: 40, alive: true, reach: 2.7, bld: -1 });
    });
    addTrees(sc.cyp, "cyp");
    addTrees(sc.oli, "oli");
    addTrees(sc.pin, "pin");
    sc.bus.forEach((t, idx) => {
      if (d2(t) < 38 * 38) this.nodes.push({ x: t.x, z: t.z, type: NT_MAT, kind: "bus", idx, amt: 150, alive: true, reach: 1.7, bld: -1 });
    });
    const bigRocks = sc.rocks.map((r, idx) => ({ r, idx })).filter((o) => o.r.s > 1.2);
    const pick = (h) => bigRocks.filter((o) => dh(o.r, h) < 70 * 70).sort((a, b) => dh(a.r, h) - dh(b.r, h) || a.idx - b.idx).slice(0, 8);
    const oreSet = /* @__PURE__ */ new Map();
    for (const o of pick(hub)) oreSet.set(o.idx, o);
    if (E) for (const o of pick(E)) oreSet.set(o.idx, o);
    const ores = [...oreSet.values()].sort((a, b) => a.idx - b.idx);
    for (const o of ores) this.nodes.push({ x: o.r.x, z: o.r.z, type: NT_ORE, kind: "ore", idx: o.idx, amt: 400, alive: true, reach: o.r.s * 0.85 + 2.2, bld: -1 });
    const pid = (id) => PLACES.find((p) => p.id === id);
    for (const f of FOOT) {
      const p = pid(f.id);
      const kind = f.id === "hearth" ? 0 : f.id.startsWith("house") ? 1 : f.id === "store" ? 2 : f.id === "barracks" ? 4 : 5;
      const hw = f.r ?? f.hw, hd = f.r ?? f.hd;
      this.buildings.push({ id: this.buildings.length, kind, team: 0, x: p.x, z: p.z, c: cos(p.rot), s: sin(p.rot), hw, hd, cz: f.cz, prog: 1, total: 1, done: true, queue: [], timer: 0, rx: p.x, rz: p.z + 8, rnode: -1, hp: BHP[kind] });
    }
    for (const id of ["field1", "field2"]) {
      const p = pid(id);
      this.addField(p.x, p.z, true);
    }
    if (E) this.buildEnemyBase(E);
    for (let t = 0; t < 2; t++) {
      this.res[t * 3] = 250;
      this.res[t * 3 + 1] = 250;
      this.res[t * 3 + 2] = 60;
    }
  }
  /** Nåbar plats långt från byn där en hel bas ryms. */
  findEnemySite() {
    return ENEMY_SITE;
  }
  buildEnemyBase(E) {
    this.placeBuilding(0, 1, E.x, E.z);
    const want = [2, 4, 1, 1, 1, 3, 3];
    for (const kind of want) {
      let ok = false;
      for (let r = 9; r < 30 && !ok; r += 2.5) for (let a = 0; a < 6.3 && !ok; a += 0.5) ok = !!this.placeBuilding(kind, 1, Math.round((E.x + Math.cos(a) * r) * 2) / 2, Math.round((E.z + Math.sin(a) * r) * 2) / 2);
    }
  }
  addField(x, z, done, team = 0) {
    const [hw, hd] = BSIZE[BK.field];
    const b = { id: this.buildings.length, kind: BK.field, team, x, z, c: 1, s: 0, hw, hd, cz: 0, prog: done ? 1 : 0, total: BTIME[BK.field] * 10, done, queue: [], timer: 0, rx: x, rz: z, rnode: -1, hp: BHP[BK.field] };
    this.buildings.push(b);
    this.nodes.push({ x, z, type: NT_FIELD, kind: "field", idx: b.id, amt: 1 << 28, alive: done, reach: 2.2, bld: b.id });
    return b;
  }
  popCap(team) {
    let c = POP_BASE;
    for (const b of this.buildings) if (b.team === team && b.done && !b.dead && b.kind === BK.house) c += POP_HOUSE;
    return Math.min(POP_MAX, c);
  }
  pop(team, withQueue = true) {
    let n = 0;
    const s = this.sim;
    for (let i = 0; i < s.count; i++) if (s.team[i] === team && s.combat.alive[i]) n++;
    if (withQueue) {
      for (const b of this.buildings) if (b.team === team && !b.dead) n += b.queue.length;
    }
    return n;
  }
  nodeOfField(bi) {
    return this.nodes.findIndex((n) => n.bld === bi);
  }
  // --- geometri
  local(b, x, z) {
    const dx = x - b.x, dz = z - b.z;
    return { lx: dx * b.c - dz * b.s, lz: dx * b.s + dz * b.c - b.cz };
  }
  distToBld(b, x, z) {
    const { lx, lz } = this.local(b, x, z);
    const ex = Math.max(Math.abs(lx) - b.hw, 0), ez = Math.max(Math.abs(lz) - b.hd, 0);
    return Math.sqrt(ex * ex + ez * ez);
  }
  /** Punkt vid byggnadens kant närmast (x,z). */
  edgePoint(b, x, z) {
    const { lx, lz } = this.local(b, x, z);
    const m = 0.9;
    const ex = Math.max(-(b.hw + m), Math.min(b.hw + m, lx)), ez = Math.max(-(b.hd + m), Math.min(b.hd + m, lz));
    let px = ex, pz = ez;
    if (Math.abs(lx) <= b.hw + m && Math.abs(lz) <= b.hd + m) {
      if (b.hd - Math.abs(lz) < b.hw - Math.abs(lx)) pz = lz >= 0 ? b.hd + m : -b.hd - m;
      else px = lx >= 0 ? b.hw + m : -b.hw - m;
    }
    const zz = pz + b.cz;
    return { x: b.x + px * b.c + zz * b.s, z: b.z - px * b.s + zz * b.c };
  }
  canPlace(kind, x, z, team) {
    const [hw, hd] = BSIZE[kind];
    const s = this.sim, g = s.grid;
    for (const b of this.buildings) {
      if (b.dead) continue;
      if (b.kind === BK.field && kind !== BK.field) continue;
      const ex = Math.abs(x - b.x) - (hw + b.hw), ez = Math.abs(z - b.z) - (hd + b.hd);
      if (b.c === 1 && ex < 0.2 && ez < 0.2) return "N\xE5got st\xE5r i v\xE4gen";
      if (b.c !== 1 && Math.hypot(x - b.x, z - b.z) < b.hw + b.hd + Math.max(hw, hd) * 0.5) return "N\xE5got st\xE5r i v\xE4gen";
    }
    const i0 = Math.floor(x - hw - 0.2 - g.ox), i1 = Math.floor(x + hw + 0.2 - g.ox), j0 = Math.floor(z - hd - 0.2 - g.oz), j1 = Math.floor(z + hd + 0.2 - g.oz);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      if (i < 0 || j < 0 || i >= g.n || j >= g.n || g.blocked[j * g.n + i]) return "Marken g\xE5r inte att bygga p\xE5";
    }
    for (let i = 0; i < s.count; i++) {
      if (!s.combat.alive[i]) continue;
      const ux = s.x[i] / FX, uz = s.z[i] / FX;
      if (Math.abs(ux - x) < hw + 0.5 && Math.abs(uz - z) < hd + 0.5) return "N\xE5got st\xE5r i v\xE4gen";
    }
    void team;
    return null;
  }
  stamp(b) {
    const g = this.sim.grid;
    const i0 = Math.floor(b.x - b.hw - 0.2 - g.ox), i1 = Math.floor(b.x + b.hw + 0.2 - g.ox), j0 = Math.floor(b.z - b.hd - 0.2 - g.oz), j1 = Math.floor(b.z + b.hd + 0.2 - g.oz);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) g.blocked[j * g.n + i] = 1;
    this.sim.invalidateFlows();
  }
  // --- kommandon
  msg(t, team) {
    if (team === 0) this.events.push({ kind: "msg", text: t });
  }
  canAfford(team, c) {
    for (let k = 0; k < 3; k++) if (this.res[team * 3 + k] < c[k]) return k;
    return -1;
  }
  pay(team, c, sign) {
    for (let k = 0; k < 3; k++) this.res[team * 3 + k] -= sign * c[k];
  }
  clear(id) {
    this.job[id] = 0;
    this.jnode[id] = -1;
  }
  workers(ids) {
    const s = this.sim;
    return ids.filter((i) => i >= 0 && i < s.count && s.type[i] === 0).sort((a, b) => a - b);
  }
  gather(ids, node) {
    const n = this.nodes[node];
    if (!n || !n.alive) return;
    const s = this.sim;
    for (const i of this.workers(ids)) {
      if (n.type === NT_FIELD && this.fieldCount(node, i) >= FIELD_SLOTS) {
        this.msg("\xC5kern \xE4r full", s.team[i]);
        continue;
      }
      if (this.ctype[i] !== n.type) this.carry[i] = 0;
      this.ctype[i] = n.type;
      this.job[i] = 1;
      this.jnode[i] = node;
      this.jtry[i] = 0;
      this.orderTo(i, n.x, n.z);
    }
  }
  fieldCount(node, except = -1) {
    let c = 0;
    for (let i = 0; i < this.sim.count; i++) if (i !== except && this.job[i] >= 1 && this.job[i] <= 3 && this.jnode[i] === node) c++;
    return c;
  }
  orderTo(i, x, z) {
    this.sim.orderMove([i], x, z);
  }
  build(ids, kind, x, z) {
    const ws = this.workers(ids);
    if (!ws.length) return;
    const team = this.sim.team[ws[0]];
    if (kind < 1 || kind > 4) return;
    const why = this.canPlace(kind, x, z, team);
    if (why) {
      this.msg(why, team);
      return;
    }
    const lack = this.canAfford(team, BCOST[kind]);
    if (lack >= 0) {
      this.msg("F\xF6r lite " + RES[lack], team);
      return;
    }
    this.pay(team, BCOST[kind], 1);
    let b;
    if (kind === BK.field) b = this.addField(x, z, false, team);
    else {
      const [hw, hd] = BSIZE[kind];
      b = { id: this.buildings.length, kind, team, x, z, c: 1, s: 0, hw, hd, cz: 0, prog: 0, total: BTIME[kind] * 10, done: false, queue: [], timer: 0, rx: x, rz: z + hd + 2, rnode: -1, hp: BHP[kind] };
      this.buildings.push(b);
      this.stamp(b);
    }
    this.assist(ws, b.id);
  }
  assist(ids, bi) {
    const b = this.buildings[bi];
    if (!b || b.done || b.dead) return;
    for (const i of this.workers(ids)) {
      this.job[i] = 4;
      this.jnode[i] = bi;
      this.jtry[i] = 0;
      const p = this.edgePoint(b, this.sim.x[i] / FX, this.sim.z[i] / FX);
      this.orderTo(i, p.x, p.z);
    }
  }
  train(bi, ut) {
    const b = this.buildings[bi];
    if (!b || !b.done || b.dead) return;
    if (!(TRAINS[b.kind] ?? []).includes(ut)) return;
    if (b.queue.length >= 5) {
      this.msg("K\xF6n \xE4r full", b.team);
      return;
    }
    if (ut === 3 && this.sim.skifte.level[b.team] < 1) {
      this.msg("L\xF6pare kr\xE4ver Skifte I", b.team);
      return;
    }
    const lack = this.canAfford(b.team, UCOST[ut]);
    if (lack >= 0) {
      this.msg("F\xF6r lite " + RES[lack], b.team);
      return;
    }
    if (this.pop(b.team) >= this.popCap(b.team)) {
      this.msg("Bygg fler hus", b.team);
      return;
    }
    this.pay(b.team, UCOST[ut], 1);
    b.queue.push(ut);
    if (b.queue.length === 1) b.timer = UTIME[ut];
  }
  cancel(bi, slot) {
    const b = this.buildings[bi];
    if (!b || slot < 0 || slot >= b.queue.length) return;
    this.pay(b.team, UCOST[b.queue[slot]], -1);
    b.queue.splice(slot, 1);
    if (slot === 0 && b.queue.length) b.timer = UTIME[b.queue[0]];
  }
  rally(bi, x, z, node) {
    const b = this.buildings[bi];
    if (!b) return;
    b.rx = x;
    b.rz = z;
    b.rnode = node;
  }
  // --- tick
  nearestNode(type, x, z, maxD, from) {
    let best = -1, bd = maxD * maxD;
    for (let k = 0; k < this.nodes.length; k++) {
      const n = this.nodes[k];
      if (!n.alive || n.type !== type) continue;
      const d = (n.x - x) ** 2 + (n.z - z) ** 2;
      if (d < bd || d === bd && best >= 0 && k < best) {
        if (type === NT_FIELD && this.fieldCount(k, from) >= FIELD_SLOTS) continue;
        bd = d;
        best = k;
      }
    }
    return best;
  }
  dropoffFor(team, x, z) {
    let best = -1, bd = 1e18;
    for (const b of this.buildings) {
      if (b.dead || b.team !== team || !b.done || b.kind !== BK.hearth && b.kind !== BK.store) continue;
      const d = this.distToBld(b, x, z);
      if (d < bd) {
        bd = d;
        best = b.id;
      }
    }
    return best;
  }
  step() {
    const s = this.sim;
    const cnt = new Int32Array(this.buildings.length);
    for (let i = 0; i < s.count; i++) {
      if (!s.combat.alive[i]) continue;
      const j = this.job[i];
      if (!j) continue;
      const ux = s.x[i] / FX, uz = s.z[i] / FX;
      if (j === 1) {
        let n = this.nodes[this.jnode[i]];
        if (!n || !n.alive) {
          const k = n ? this.nearestNode(n.type, n.x, n.z, 12, i) : -1;
          if (k < 0) {
            this.job[i] = this.carry[i] ? 0 : 0;
            this.jnode[i] = -1;
            if (this.carry[i]) this.toDrop(i);
            continue;
          }
          this.jnode[i] = k;
          n = this.nodes[k];
          this.orderTo(i, n.x, n.z);
          this.jtry[i] = 0;
          continue;
        }
        if (s.ord[i] === 0) {
          if (Math.sqrt((n.x - ux) ** 2 + (n.z - uz) ** 2) <= n.reach) {
            this.job[i] = 2;
            this.jtimer[i] = 0;
          } else if (this.jtry[i]++ < 8) this.orderTo(i, n.x, n.z);
          else this.clear(i);
        }
      } else if (j === 2) {
        const n = this.nodes[this.jnode[i]];
        if (!n || !n.alive) {
          if (this.carry[i]) this.toDrop(i);
          else this.job[i] = 1;
          continue;
        }
        if (++this.jtimer[i] * FOLK[this.sim.folk[this.sim.team[i]]].gather[n.type === NT_FIELD ? 0 : n.type] >= GT[n.type] * 100) {
          this.jtimer[i] = 0;
          this.carry[i]++;
          this.ctype[i] = n.type === NT_FIELD ? NT_MAT : n.type;
          if (n.type !== NT_FIELD && --n.amt <= 0) {
            n.alive = false;
            this.events.push({ kind: "depleted", node: this.jnode[i] });
          }
          if (this.carry[i] >= CARRY) this.toDrop(i);
        }
      } else if (j === 3) {
        const b = this.buildings[this.jbld[i]];
        if (!b || b.dead) {
          this.toDrop(i);
          continue;
        }
        if (s.ord[i] === 0) {
          if (this.distToBld(b, ux, uz) <= 1.9) {
            const rk = this.ctype[i] === NT_FIELD ? 0 : this.ctype[i];
            this.res[s.team[i] * 3 + rk] += this.carry[i];
            this.carry[i] = 0;
            const n = this.nodes[this.jnode[i]];
            this.job[i] = 1;
            this.jtry[i] = 0;
            if (n && n.alive) this.orderTo(i, n.x, n.z);
            else {
              const k = n ? this.nearestNode(n.type, n.x, n.z, 12, i) : -1;
              if (k >= 0) {
                this.jnode[i] = k;
                this.orderTo(i, this.nodes[k].x, this.nodes[k].z);
              } else this.clear(i);
            }
          } else if (this.jtry[i]++ < 8) {
            const p = this.edgePoint(b, ux, uz);
            this.orderTo(i, p.x, p.z);
          } else this.clear(i);
        }
      } else if (j === 4) {
        const b = this.buildings[this.jnode[i]];
        if (!b || b.done || b.dead) {
          this.finishBuilder(i, b);
          continue;
        }
        if (s.ord[i] === 0) {
          if (this.distToBld(b, ux, uz) <= 1.9) this.job[i] = 5;
          else if (this.jtry[i]++ < 8) {
            const p = this.edgePoint(b, ux, uz);
            this.orderTo(i, p.x, p.z);
          } else this.clear(i);
        }
      } else if (j === 5) {
        const b = this.buildings[this.jnode[i]];
        if (!b || b.done || b.dead) {
          this.finishBuilder(i, b);
          continue;
        }
        cnt[b.id]++;
      }
    }
    for (const b of this.buildings) {
      if (b.dead) continue;
      if (!b.done && cnt[b.id]) {
        b.prog += PROG[Math.min(cnt[b.id], 7)];
        if (b.prog >= b.total) {
          b.done = true;
          b.prog = b.total;
          if (b.kind === BK.field) {
            const k = this.nodeOfField(b.id);
            if (k >= 0) this.nodes[k].alive = true;
          }
          this.events.push({ kind: "built", bld: b.id });
        }
      }
      if (b.done && b.queue.length) {
        if (--b.timer <= 0) {
          const ut = b.queue.shift();
          const id = this.spawnAt(b, ut);
          if (b.queue.length) b.timer = UTIME[b.queue[0]];
          if (id >= 0) {
            this.events.push({ kind: "trained", unit: id, bld: b.id });
            if (b.rnode >= 0 && ut === 0 && this.nodes[b.rnode]?.alive) this.gather([id], b.rnode);
            else if (b.rx !== b.x || b.rz !== b.z) this.sim.orderMove([id], b.rx, b.rz);
          }
        }
      }
    }
  }
  toDrop(i) {
    const s = this.sim;
    const ux = s.x[i] / FX, uz = s.z[i] / FX;
    const bi = this.dropoffFor(s.team[i], ux, uz);
    if (bi < 0) {
      this.job[i] = 0;
      return;
    }
    this.job[i] = 3;
    this.jbld[i] = bi;
    this.jtry[i] = 0;
    const p = this.edgePoint(this.buildings[bi], ux, uz);
    this.orderTo(i, p.x, p.z);
  }
  finishBuilder(i, b) {
    this.job[i] = 0;
    if (b && b.kind === BK.field && b.done) {
      const k = this.nodeOfField(b.id);
      if (k >= 0) this.gather([i], k);
    }
  }
  /** Förstör en byggnad: frigör rutorna och stoppar produktion. */
  destroy(bi) {
    const b = this.buildings[bi];
    if (!b || b.dead) return;
    b.dead = true;
    b.queue.length = 0;
    b.hp = 0;
    const g = this.sim.grid;
    if (b.kind !== BK.field) {
      const r = Math.max(b.hw, b.hd) + 1.2;
      const i0 = Math.floor(b.x - r - g.ox), i1 = Math.floor(b.x + r - g.ox), j0 = Math.floor(b.z - r - g.oz), j1 = Math.floor(b.z + r - g.oz);
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        if (i < 0 || j < 0 || i >= g.n || j >= g.n) continue;
        const cx = g.ox + i + 0.5, cz = g.oz + j + 0.5;
        if (this.distToBld(b, cx, cz) < 0.35) g.blocked[j * g.n + i] = 0;
      }
      this.sim.invalidateFlows();
    } else {
      const k = this.nodeOfField(bi);
      if (k >= 0) this.nodes[k].alive = false;
    }
    this.events.push({ kind: "destroyed", bld: bi });
  }
  /** Sätter ut en färdig byggnad direkt (utposter, AI-baser). */
  placeBuilding(kind, team, x, z) {
    if (this.canPlace(kind, x, z, team)) return null;
    const [hw, hd] = BSIZE[kind];
    const b = { id: this.buildings.length, kind, team, x, z, c: 1, s: 0, hw, hd, cz: 0, prog: 1, total: 1, done: true, queue: [], timer: 0, rx: x, rz: z + hd + 2, rnode: -1, hp: BHP[kind] };
    if (kind === BK.field) {
      this.buildings.push(b);
      this.nodes.push({ x, z, type: NT_FIELD, kind: "field", idx: b.id, amt: 1 << 28, alive: true, reach: 2.2, bld: b.id });
      return b;
    }
    this.buildings.push(b);
    this.stamp(b);
    return b;
  }
  spawnAt(b, ut) {
    const s = this.sim;
    const p = this.edgePoint(b, b.x + b.s * 20 + 0, b.z + b.c * 20);
    const c = s.cellOf(p.x, p.z);
    const cell = s.freeCell(c.i, c.j);
    const g = s.grid;
    return s.spawn(ut, b.team, g.ox + cell % g.n + 0.5, g.oz + (cell / g.n | 0) + 0.5);
  }
  /** Startjobb: två arbetare per åker, resten på närmaste träd. */
  autoStart(team) {
    const s = this.sim;
    const ws = [];
    for (let i = 0; i < s.count; i++) if (s.team[i] === team && s.type[i] === 0) ws.push(i);
    const hub = this.buildings.find((b) => b.team === team && b.kind === BK.hearth);
    if (!hub) return;
    const fields = this.nodes.map((n, k) => ({ n, k })).filter((o) => o.n.kind === "field" && o.n.alive && this.buildings[o.n.bld].team === team).sort((a, b) => (a.n.x - hub.x) ** 2 + (a.n.z - hub.z) ** 2 - ((b.n.x - hub.x) ** 2 + (b.n.z - hub.z) ** 2));
    let w = 0;
    for (const f of fields.slice(0, 2)) {
      this.gather(ws.slice(w, w + 2), f.k);
      w += 2;
    }
    const tk = this.nearestNode(NT_WOOD, hub.x, hub.z, 60, -1);
    if (tk >= 0) this.gather(ws.slice(w), tk);
  }
  idleWorkers(team) {
    const r = [];
    const s = this.sim;
    for (let i = 0; i < s.count; i++) if (s.team[i] === team && s.combat.alive[i] && s.type[i] === 0 && this.job[i] === 0 && s.ord[i] === 0) r.push(i);
    return r;
  }
  hash(mix) {
    for (let k = 0; k < 6; k++) mix(this.res[k]);
    for (const b of this.buildings) mix(b.hp);
    for (const n of this.nodes) {
      mix(n.amt);
      mix(n.alive ? 1 : 0);
    }
    for (const b of this.buildings) {
      mix(b.prog);
      mix(b.done ? 1 : 0);
      mix(b.queue.length);
      mix(b.timer);
    }
    for (let i = 0; i < this.sim.count; i++) {
      mix(this.job[i]);
      mix(this.carry[i]);
      mix(this.jnode[i]);
    }
  }
};

// src/sim/fog.ts
var Fog = class {
  constructor(sim, teams = 2) {
    this.sim = sim;
    this.version = 0;
    this.offs = /* @__PURE__ */ new Map();
    this.n = sim.grid.n;
    this.state = Array.from({ length: teams }, () => new Uint8Array(this.n * this.n));
  }
  disc(r) {
    let o = this.offs.get(r);
    if (o) return o;
    const l = [];
    for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) if (di * di + dj * dj <= r * r + 1) l.push(di, dj);
    o = Int32Array.from(l);
    this.offs.set(r, o);
    return o;
  }
  step() {
    const s = this.sim, n = this.n, g = s.grid;
    for (const st of this.state) for (let k = 0; k < st.length; k++) if (st[k] === 2) st[k] = 1;
    const mark = (team, wx, wz, r) => {
      const st = this.state[team];
      if (!st) return;
      const ci = Math.floor(wx - g.ox), cj = Math.floor(wz - g.oz);
      const o = this.disc(r);
      for (let k = 0; k < o.length; k += 2) {
        const i = ci + o[k], j = cj + o[k + 1];
        if (i < 0 || j < 0 || i >= n || j >= n) continue;
        st[j * n + i] = 2;
      }
    };
    for (let i = 0; i < s.count; i++) if (s.combat.alive[i]) mark(s.team[i], s.x[i] / FX, s.z[i] / FX, SIGHT[s.type[i]]);
    for (const b of s.eco.buildings) if (!b.dead && b.done && b.kind !== BK.field) mark(b.team, b.x, b.z, b.kind === BK.hearth ? 14 : b.kind === BK.tower ? 13 : 8);
    this.version++;
  }
  at(team, wx, wz) {
    const g = this.sim.grid, i = Math.floor(wx - g.ox), j = Math.floor(wz - g.oz);
    if (i < 0 || j < 0 || i >= this.n || j >= this.n) return 0;
    return this.state[team][j * this.n + i];
  }
  hash(mix) {
    for (const st of this.state) {
      let a = 0;
      for (let k = 0; k < st.length; k += 7) a = a * 3 + st[k] | 0;
      mix(a);
    }
  }
};

// src/sim/grid.ts
var GRID_N = 160;
function isWaterAt(x, z, sea) {
  return heightAt(x, z) < sea + 0.25 || inPond(x, z, -1.5 + 5 * sea);
}
function buildWorldGrid(withWater = true) {
  const n = GRID_N, ox = -80, oz = -80;
  const blocked2 = new Uint8Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = ox + i + 0.5, z = oz + j + 0.5;
    let b = withWater && isWaterAt(x, z, 0) || slopeAt(x, z) > 0.9;
    if (!b && footprintBlocked(x, z, 0.1)) b = true;
    blocked2[j * n + i] = b ? 1 : 0;
  }
  const sc = genScatter();
  const stamp = (x, z, r) => {
    const i0 = Math.floor(x - r - ox), i1 = Math.floor(x + r - ox), j0 = Math.floor(z - r - oz), j1 = Math.floor(z + r - oz);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      if (i < 0 || j < 0 || i >= n || j >= n) continue;
      const cx = ox + i + 0.5, cz = oz + j + 0.5;
      if (Math.hypot(cx - x, cz - z) <= r + 0.5) blocked2[j * n + i] = 1;
    }
  };
  for (const t of sc.trees) stamp(t.x, t.z, 0.45);
  for (const r of sc.rocks) if (r.s > 0.7) stamp(r.x, r.z, r.s * 0.85);
  return { n, ox, oz, blocked: blocked2 };
}
function emptyGrid(n) {
  return { n, ox: -n / 2, oz: -n / 2, blocked: new Uint8Array(n * n) };
}

// src/sim/skifte.ts
var SHIFT_COST = [[350, 250, 0], [600, 0, 400], [900, 500, 500], [1200, 800, 700]];
var MAXL = 4;
var ROMAN = ["I", "II", "III", "IV"];
var WARN_TICKS = 20 * 60;
var FOLLOW_TICKS = 20 * 50;
var EFTERSKEN = 20 * 90;
var VARIANT = ["V\xE5tt", "Torrt"];
var SEA_DELTA = [1.5, -1.2];
var Skifte = class {
  constructor(sim) {
    this.sim = sim;
    this.diff = null;
    this.changed = [];
    this.stage = 0;
    this.level = [0, 0];
    this.variants = [];
    this.sea = 0;
    this.lastDone = -1e9;
    this.pending = null;
    this.follow = [-1, -1];
    this.initWater = null;
    this.base = null;
    this.water = null;
  }
  init() {
    if (this.base) return;
    const g = this.sim.grid, n = g.n;
    this.base = buildWorldGrid(false).blocked;
    this.water = new Uint8Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) this.water[j * n + i] = isWaterAt(g.ox + i + 0.5, g.oz + j + 0.5, 0) ? 1 : 0;
    this.initWater = this.water.slice();
  }
  cost(team) {
    const lv = this.level[team];
    if (lv >= MAXL) return null;
    if (lv === this.stage) {
      if (this.pending || this.stage >= MAXL) return null;
      return SHIFT_COST[this.stage];
    }
    const c = SHIFT_COST[lv];
    const half = this.sim.tick - this.lastDone <= EFTERSKEN;
    return half ? c.map((v) => v >> 1) : c;
  }
  isLeader(team) {
    return this.level[team] === this.stage && this.stage < MAXL && !this.pending;
  }
  start(team, variant) {
    const e = this.sim.eco;
    const c = this.cost(team);
    if (!c || this.follow[team] >= 0) return;
    for (let k = 0; k < 3; k++) if (e.res[team * 3 + k] < c[k]) {
      e.msg("F\xF6r lite " + ["Mat", "Virke", "Malm"][[0, 1, 2].find((q) => e.res[team * 3 + q] < c[q])], team);
      return;
    }
    for (let k = 0; k < 3; k++) e.res[team * 3 + k] -= c[k];
    if (this.level[team] === this.stage) {
      this.pending = { team, variant: variant === 1 ? 1 : 0, at: this.sim.tick + WARN_TICKS };
      e.events.push({ kind: "shift", text: "warn", node: this.pending.variant, bld: this.stage });
    } else this.follow[team] = this.sim.tick + FOLLOW_TICKS;
  }
  step() {
    const s = this.sim;
    if (this.pending && s.tick >= this.pending.at) {
      const p = this.pending;
      this.pending = null;
      this.apply(p.variant);
      this.stage++;
      this.level[p.team] = this.stage;
      this.lastDone = s.tick;
      this.variants.push(p.variant);
      s.eco.events.push({ kind: "shift", text: "done", node: p.variant, bld: this.stage });
    }
    for (let t = 0; t < 2; t++) if (this.follow[t] >= 0 && s.tick >= this.follow[t]) {
      this.follow[t] = -1;
      this.level[t] = Math.min(this.stage, this.level[t] + 1);
      s.eco.events.push({ kind: "shift", text: "follow", unit: t });
    }
  }
  /** Ändrar kartan: havsnivå, vattenrutor, byggnader, fyndigheter och nya fyndigheter. */
  apply(variant) {
    this.init();
    const s = this.sim, g = s.grid, n = g.n, e = s.eco;
    const old = this.water;
    const base = this.base;
    const newSea = Math.max(-2.6, Math.min(3.2, this.sea + SEA_DELTA[variant]));
    const nw = new Uint8Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) nw[j * n + i] = isWaterAt(g.ox + i + 0.5, g.oz + j + 0.5, newSea) ? 1 : 0;
    const covered = (cx, cz) => {
      for (const b of e.buildings) {
        if (b.dead || b.kind === BK.field) continue;
        if (e.distToBld(b, cx, cz) < 0.6) return true;
      }
      return false;
    };
    const flooded = [], dried = [];
    for (let k = 0; k < n * n; k++) {
      if (old[k] === nw[k]) continue;
      const cx = g.ox + k % n + 0.5, cz = g.oz + (k / n | 0) + 0.5;
      if (nw[k]) {
        g.blocked[k] = 1;
        flooded.push(k);
      } else if (!base[k] && !covered(cx, cz)) {
        g.blocked[k] = 0;
        dried.push(k);
      }
    }
    if (!this.diff) this.diff = new Int8Array(n * n);
    for (let k = 0; k < n * n; k++) this.diff[k] = nw[k] === this.initWater[k] ? 0 : nw[k] ? 1 : -1;
    this.changed = [...flooded, ...dried].map((k) => ({ x: g.ox + k % n + 0.5, z: g.oz + (k / n | 0) + 0.5 }));
    this.water = nw;
    this.sea = newSea;
    s.invalidateFlows();
    for (const b of e.buildings) {
      if (b.dead) continue;
      const c = s.cellOf(b.x, b.z);
      if (c.i >= 0 && c.j >= 0 && c.i < n && c.j < n && nw[c.j * n + c.i] && old[c.j * n + c.i] === 0) e.destroy(b.id);
    }
    for (let i = 0; i < s.count; i++) {
      if (!s.combat.alive[i]) continue;
      if (s.blockedFx(s.x[i], s.z[i])) {
        const c = s.cellOf(s.x[i] / FX, s.z[i] / FX);
        const cell = s.freeCell(c.i, c.j);
        s.x[i] = s.px[i] = (g.ox + cell % n + 0.5) * FX | 0;
        s.z[i] = s.pz[i] = (g.oz + (cell / n | 0) + 0.5) * FX | 0;
        s.ord[i] = 0;
        e.clear(i);
      }
    }
    e.nodes.forEach((nd, k) => {
      if (!nd.alive || nd.kind === "field") return;
      const c = s.cellOf(nd.x, nd.z);
      const wet = c.i >= 0 && c.j >= 0 && nw[c.j * n + c.i] && !old[c.j * n + c.i];
      const dies = wet || variant === 1 && nd.kind === "bus" && nd.idx % 5 < 3 || variant === 0 && nd.kind === "ore" && heightAt(nd.x, nd.z) < newSea + 0.9;
      if (dies) {
        nd.alive = false;
        e.events.push({ kind: "depleted", node: k });
      }
    });
    const add = (cells, make, max, gap, ok) => {
      const picked = [];
      for (const k of cells) {
        if (picked.length >= max) break;
        if (!ok(k)) continue;
        const x = g.ox + k % n + 0.5, z = g.oz + (k / n | 0) + 0.5;
        if (picked.some((p) => Math.hypot(p.x - x, p.z - z) < gap)) continue;
        picked.push({ x, z });
        const nd = make(x, z);
        e.nodes.push(nd);
        e.events.push({ kind: "node", node: e.nodes.length - 1 });
      }
    };
    const freeNb = (k) => {
      let c = 0;
      for (const d of [1, -1, n, -n]) {
        const q = k + d;
        if (q >= 0 && q < n * n && !g.blocked[q]) c++;
      }
      return c;
    };
    if (variant === 1) add(dried, (x, z) => ({ x, z, type: NT_ORE, kind: "ore", idx: -1, amt: 500, alive: true, reach: 2.4, bld: -1 }), 6, 11, (k) => freeNb(k) >= 3);
    else add(flooded, (x, z) => ({ x, z, type: NT_MAT, kind: "reed", idx: -1, amt: 250, alive: true, reach: 2.6, bld: -1 }), 14, 7, (k) => freeNb(k) >= 1);
    void NT_FIELD;
  }
  hash(mix) {
    mix(this.stage);
    mix(this.level[0] * 3 + this.level[1]);
    mix(Math.round(this.sea * 100));
    mix(this.pending ? this.pending.at : 0);
  }
};

// src/sim/sim.ts
var TICK_HZ = 20;
var DT = 1 / TICK_HZ;
var FX = 256;
var SPEED = [1.4, 1.7, 1.9, 2.8, 1.9];
var TYPE_NAMES = ["worker", "holder", "slinger", "runner", "chief"];
var DX = [1, 1, 0, -1, -1, -1, 0, 1];
var DZ = [0, 1, 1, 1, 0, -1, -1, -1];
var DC = [10, 14, 10, 14, 10, 14, 10, 14];
var VX = [1, 0.70710678, 0, -0.70710678, -1, -0.70710678, 0, 0.70710678];
var VZ = [0, 0.70710678, 1, 0.70710678, 0, -0.70710678, -1, -0.70710678];
var Sim = class {
  constructor(gridIn, cap = 1200) {
    this.tick = 0;
    this.count = 0;
    this.log = [];
    this.queue = [];
    this.flows = /* @__PURE__ */ new Map();
    this.flowOrder = [];
    this.stats = { flowBuilds: 0, flowMs: 0 };
    this.ais = [];
    this.winner = -1;
    this.endTick = 0;
    /** Folk per lag: 0 Havsfolket (jämnt), 1 Skogsfolket, 2 Bergsfolket, 3 Strandfolket. */
    this.folk = [0, 0];
    this.reason = "";
    const grid = { n: gridIn.n, ox: gridIn.ox, oz: gridIn.oz, blocked: gridIn.blocked.slice() };
    this.grid = grid;
    this.cap = cap;
    const n = grid.n;
    this.eco = new Eco(this);
    this.combat = new Combat(this);
    this.fog = new Fog(this);
    this.skifte = new Skifte(this);
    const mk = () => new Int32Array(cap);
    this.x = mk();
    this.z = mk();
    this.px = mk();
    this.pz = mk();
    this.vx = mk();
    this.vz = mk();
    this.tx = mk();
    this.tz = mk();
    this.flowId = mk();
    this.lx = mk();
    this.lz = mk();
    this.type = new Uint8Array(cap);
    this.team = new Uint8Array(cap);
    this.ord = new Uint8Array(cap);
    this.stall = new Uint16Array(cap);
    this.los = new Uint8Array(cap);
    this.hn = (n >> 1) + 1;
    this.head = new Int32Array(this.hn * this.hn);
    this.next = new Int32Array(cap);
    this.near = new Uint8Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      if (grid.blocked[j * n + i]) continue;
      for (let d = 0; d < 8; d++) {
        const a = i + DX[d], b = j + DZ[d];
        if (a < 0 || b < 0 || a >= n || b >= n || grid.blocked[b * n + a]) {
          this.near[j * n + i] = 1;
          break;
        }
      }
    }
  }
  // --- rutnät
  cellOf(wx, wz) {
    const g = this.grid;
    return { i: Math.floor(wx - g.ox), j: Math.floor(wz - g.oz) };
  }
  isBlocked(wx, wz) {
    const g = this.grid, i = Math.floor(wx - g.ox), j = Math.floor(wz - g.oz);
    if (i < 0 || j < 0 || i >= g.n || j >= g.n) return true;
    return g.blocked[j * g.n + i] === 1;
  }
  blockedFx(fx, fz) {
    const g = this.grid, i = (fx >> 8) - g.ox, j = (fz >> 8) - g.oz;
    if (i < 0 || j < 0 || i >= g.n || j >= g.n) return true;
    return g.blocked[j * g.n + i] === 1;
  }
  nearestFree(i, j) {
    const g = this.grid, n = g.n;
    i = Math.min(n - 1, Math.max(0, i));
    j = Math.min(n - 1, Math.max(0, j));
    if (!g.blocked[j * n + i]) return j * n + i;
    for (let r = 1; r < 40; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
      if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
      const a = i + di, b = j + dj;
      if (a < 0 || b < 0 || a >= n || b >= n) continue;
      if (!g.blocked[b * n + a]) return b * n + a;
    }
    return j * n + i;
  }
  // --- enheter
  /** Hel match: byar och startenheter för båda lag. */
  setupMatch() {
    this.setupVillage();
    const e = this.eco;
    const mine = e.buildings.find((b) => b.team === 0 && b.kind === 4);
    const theirs = e.buildings.find((b) => b.team === 1 && b.kind === 0);
    const army = [0, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 2, 2, 3];
    const put = (team, cx, cz) => army.forEach((t, k) => {
      const c = this.cellOf(cx - 4 + k % 5 * 1.6, cz + Math.floor(k / 5) * 1.6);
      const cell = this.nearestFree(c.i, c.j);
      this.spawn(t, team, this.grid.ox + cell % this.grid.n + 0.5, this.grid.oz + (cell / this.grid.n | 0) + 0.5);
    });
    put(0, mine.x + Math.sin(-0.4) * 8.5, mine.z + Math.cos(-0.4) * 8.5);
    if (theirs) put(1, theirs.x, theirs.z + 9);
    e.autoStart(0);
    e.autoStart(1);
  }
  setupVillage() {
    this.eco.setupWorld(cosA, sinA);
  }
  spawn(type, team, wx, wz) {
    if (this.count >= this.cap) return -1;
    const id = this.count++;
    this.x[id] = this.px[id] = Math.round(wx * FX);
    this.z[id] = this.pz[id] = Math.round(wz * FX);
    this.type[id] = type;
    this.team[id] = team;
    this.combat.init(id, type);
    this.ord[id] = 0;
    this.flowId[id] = -1;
    this.vx[id] = this.vz[id] = 0;
    return id;
  }
  wx(id) {
    return this.x[id] / FX;
  }
  wz(id) {
    return this.z[id] / FX;
  }
  command(c) {
    this.queue.push(c);
  }
  // --- flödesfält (Dijkstra från målrutan)
  flowFor(cell) {
    const hit = this.flows.get(cell);
    if (hit) return hit;
    const g = this.grid, n = g.n, N = n * n, INF = 1073741823;
    const cost = new Int32Array(N).fill(INF);
    const heap = new Int32Array(N * 3);
    let hs = 0;
    const push = (k) => {
      let i = hs++;
      heap[i] = k;
      while (i > 0) {
        const p = i - 1 >> 1;
        if (heap[p] <= heap[i]) break;
        const t = heap[p];
        heap[p] = heap[i];
        heap[i] = t;
        i = p;
      }
    };
    const pop = () => {
      const top = heap[0];
      heap[0] = heap[--hs];
      let i = 0;
      for (; ; ) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < hs && heap[l] < heap[m]) m = l;
        if (r < hs && heap[r] < heap[m]) m = r;
        if (m === i) break;
        const t = heap[m];
        heap[m] = heap[i];
        heap[i] = t;
        i = m;
      }
      return top;
    };
    cost[cell] = 0;
    push(cell);
    while (hs > 0) {
      const k = pop();
      const idx = k & 65535, c = k >>> 16;
      if (c > cost[idx]) continue;
      const i = idx % n, j = idx / n | 0;
      for (let d = 0; d < 8; d++) {
        const a = i + DX[d], b = j + DZ[d];
        if (a < 0 || b < 0 || a >= n || b >= n) continue;
        const ni = b * n + a;
        if (g.blocked[ni]) continue;
        if (d & 1) {
          if (g.blocked[j * n + a] || g.blocked[b * n + i]) continue;
        }
        const nc = c + DC[d] + (this.near[ni] ? 5 : 0);
        if (nc < cost[ni]) {
          cost[ni] = nc;
          push(nc << 16 | ni);
        }
      }
    }
    const dir = new Uint8Array(N).fill(255);
    for (let idx = 0; idx < N; idx++) {
      if (cost[idx] >= INF || idx === cell) continue;
      const i = idx % n, j = idx / n | 0;
      let best = INF, bd = 255;
      for (let d = 0; d < 8; d++) {
        const a = i + DX[d], b = j + DZ[d];
        if (a < 0 || b < 0 || a >= n || b >= n) continue;
        const ni = b * n + a;
        if (cost[ni] >= INF || g.blocked[ni]) continue;
        if (d & 1) {
          if (g.blocked[j * n + a] || g.blocked[b * n + i]) continue;
        }
        if (cost[ni] < best) {
          best = cost[ni];
          bd = d;
        }
      }
      dir[idx] = bd;
    }
    const f = { dir, cost, key: cell };
    this.flows.set(cell, f);
    this.flowOrder.push(cell);
    this.stats.flowBuilds++;
    if (this.flowOrder.length > 24) {
      const old = this.flowOrder.shift();
      if (!this.activeFlow(old)) this.flows.delete(old);
      else this.flowOrder.push(old);
    }
    return f;
  }
  /** Jaktflöde mot målet, grovt rutat så att många jagare delar fält. */
  chaseFlow(i) {
    const c = this.cellOf(this.tx[i] / FX, this.tz[i] / FX);
    const q = this.nearestFree(c.i >> 2 << 2, c.j >> 2 << 2);
    return this.flows.get(q) ?? this.flowFor(q);
  }
  invalidateFlows() {
    this.flows.clear();
    this.flowOrder.length = 0;
  }
  freeCell(i, j) {
    return this.nearestFree(i, j);
  }
  activeFlow(cell) {
    for (let i = 0; i < this.count; i++) if (this.ord[i] && this.flowId[i] === cell) return true;
    return false;
  }
  /** Rak sikt över rutnätet (stegar 0,45 ruta). */
  losClear(x0, z0, x1, z1) {
    const dx = x1 - x0, dz = z1 - z0, d = Math.sqrt(dx * dx + dz * dz);
    if (d < 0.01) return true;
    const steps = Math.ceil(d / 0.45), sx = dx / steps, sz = dz / steps;
    for (let s = 1; s <= steps; s++) if (this.isBlocked(x0 + sx * s, z0 + sz * s)) return false;
    return true;
  }
  applyCmd(c) {
    const e = this.eco;
    if (c.type === "shift") {
      this.skifte.start(c.team ?? 0, c.kind ?? 0);
      return;
    }
    if (c.type === "attack") {
      this.combat.attack(c.ids, c.target ?? -1, c.tbld ?? -1);
      return;
    }
    if (c.type === "gather") {
      e.gather(c.ids, c.node);
      return;
    }
    if (c.type === "build") {
      e.build(c.ids, c.kind, c.x, c.z);
      return;
    }
    if (c.type === "assist") {
      e.assist(c.ids, c.bld);
      return;
    }
    if (c.type === "train") {
      e.train(c.bld, c.utype);
      return;
    }
    if (c.type === "cancel") {
      e.cancel(c.bld, c.slot);
      return;
    }
    if (c.type === "rally") {
      e.rally(c.bld, c.x, c.z, c.node ?? -1);
      return;
    }
    if (c.type === "stop") {
      for (const id of c.ids) if (id < this.count) {
        this.ord[id] = 0;
        e.clear(id);
        this.combat.drop(id);
        this.combat.amove[id] = 0;
      }
      return;
    }
    if (c.type === "move") {
      for (const id of c.ids) if (id >= 0 && id < this.count) {
        e.clear(id);
        this.combat.drop(id);
        this.combat.amove[id] = 0;
      }
      this.orderMove(c.ids, c.x, c.z);
      if (c.amove) this.combat.amoveTo(c.ids, c.x, c.z);
    }
  }
  /** Flytta enheter (utan att röra jobb). */
  orderMove(idsIn, x, z) {
    const c = { ids: idsIn, x, z };
    {
      const ids = c.ids.filter((i) => i >= 0 && i < this.count).sort((a, b) => a - b);
      if (!ids.length) return;
      const g = this.grid;
      const cc = this.cellOf(c.x, c.z);
      const cell = this.nearestFree(cc.i, cc.j);
      const ci = cell % g.n, cj = cell / g.n | 0;
      const cx = g.ox + ci + 0.5, cz = g.oz + cj + 0.5;
      const flow = this.flowFor(cell);
      const n = ids.length;
      const slots = [];
      const GA = 2.399963229728653;
      for (let k = 0, tries = 0; slots.length < n && tries < n * 14; tries++, k++) {
        const r = 0.95 * Math.sqrt(k + 0.5) * 0.9;
        const a = k * GA;
        const sx = c.x + 0 + r * cosA(a), sz = c.z + 0 + r * sinA(a);
        if (this.isBlocked(sx, sz)) continue;
        const sc = this.cellOf(sx, sz);
        const sci = sc.j * g.n + sc.i;
        if (sc.i < 0 || sc.j < 0 || sc.i >= g.n || sc.j >= g.n) continue;
        if (flow.cost[sci] > Math.round(r * 15 + 40)) continue;
        slots.push([sx, sz]);
      }
      while (slots.length < n) slots.push([cx, cz]);
      const order = ids.map((id) => ({ id, d: (this.x[id] / FX - cx) ** 2 + (this.z[id] / FX - cz) ** 2 })).sort((a, b) => a.d - b.d || a.id - b.id);
      order.forEach((o, k) => {
        const id = o.id;
        this.tx[id] = Math.round(slots[k][0] * FX);
        this.tz[id] = Math.round(slots[k][1] * FX);
        this.ord[id] = 1;
        this.flowId[id] = flow.key;
        this.stall[id] = 0;
        this.lx[id] = this.x[id];
        this.lz[id] = this.z[id];
      });
    }
  }
  step() {
    if (this.queue.length) {
      for (const c of this.queue) {
        this.log.push({ ...c, tick: this.tick });
        this.applyCmd(c);
      }
      this.queue.length = 0;
    }
    this.eco.step();
    this.combat.step();
    this.skifte.step();
    if (this.tick % 4 === 0) this.fog.step();
    if (this.winner < 0) {
      for (const a of this.ais) a.step();
      if (this.tick % 20 === 7) this.checkEnd();
    }
    const n = this.grid.n, g = this.grid, cnt = this.count;
    this.head.fill(-1);
    for (let i = 0; i < cnt; i++) {
      this.px[i] = this.x[i];
      this.pz[i] = this.z[i];
      if (!this.combat.alive[i]) continue;
      const hx = (this.x[i] >> 8) - g.ox >> 1, hz = (this.z[i] >> 8) - g.oz >> 1;
      const hi = Math.min(this.hn - 1, Math.max(0, hz)) * this.hn + Math.min(this.hn - 1, Math.max(0, hx));
      this.next[i] = this.head[hi];
      this.head[hi] = i;
    }
    const R = 0.85, R2 = R * R;
    for (let i = 0; i < cnt; i++) {
      if (!this.combat.alive[i]) {
        this.vx[i] = this.vz[i] = 0;
        continue;
      }
      const ux = this.x[i] / FX, uz = this.z[i] / FX;
      const speed = SPEED[this.type[i]];
      let sx = 0, sz = 0;
      const hx = (this.x[i] >> 8) - g.ox >> 1, hz = (this.z[i] >> 8) - g.oz >> 1;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        const a = hx + di, b = hz + dj;
        if (a < 0 || b < 0 || a >= this.hn || b >= this.hn) continue;
        for (let j = this.head[b * this.hn + a]; j !== -1; j = this.next[j]) {
          if (j === i) continue;
          const ddx = ux - this.x[j] / FX, ddz = uz - this.z[j] / FX, d2 = ddx * ddx + ddz * ddz;
          if (d2 >= R2) continue;
          let d = Math.sqrt(d2);
          let nx, nz;
          if (d < 1e-3) {
            const s = i * 2654435761 >>> 0 & 3;
            nx = s & 1 ? 1 : -1;
            nz = s & 2 ? 1 : -1;
            d = 1e-3;
          } else {
            nx = ddx / d;
            nz = ddz / d;
          }
          const w = (R - d) / R * (this.ord[j] ? 0.7 : 1) * (this.team[j] === this.team[i] ? 1 : 1.2);
          sx += nx * w;
          sz += nz * w;
        }
      }
      let mx = 0, mz = 0;
      if (this.ord[i]) {
        const tx = this.tx[i] / FX, tz = this.tz[i] / FX;
        const dx = tx - ux, dz = tz - uz;
        const dist = Math.sqrt(dx * dx + dz * dz);
        if ((this.tick + i) % 10 === 0) {
          const moved = Math.abs(this.x[i] - this.lx[i]) / FX + Math.abs(this.z[i] - this.lz[i]) / FX;
          this.lx[i] = this.x[i];
          this.lz[i] = this.z[i];
          if (moved < speed * 0.5 * 10 * DT) this.stall[i] += 10;
          else this.stall[i] = 0;
        }
        const chase = this.ord[i] === 2;
        if (!chase && (dist < 0.22 || dist < 3.2 && this.stall[i] >= 30 || this.stall[i] >= 120) || chase && this.stall[i] >= 120) {
          this.ord[i] = 0;
          this.stall[i] = 0;
          if (chase) this.combat.drop(i);
        } else {
          if ((this.tick + i) % 4 === 0) this.los[i] = this.losClear(ux, uz, tx, tz) ? 1 : 0;
          let dirx = dx / dist, dirz = dz / dist;
          if (!this.los[i]) {
            const f = this.ord[i] === 2 ? this.chaseFlow(i) : this.flows.get(this.flowId[i]) ?? this.flowFor(this.flowId[i]);
            if (f) {
              const fx = ux - g.ox - 0.5, fz = uz - g.oz - 0.5, i0 = Math.floor(fx), j0 = Math.floor(fz), tx2 = fx - i0, tz2 = fz - j0;
              let vx = 0, vz = 0, wsum = 0;
              for (let b = 0; b < 2; b++) for (let a = 0; a < 2; a++) {
                const ci = i0 + a, cj = j0 + b;
                if (ci < 0 || cj < 0 || ci >= n || cj >= n) continue;
                const d = f.dir[cj * n + ci];
                if (d === 255) continue;
                const w = (a ? tx2 : 1 - tx2) * (b ? tz2 : 1 - tz2) + 1e-3;
                vx += VX[d] * w;
                vz += VZ[d] * w;
                wsum += w;
              }
              if (wsum > 0) {
                const l = Math.sqrt(vx * vx + vz * vz);
                if (l > 1e-3) {
                  dirx = vx / l;
                  dirz = vz / l;
                }
              }
            }
          }
          const sp = Math.min(speed, dist / DT);
          mx = dirx * sp;
          mz = dirz * sp;
        }
      }
      const sk = this.ord[i] ? 2.2 : 1.6;
      mx += sx * sk;
      mz += sz * sk;
      const ml = Math.sqrt(mx * mx + mz * mz), cap = speed * 1.25;
      if (ml > cap) {
        mx = mx / ml * cap;
        mz = mz / ml * cap;
      }
      if (!this.ord[i] && ml < 0.12) {
        mx = 0;
        mz = 0;
      }
      let nxF = Math.round((ux + mx * DT) * FX), nzF = Math.round((uz + mz * DT) * FX);
      if (this.blockedFx(nxF, nzF)) {
        if (!this.blockedFx(nxF, this.z[i])) nzF = this.z[i];
        else if (!this.blockedFx(this.x[i], nzF)) nxF = this.x[i];
        else {
          nxF = this.x[i];
          nzF = this.z[i];
        }
      }
      this.vx[i] = nxF - this.x[i];
      this.vz[i] = nzF - this.z[i];
      this.x[i] = nxF;
      this.z[i] = nzF;
    }
    this.tick++;
  }
  defeated(team) {
    for (const b of this.eco.buildings) if (b.team === team && !b.dead && b.done && (b.kind === 0 || b.kind === 4)) return false;
    return true;
  }
  /** Datorn ger upp när härden är borta, armén nästan slut och tre minuter gått: ingen jakt på gömda arbetare. */
  capitulates(team) {
    if (!this.ais.some((a) => a.team === team) || this.tick < 20 * 60 * 3) return false;
    if (this.eco.buildings.some((b) => b.team === team && !b.dead && b.done && b.kind === 0)) return false;
    let sol = 0;
    for (let i = 0; i < this.count; i++) if (this.team[i] === team && this.combat.alive[i] && this.type[i] !== 0) sol++;
    return sol < 3;
  }
  checkEnd() {
    const d0 = this.defeated(0), d1 = this.defeated(1);
    const end = (w, r) => {
      this.winner = w;
      this.endTick = this.tick;
      this.reason = r;
    };
    if (d1) end(0, "bas");
    else if (d0) end(1, "bas");
    else if (this.capitulates(1)) end(0, "kapitulation");
    else if (this.capitulates(0)) end(1, "kapitulation");
  }
  /** FNV-1a över alla enheters tillstånd. */
  hash() {
    let h = 2166136261;
    const mix = (v) => {
      h ^= v & 255;
      h = Math.imul(h, 16777619);
      h ^= v >> 8 & 255;
      h = Math.imul(h, 16777619);
      h ^= v >> 16 & 255;
      h = Math.imul(h, 16777619);
      h ^= v >> 24 & 255;
      h = Math.imul(h, 16777619);
    };
    mix(this.folk[0] * 4 + this.folk[1]);
    mix(this.tick);
    mix(this.count);
    mix(this.winner);
    this.eco.hash(mix);
    this.combat.hash(mix);
    this.fog.hash(mix);
    this.skifte.hash(mix);
    for (let i = 0; i < this.count; i++) {
      mix(this.x[i]);
      mix(this.z[i]);
      mix(this.ord[i]);
      mix(this.tx[i]);
      mix(this.tz[i]);
    }
    return h >>> 0;
  }
  /** Antal enheter som står i ett hinder just nu. */
  inBlocked() {
    let c = 0;
    for (let i = 0; i < this.count; i++) if (this.combat.alive[i] && this.isBlocked(this.x[i] / FX, this.z[i] / FX)) c++;
    return c;
  }
  moving() {
    let c = 0;
    for (let i = 0; i < this.count; i++) if (this.combat.alive[i] && this.ord[i]) c++;
    return c;
  }
};
var TBL = 1024;
var COS = new Float64Array(TBL);
var SIN = new Float64Array(TBL);
(() => {
  const TWO_PI = 6.283185307179586;
  for (let i = 0; i < TBL; i++) {
    let a = i / TBL * TWO_PI;
    if (a > 3.141592653589793) a -= TWO_PI;
    let s = 0, c = 0, ts = a, tc = 1;
    for (let k = 0; k < 14; k++) {
      s += ts;
      c += tc;
      ts = -ts * a * a / ((2 * k + 2) * (2 * k + 3));
      tc = -tc * a * a / ((2 * k + 1) * (2 * k + 2));
    }
    SIN[i] = s;
    COS[i] = c;
  }
})();
function idxOf(a) {
  const t = a / 6.283185307179586;
  const f = t - Math.floor(t);
  return Math.floor(f * TBL) & TBL - 1;
}
function cosA(a) {
  return COS[idxOf(a)];
}
function sinA(a) {
  return SIN[idxOf(a)];
}

// src/sim/ai.ts
var LEVELS = [
  { name: "L\xE4rling", workers: 14, wave0: 11, waveGrow: 3, grace: 20 * 60 * 6.5, period: 24, barracks: 1 },
  { name: "Ges\xE4ll", workers: 22, wave0: 16, waveGrow: 4, grace: 20 * 60 * 5, period: 12, barracks: 2 },
  { name: "M\xE4stare", workers: 34, wave0: 24, waveGrow: 6, grace: 20 * 60 * 4, period: 6, barracks: 3 }
];
var PERSONAS = ["Vargen", "Bonden"];
function makeCfg(level, persona) {
  const b = LEVELS[level];
  if (persona === 0) return { ...b, name: b.name + " (Vargen)", workers: b.workers - 1, wave0: b.wave0, waveGrow: b.waveGrow, grace: Math.round(b.grace * 0.9), barracks: b.barracks };
  return { ...b, name: b.name + " (Bonden)", workers: b.workers + 6, wave0: b.wave0 + 6, waveGrow: b.waveGrow + 2, grace: Math.round(b.grace * 1.25) };
}
var Ai = class {
  constructor(sim, team, cfg) {
    this.sim = sim;
    this.team = team;
    this.cfg = cfg;
    this.waving = false;
    this.launched = 0;
    /** Skiften: leder när kartan ändras första gången efter 4,5 min och andra efter 9 min; följer annars efter ledaren. */
    this.saving = false;
    this.thr = cfg.wave0;
  }
  persona() {
    return this.cfg.name.includes("Bonden") ? 1 : 0;
  }
  skifte() {
    this.saving = false;
    const s = this.sim, sk = s.skifte, t = this.team;
    const c = sk.cost(t);
    if (!c || sk.follow[t] >= 0) return;
    const e = s.eco, afford = [0, 1, 2].every((k) => e.res[t * 3 + k] >= c[k] + 40);
    if (sk.level[t] < sk.stage) {
      if (afford) this.cmd({ type: "shift", ids: [], kind: 0 });
      else this.saving = true;
      return;
    }
    const when = 20 * 60 * [4.5, 9, 14, 19][sk.stage];
    if (s.tick < when) return;
    if (!afford) {
      this.saving = true;
      return;
    }
    this.cmd({ type: "shift", ids: [], kind: sk.stage === 0 ? this.persona() : 1 - (sk.variants[sk.stage - 1] ?? 0) });
  }
  cmd(c) {
    this.sim.command({ ...c, ai: true, team: this.team });
  }
  spot(kind, hx, hz) {
    const e = this.sim.eco;
    for (let r = 9; r < 34; r += 2.5) for (let a = 0; a < 6.3; a += 0.45) {
      const x = Math.round((hx + Math.cos(a) * r) * 2) / 2, z = Math.round((hz + Math.sin(a) * r) * 2) / 2;
      if (!e.canPlace(kind, x, z, this.team)) return { x, z };
    }
    return null;
  }
  step() {
    const s = this.sim, e = s.eco, t = this.team, cfg = this.cfg;
    if ((s.tick + t * 3) % cfg.period !== 0) return;
    this.skifte();
    const hearth = e.buildings.find((b) => b.team === t && b.kind === BK.hearth && b.done && !b.dead);
    const res = (k) => e.res[t * 3 + k];
    const afford = (c) => res(0) >= c[0] && res(1) >= c[1] && res(2) >= c[2];
    const ws = [], sol = [];
    const cnt = [0, 0, 0, 0];
    const types = [0, 0, 0, 0, 0];
    for (let i = 0; i < s.count; i++) {
      if (s.team[i] !== t || !s.combat.alive[i]) continue;
      types[s.type[i]]++;
      if (s.type[i] === 0) {
        ws.push(i);
        const j = e.job[i];
        if (j >= 1 && j <= 3 && e.jnode[i] >= 0) cnt[e.nodes[e.jnode[i]].type]++;
      } else sol.push(i);
    }
    const idle = ws.filter((i) => e.job[i] === 0 && s.ord[i] === 0);
    const bars = e.buildings.filter((b) => b.team === t && b.kind === BK.barracks && !b.dead);
    const home = hearth ?? bars[0];
    const hx = home ? home.x : 0, hz = home ? home.z : 0;
    const building = e.buildings.some((b) => b.team === t && !b.done && !b.dead && b.kind !== BK.field);
    if (hearth && ws.length + hearth.queue.length < cfg.workers && hearth.queue.length < 2 && afford(UCOST[0]) && e.pop(t) < e.popCap(t)) this.cmd({ type: "train", ids: [], bld: hearth.id, utype: 0 });
    const needHouse = e.pop(t) + 4 >= e.popCap(t) && e.popCap(t) < 150;
    const builder = () => idle[0] ?? ws.find((i) => e.job[i] === 1 || e.job[i] === 2);
    if (!building && home && ws.length && !(this.saving && !needHouse)) {
      if (needHouse && res(1) >= BCOST[BK.house][1]) {
        const p = this.spot(BK.house, hx, hz), b = builder();
        if (p && b !== void 0) {
          this.cmd({ type: "build", ids: ws.filter((i) => i === b || e.job[i] === 2 && Math.hypot(s.x[i] / FX - p.x, s.z[i] / FX - p.z) < 20).slice(0, 3), kind: BK.house, x: p.x, z: p.z });
        }
      } else if (bars.length < cfg.barracks && res(1) >= BCOST[BK.barracks][1] + 20 && ws.length >= 8) {
        const p = this.spot(BK.barracks, hx, hz), b = builder();
        if (p && b !== void 0) this.cmd({ type: "build", ids: [b, ws[ws.length - 1]], kind: BK.barracks, x: p.x, z: p.z });
      }
    }
    const nField = e.buildings.filter((b) => b.team === t && b.kind === BK.field && !b.dead).length;
    if (!building && !this.saving && home && res(1) >= 60 && cnt[NT_MAT] + cnt[NT_FIELD] > nField * FIELD_SLOTS - 1 && ws.length >= 8) {
      const p = this.spot(BK.field, hx, hz), b = builder();
      if (p && b !== void 0 && nField < 6) this.cmd({ type: "build", ids: [b], kind: BK.field, x: p.x, z: p.z });
    }
    const stores = e.buildings.filter((b) => b.team === t && b.kind === BK.store && !b.dead).length;
    if (!building && !this.saving && res(1) >= 60 && stores < 4 && ws.length >= 8) {
      let far = -1, fd = 15;
      for (const w of ws) {
        const j = e.job[w];
        if (j < 1 || j > 3) continue;
        const nd = e.nodes[e.jnode[w]];
        if (!nd || nd.type === NT_ORE) continue;
        let dmin = 1e9;
        for (const b of e.buildings) if (b.team === t && !b.dead && b.done && (b.kind === BK.hearth || b.kind === BK.store)) dmin = Math.min(dmin, e.distToBld(b, nd.x, nd.z));
        if (dmin > fd) {
          fd = dmin;
          far = e.jnode[w];
        }
      }
      if (far >= 0) {
        const nd = e.nodes[far];
        let placed = false;
        for (let r = 4; r < 11 && !placed; r += 1.5) for (let a = 0; a < 6.3 && !placed; a += 0.5) {
          const x = Math.round((nd.x + Math.cos(a) * r) * 2) / 2, z = Math.round((nd.z + Math.sin(a) * r) * 2) / 2;
          if (!e.canPlace(BK.store, x, z, t)) {
            const near = ws.filter((i) => (e.job[i] === 1 || e.job[i] === 2) && Math.hypot(s.x[i] / FX - nd.x, s.z[i] / FX - nd.z) < 14).slice(0, 2);
            if (near.length) {
              this.cmd({ type: "build", ids: near, kind: BK.store, x, z });
              placed = true;
            }
          }
        }
      }
    }
    const total = Math.max(1, ws.length);
    const want = this.saving ? [0.4, 0.5, 0.1] : [0.6, 0.28, 0.12];
    for (const w of idle) {
      let bt = NT_MAT, bd = -9;
      for (const ty of [NT_MAT, NT_WOOD, NT_ORE]) {
        if (ty === NT_ORE && bars.length === 0) continue;
        const def = want[ty] * total - (cnt[ty] + (ty === NT_MAT ? cnt[NT_FIELD] : 0));
        if (def > bd) {
          bd = def;
          bt = ty;
        }
      }
      let k = bt === NT_MAT ? e.nearestNode(NT_FIELD, hx, hz, 40, w) : -1;
      const bush = bt === NT_MAT ? e.nearestNode(NT_MAT, hx, hz, 45, w) : -1;
      if (bt === NT_MAT && bush >= 0 && (k < 0 || cnt[NT_FIELD] > cnt[NT_MAT])) k = bush;
      if (bt !== NT_MAT) k = e.nearestNode(bt, hx, hz, 70, w);
      if (k < 0) k = e.nearestNode(NT_WOOD, hx, hz, 80, w);
      if (k >= 0) {
        this.cmd({ type: "gather", ids: [w], node: k });
        cnt[e.nodes[k].type]++;
      }
    }
    for (const b of bars) {
      if (!b.done || b.queue.length >= 2 || this.saving && e.pop(t) > 14) continue;
      const order = types[1] * 0.5 <= types[2] * 0.83 ? [1, 2, 3] : [2, 1, 3];
      if (types[3] * 5 > (types[1] + types[2] + 3) * 1.5) order.splice(order.indexOf(3), 1);
      for (const u of order) if (afford(UCOST[u]) && e.pop(t) < e.popCap(t) && (ws.length >= Math.min(cfg.workers, 12) || res(0) > 250)) {
        this.cmd({ type: "train", ids: [], bld: b.id, utype: u });
        types[u]++;
        break;
      }
    }
    const foes = this.sim.eco.buildings.filter((b) => b.team !== t && !b.dead && b.kind !== BK.field);
    let threat = -1;
    const mine = e.buildings.filter((b) => b.team === t && !b.dead && b.kind !== BK.field);
    if (mine.length) for (let i = 0; i < s.count && threat < 0; i++) {
      if (s.team[i] === t || !s.combat.alive[i]) continue;
      for (const b of mine) if (Math.hypot(s.x[i] / FX - b.x, s.z[i] / FX - b.z) < 18) {
        threat = i;
        break;
      }
    }
    const free = sol.filter((i) => s.combat.tgt[i] < 0 && s.combat.tgtB[i] < 0 && s.ord[i] !== 2);
    if (threat >= 0) {
      const ids = free.filter((i) => !s.combat.amove[i] || s.ord[i] === 0);
      if (ids.length) this.cmd({ type: "move", ids, x: s.x[threat] / FX, z: s.z[threat] / FX, amove: true });
      return;
    }
    const known = s.tick > 20 * 60 * 3.5 || foes.some((b) => s.fog.at(t, b.x, b.z) > 0);
    if (!this.waving && sol.length >= Math.max(5, this.thr - Math.max(0, Math.floor((s.tick - cfg.grace) / (20 * 60 * 2))) * 2) && s.tick >= cfg.grace && known && foes.length) {
      this.waving = true;
      this.launched = sol.length;
      this.thr += cfg.waveGrow;
    }
    if (this.waving) {
      if (sol.length < Math.max(3, this.launched * 0.3) || !foes.length) {
        this.waving = false;
        return;
      }
      let cx = 0, cz = 0;
      for (const i of sol) {
        cx += s.x[i] / FX;
        cz += s.z[i] / FX;
      }
      cx /= sol.length;
      cz /= sol.length;
      let best = foes[0], bd = 1e18;
      for (const b of foes) {
        const d = (b.x - cx) ** 2 + (b.z - cz) ** 2 - (b.kind === BK.hearth ? 400 : 0);
        if (d < bd) {
          bd = d;
          best = b;
        }
      }
      const ids = free.filter((i) => s.ord[i] === 0 || !s.combat.amove[i]);
      if (ids.length) this.cmd({ type: "move", ids, x: best.x, z: best.z, amove: true });
    }
  }
};
export {
  Ai,
  BCOST,
  BHP,
  BK,
  BNAME,
  BONUS,
  BSIZE,
  BTIME,
  CARRY,
  CD,
  Combat,
  DMG,
  DT,
  EFTERSKEN,
  ENEMY_SITE,
  Eco,
  FIELD_SLOTS,
  FOLK,
  FOLLOW_TICKS,
  FX,
  GRID_N,
  HP,
  LEVELS,
  MAXL,
  NT_FIELD,
  NT_MAT,
  NT_ORE,
  NT_WOOD,
  PERSONAS,
  POP_BASE,
  POP_HOUSE,
  POP_MAX,
  RANGE,
  RES,
  ROMAN,
  SEA_DELTA,
  SHIFT_COST,
  SIGHT,
  SPEED,
  Sim,
  Skifte,
  TICK_HZ,
  TRAINS,
  TYPE_NAMES,
  UCOST,
  UTIME,
  VARIANT,
  WARN_TICKS,
  buildWorldGrid,
  emptyGrid,
  isWaterAt,
  makeCfg,
  reseed,
  resetScatter
};
