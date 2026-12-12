import type { Sim } from './sim';
import { cost, buildTime, projects } from './coast';
import { PLAY } from '../world';

export const harborActions = [
  ...projects.map((p) => p.title),
  'Ge löfte',
  'Skicka hjälp',
  'Virke',
  'Malm',
  'Pausa handel',
];
export const harborHints = [
  'Öppnar sjöhandel. Varje tur kostar 10 mat. Leveransen går till basens förråd.',
  'Ger 8 mat var tionde sekund när hamnen är öppen.',
  'Skyddar hamnen även vid högt vatten.',
  'Öppnar en passage över kanalen för båda arméerna.',
  'Öppnar farleden vid lågvatten och kortar båtturen från 30 till 20 s. Skär av strandvägen.',
  'Skyddar mot första högvattnet. Ger 4 extra mat per skörd då.',
  'Flyttar lagret inåt land och skyddar det vid högvatten. Trafiken stannar under flytten.',
  'Lova 60 mat inom 90 s. Uppfyllt löfte ger bättre pris och större laster. Brutet löfte höjer priserna.',
  'Lämna 60 mat innan tiden går ut. Kräver öppen hamn.',
  'Nästa färja hämtar virke.',
  'Nästa färja hämtar malm.',
  'Stoppa nya handelsresor. Fisket fortsätter.',
];
export const partners = ['Fyrön', 'Skogsby'];
const second = 20;
export type Port = ReturnType<typeof port>;
function port(x: number, z: number) {
  return {
    x,
    z,
    done: projects.map(() => false),
    work: -1,
    ready: 0,
    trust: 50,
    pledge: 0,
    deadline: 0,
    order: 1,
    cargo: 0,
    amount: 0,
    journey: 0,
    travel: 0,
    deliveries: 0,
    afterFlood: 0,
    fish: 0,
    blocked: false,
    cut: false,
    blockadeTicks: 0,
    opening: 0,
    last: '',
    lastTick: 0,
  };
}
export function price(s: Sim, t: number, k: number) {
  return cost({ folk: s.folk[t], trust: s.harbor.ports[t].trust }, k);
}
export function seconds(s: Sim, t: number, k: number) {
  return buildTime({ folk: s.folk[t] }, k);
}
export function amount(p: Port, resource: number) {
  return (resource === 1 ? 32 : 22) + (p.trust >= 75 ? 10 : p.trust < 40 ? -6 : 0);
}
export function protects(p: Port, sea: number) {
  return sea <= 0 || p.done[2] || p.done[6] || (p.done[5] && sea <= 1.5);
}
export function closure(p: Port, sea: number) {
  if (!p.done[0]) return 'Ingen kaj';
  if (p.blocked) return 'Blockad';
  if (p.cut) return 'Landvägen bruten';
  if (p.work === 6) return 'Lagerflytt';
  if (!protects(p, sea)) return 'Översvämmat';
  if (sea < 0 && !p.done[4]) return 'Lågvatten';
  return '';
}
// Mät vägen från hamnens gård till en fungerande bas. Både vatten och byggnader räknas.
function connected(s: Sim, team: number, x: number, z: number) {
  const g = s.grid,
    n = g.n,
    home = s.eco.buildings.find((b) => b.team === team && !b.dead && b.done && b.kind === 0);
  if (!home) return false;
  const start = (Math.floor(z) - g.oz) * n + Math.floor(x) - g.ox;
  if (g.blocked[start]) return false;
  const seen = new Uint8Array(n * n),
    q = new Int32Array(n * n);
  let tail = 1;
  q[0] = start;
  seen[start] = 1;
  for (let h = 0; h < tail; h++) {
    const k = q[h],
      i = k % n,
      j = Math.floor(k / n);
    if (Math.abs(i + g.ox + 0.5 - home.x) <= 9 && Math.abs(j + g.oz + 0.5 - home.z) <= 9) return true;
    for (const a of [i > 0 ? k - 1 : -1, i < n - 1 ? k + 1 : -1, k - n, k + n]) {
      if (a >= 0 && a < n * n && !seen[a] && !g.blocked[a]) {
        seen[a] = 1;
        q[tail++] = a;
      }
    }
  }
  return false;
}
export class Harbors {
  ports: Port[] = [];
  constructor(private sim: Sim) {}
  setup() {
    if (this.ports.length) return;
    const s = this.sim,
      g = s.grid,
      n = g.n;
    if (!g.water || !s.eco.startSites[1]) return;
    // En naturlig vik per lag på västkusten, med fri yta för en tre rutor bred kanal.
    const sites: Port[] = [];
    const cover = new Map<Port, number>();
    for (let j = 0; j < n; j++) {
      const z = g.oz + j + 0.5;
      if (Math.abs(z) > PLAY - 12) continue;
      let i = 0;
      while (i < n && g.water[j * n + i]) i++;
      if (i < 14 || i >= n - 15 || g.ox + i >= -5) continue;
      const x = g.ox + i + 0.5;
      if (x - 14 < -PLAY) continue;
      let clear = true;
      for (let dz = -1; dz <= 1; dz++)
        for (let dx = 0; dx <= 9; dx++) {
          const k = (j + dz) * n + i + dx;
          if (g.terrain?.[k] || s.eco.occupied(k)) clear = false;
        }
      if (
        s.eco.buildings.some(
          (b) => !b.dead && Math.abs(z - b.z) < b.hd + 3.4 && x + 4 > b.x - b.hw && x - 4 < b.x + b.hw,
        )
      )
        continue;
      if (clear && !g.blocked[(j + 3) * n + i + 7]) {
        const site = port(x, z);
        // En fri förgrund gör kajen synlig från standardkameran.
        let obstructions = 0;
        for (let dz = 2; dz <= 7; dz++)
          for (let dx = -3; dx <= 9; dx++) {
            const k = (j + dz) * n + i + dx;
            if (g.terrain?.[k] || s.eco.occupied(k)) obstructions++;
          }
        const foreground = s.eco.nodes.some(
          (a) => ['pin', 'cyp', 'oli'].includes(a.kind) && Math.abs(a.x - x) < 5 && a.z > z && a.z < z + 10,
        );
        cover.set(site, Math.min(1300, obstructions * 65) + (foreground ? 1500 : 0));
        sites.push(site);
      }
    }
    for (const t of [0, 1]) {
      const home = s.eco.startSites[t]!;
      const dist = (p: Port) => (p.x - home.x) ** 2 + (p.z - home.z) ** 2 + cover.get(p)!;
      const chosen = sites
        .filter((p) => this.ports.every((o) => Math.abs(p.z - o.z) >= 18))
        .sort((a, b) => dist(a) - dist(b))
        .find((p) => connected(s, t, p.x + 7, p.z + 3));
      if (!chosen) {
        this.ports = [];
        return;
      }
      this.ports.push(chosen);
    }
  }
  reserved(x: number, z: number) {
    return this.ports.some((p) => x >= p.x - 1 && x <= p.x + 10 && Math.abs(z - p.z) <= 4);
  }
  channel(x: number, z: number) {
    return this.ports.find((p) => p.done[4] && x >= p.x - 13.5 && x < p.x + 9.5 && Math.abs(z - p.z) < 1.5);
  }
  bridge(x: number, z: number) {
    const p = this.channel(x, z);
    return !!p && p.done[3] && Math.abs(x - p.x - 6) < 1.5;
  }
  // Farleden är vatten även när en bro gör rutan framkomlig till fots.
  syncGrid() {
    const s = this.sim,
      g = s.grid;
    if (!g.water) return;
    for (const p of this.ports)
      if (p.done[4]) {
        for (let dx = -13; dx <= 9; dx++)
          for (let dz = -1; dz <= 1; dz++) {
            const x = p.x + dx,
              z = p.z + dz,
              k = (Math.floor(z) - g.oz) * g.n + Math.floor(x) - g.ox;
            g.water[k] = 1;
            g.blocked[k] = Number(!this.bridge(x, z) || s.eco.occupied(k));
          }
      }
    s.invalidateFlows();
  }
  reason(t: number, k: number) {
    const s = this.sim,
      p = this.ports[t];
    if (!p || s.winner >= 0 || !Number.isInteger(k) || !harborActions[k]) return 'Ogiltigt val';
    if (k === 0 && p.done[0]) return 'Kaj färdig';
    if (k !== 0 && !p.done[0]) return 'Bygg en kaj först';
    if (k === 7) return p.pledge ? 'Avtalet är redan behandlat' : '';
    if (k === 8) {
      if (p.pledge !== 1) return 'Ge ett löfte först';
      if (s.tick >= p.deadline) return 'Tiden har gått ut';
      return closure(p, s.skifte.sea) || (s.eco.res[t * 3] < 60 ? 'Det behövs 60 mat' : '');
    }
    if (k >= 9) return '';
    if (p.done[k]) return 'Färdig';
    if (p.work >= 0) return 'Invänta bygget';
    if (k === 3 && !p.done[4]) return 'Gräv en kanal först';
    if (s.eco.res[t * 3 + 1] < price(s, t, k)) return 'Mer virke behövs';
    return '';
  }
  private note(t: number, text: string) {
    const p = this.ports[t];
    p.last = text;
    p.lastTick = this.sim.tick;
    this.sim.eco.msg(text, t);
  }
  act(t: number, k: number) {
    const s = this.sim,
      p = this.ports[t],
      why = this.reason(t, k);
    if (why) {
      s.eco.msg(why, t);
      return;
    }
    if (k === 7) {
      p.pledge = 1;
      p.deadline = s.tick + 90 * second;
      this.note(t, partners[t] + ' väntar på 60 mat.');
    } else if (k === 8) {
      p.pledge = 2;
      p.trust = 80;
      s.eco.res[3 * t] -= 60;
      this.note(t, 'Avtal klart · +10 per last och −10 virke per bygge');
    } else if (k >= 9) p.order = k === 11 ? 0 : k - 8;
    else {
      s.eco.res[3 * t + 1] -= price(s, t, k);
      p.work = k;
      p.ready = s.tick + seconds(s, t, k) * second;
      this.note(t, projects[k].title + ' påbörjad');
    }
  }
  private blocked(t: number) {
    const s = this.sim,
      p = this.ports[t];
    let control = 0;
    for (let i = 0; i < s.count; i++) {
      if (!s.combat.alive[i] || !s.type[i]) continue;
      if ((s.wx(i) - p.x - 5) ** 2 + (s.wz(i) - p.z) ** 2 < 100) control += s.team[i] === t ? -1 : 1;
    }
    return control >= 2;
  }
  step() {
    const s = this.sim;
    for (const [t, p] of this.ports.entries()) {
      if (p.work >= 0 && s.tick >= p.ready) {
        const k = p.work;
        p.done[k] = true;
        p.work = -1;
        if (k === 3 || k === 4) {
          this.syncGrid();
          if (k === 4) s.relocateBlocked();
        }
        if (k === 0) {
          p.opening = s.tick;
          p.cut = !connected(s, t, p.x + 7, p.z + 3);
        }
        this.note(t, projects[k].title + ' klar');
      }
      if (!p.done[0]) continue;
      if (p.pledge === 1 && s.tick >= p.deadline) {
        p.trust = 20;
        p.pledge = 3;
        this.note(t, 'Brutet löfte · dyrare byggen och mindre laster');
      }
      if (s.tick % second === 0 || s.skifte.lastDone === s.tick || p.ready === s.tick) {
        const block = this.blocked(t);
        if (block !== p.blocked) {
          p.blocked = block;
          this.note(t, block ? 'Blockad i hamnen! Skicka soldater.' : 'Blockaden är hävd.');
        }
        if (s.tick % 100 === 0 || s.skifte.lastDone === s.tick || p.ready === s.tick)
          p.cut = !connected(s, t, p.x + 7, p.z + 3);
      }
      if (p.blocked) p.blockadeTicks++;
      if (closure(p, s.skifte.sea)) continue;
      const base = t * 3,
        r = s.eco.res;
      if (s.tick % (10 * second) === 0) {
        const fish = (p.done[1] ? 8 : 0) + (p.done[5] && s.skifte.sea > 0 ? 4 : 0);
        r[base] += fish;
        p.fish += fish;
      }
      if (p.cargo) {
        if (++p.journey >= p.travel) {
          r[base + p.cargo] += p.amount;
          p.deliveries++;
          if (s.skifte.sea > 0) p.afterFlood++;
          p.cargo = 0;
          p.journey = 0;
        }
      } else if (p.order && r[base] >= 10) {
        r[base] -= 10;
        p.cargo = p.order;
        p.amount = amount(p, p.order);
        p.travel = (p.done[4] ? 20 : 30) * second;
      }
    }
  }
  hash(mix: (n: number) => void) {
    for (const p of this.ports) {
      for (const v of [
        p.x * 2,
        p.z * 2,
        p.work,
        p.ready,
        p.trust,
        p.pledge,
        p.deadline,
        p.order,
        p.cargo,
        p.amount,
        p.journey,
        p.travel,
        p.deliveries,
        p.afterFlood,
        p.fish,
        p.blockadeTicks,
        p.opening,
      ])
        mix(v);
      for (const v of [...p.done, p.cut, p.blocked]) mix(+v);
    }
  }
}
