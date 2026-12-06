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
  constructor(grid, cap = 1200) {
    this.grid = grid;
    this.tick = 0;
    this.count = 0;
    this.log = [];
    this.queue = [];
    this.flows = /* @__PURE__ */ new Map();
    this.flowOrder = [];
    this.stats = { flowBuilds: 0, flowMs: 0 };
    this.cap = cap;
    const n = grid.n;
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
  spawn(type, team, wx, wz) {
    if (this.count >= this.cap) return -1;
    const id = this.count++;
    this.x[id] = this.px[id] = Math.round(wx * FX);
    this.z[id] = this.pz[id] = Math.round(wz * FX);
    this.type[id] = type;
    this.team[id] = team;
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
    if (c.type === "stop") {
      for (const id of c.ids) if (id < this.count) {
        this.ord[id] = 0;
      }
      return;
    }
    if (c.type === "move") {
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
    const n = this.grid.n, g = this.grid, cnt = this.count;
    this.head.fill(-1);
    for (let i = 0; i < cnt; i++) {
      this.px[i] = this.x[i];
      this.pz[i] = this.z[i];
      const hx = (this.x[i] >> 8) - g.ox >> 1, hz = (this.z[i] >> 8) - g.oz >> 1;
      const hi = Math.min(this.hn - 1, Math.max(0, hz)) * this.hn + Math.min(this.hn - 1, Math.max(0, hx));
      this.next[i] = this.head[hi];
      this.head[hi] = i;
    }
    const R = 0.85, R2 = R * R;
    for (let i = 0; i < cnt; i++) {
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
        if (dist < 0.22 || dist < 3.2 && this.stall[i] >= 30 || this.stall[i] >= 120) {
          this.ord[i] = 0;
          this.stall[i] = 0;
        } else {
          if ((this.tick + i) % 4 === 0) this.los[i] = this.losClear(ux, uz, tx, tz) ? 1 : 0;
          let dirx = dx / dist, dirz = dz / dist;
          if (!this.los[i]) {
            const f = this.flows.get(this.flowId[i]);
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
    mix(this.tick);
    mix(this.count);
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
    for (let i = 0; i < this.count; i++) if (this.isBlocked(this.x[i] / FX, this.z[i] / FX)) c++;
    return c;
  }
  moving() {
    let c = 0;
    for (let i = 0; i < this.count; i++) if (this.ord[i]) c++;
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

// src/scatter.ts
var cache = null;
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

// src/sim/grid.ts
var GRID_N = 160;
function buildWorldGrid() {
  const n = GRID_N, ox = -80, oz = -80;
  const blocked2 = new Uint8Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = ox + i + 0.5, z = oz + j + 0.5;
    const h = heightAt(x, z);
    let b = h < 0.25 || slopeAt(x, z) > 0.9 || inPond(x, z, -1.5);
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
export {
  DT,
  FX,
  GRID_N,
  SPEED,
  Sim,
  TICK_HZ,
  TYPE_NAMES,
  buildWorldGrid,
  emptyGrid
};
