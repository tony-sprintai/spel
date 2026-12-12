// src/sim/coast.ts
var chapters = ["Den sista f\xE4rjan", "Saltets pris", "Barnen vid sundet"];
var settlements = ["Salthamn", "H\xF6jden"];
var projects = [
  { title: "Kaj", cost: 65, duration: 32, tip: "En kaj p\xE5 varje sida \xF6ppnar f\xE4rjan n\xE4r v\xE4gen bryts." },
  { title: "Fiskeb\xE5t", cost: 42, duration: 25, tip: "Kr\xE4ver kaj. Ger 3 extra mat var tionde sekund." },
  {
    title: "Vall",
    cost: 145,
    duration: 55,
    tip: "Skyddar b\xE5da sidors v\xE4g vid normalt h\xF6gvatten. Skyddar ditt lager."
  },
  { title: "H\xF6gbro", cost: 195, duration: 80, tip: "T\xE5l alla floder. B\xE5da byarna f\xE5r fri passage." },
  {
    title: "Kanal",
    cost: 70,
    duration: 35,
    tip: "Med kaj kan du trafikera andra stranden utan en andra kaj. Ger 2 extra mat per fiske."
  },
  {
    title: "P\xE5lhus",
    cost: 55,
    duration: 30,
    tip: "R\xE4ddar lagret och ger 3 mat fr\xE5n odling i br\xE4ckt vatten var tionde sekund vid flod."
  },
  {
    title: "Flytta lager",
    cost: 40,
    duration: 25,
    tip: "Skyddar maten och r\xE4ddar familjerna. Sk\xF6rden stannar under flytten."
  }
];
var jobs = ["Mat", "Virke", "Handel"];
var folkSkill = [
  "Vall \u221240 virke",
  "Flytt f\xF6r 10 virke p\xE5 10 s",
  "Kaj \u221225 virke",
  "P\xE5lhus \u221230 virke"
];
var actions = [...jobs, ...projects.map((p) => p.title), "Ge l\xF6fte", "Leverera"];
var duration = 600;
function weekId(date = /* @__PURE__ */ new Date()) {
  return Math.floor((date.getTime() - Date.UTC(2026, 0, 5)) / 6048e5);
}
function town(folk, reputation, saved) {
  return {
    folk,
    food: saved ? 95 : 65,
    wood: 72,
    people: 30,
    focus: 0,
    trust: reputation,
    done: projects.map(() => false),
    work: -1,
    ready: 0,
    promise: 0,
    lost: false,
    deliveries: 0,
    exports: 0,
    bonus: 0,
    hunger: 0,
    previous: saved
  };
}
function createCoast(mode, chapter = 0, folk = 0, memory, week = weekId()) {
  const weekly = mode === "weekly";
  if (weekly) {
    chapter = 0;
    folk = (week % 4 + 4) % 4;
    memory = void 0;
  }
  const seed = weekly ? Math.abs(week * 7919 + 17) : 73;
  const tideAt = weekly ? 300 + seed % 61 : [360, 300, 240][chapter];
  const towns = [0, 1].map(
    (i) => town(mode === "duel" ? folk : (folk + 2 * i) % 4, memory?.trust[i] ?? 50, !!memory?.saved[i])
  );
  return {
    v: 1,
    mode,
    seed,
    chapter,
    week,
    towns,
    sec: 0,
    tideAt,
    tide: 0,
    previousRoute: memory?.route ?? "",
    freight: [],
    log: [],
    interrupted: 0,
    rescued: 0,
    restored: -1,
    connected: 0,
    broken: 0,
    surge: false,
    end: "",
    winner: -1,
    nextShipment: 20,
    lostStores: 0
  };
}
function cost(t, k) {
  const special = [2, 6, 0, 5][t.folk];
  const discount = k === special ? [40, 30, 25, 30][t.folk] : 0;
  return Math.max(5, projects[k].cost - discount + (t.trust < 40 ? 15 : t.trust >= 75 ? -10 : 0));
}
function buildTime(t, k) {
  return k === 6 && t.folk === 1 ? 10 : projects[k].duration;
}
function route(s) {
  if (s.towns.some((t) => t.done[3])) return "H\xF6gbro";
  if (!s.tide) return "Landv\xE4g";
  if (s.tide === 1 && s.towns.some((t) => t.done[2])) return "Vallv\xE4g";
  if (s.towns.some((t) => t.done[4] && t.done[0])) return "Kanal";
  if (s.towns.every((t) => t.done[0])) return "F\xE4rja";
  return "";
}
function protectedStore(t) {
  return t.done[2] || t.done[5] || t.done[6];
}
function note(s, text) {
  s.log.push({
    at: s.sec,
    text,
    route: route(s),
    people: s.towns[0].people + s.towns[1].people,
    food: s.towns[0].food + s.towns[1].food,
    tide: s.tide
  });
}
function request(s, i) {
  const t = s.towns[i];
  const amount2 = (i ? 45 : 35) + (t.trust < 40 ? 10 : 0);
  const reward = i ? "70 virke" : t.done[0] || t.work === 0 ? "65 virke" : "en f\xE4rdig kaj";
  return { amount: amount2, resource: i ? "virke" : "mat", reward, name: i ? "Skogsby" : "Fyr\xF6n" };
}
function reason(s, side, action) {
  const t = s.towns[side];
  if (!t || !Number.isInteger(action) || !actions[action] || s.end) return "Ogiltigt val";
  if (action < 3) return "";
  if (action === 10) {
    if (s.mode === "duel") return "Inga avtal i duell";
    if (t.promise) return "L\xF6ftet \xE4r redan behandlat";
    if (s.sec < 90 || s.sec >= s.tideAt) return "Erbjudandet g\xE4ller fr\xE5n 1:30 till f\xF6rsta floden";
    return "";
  }
  if (action === 11) {
    if (t.promise !== 1) return "Ge f\xF6rst ett l\xF6fte";
    if ((side ? t.wood : t.food) < request(s, side).amount) return "Otillr\xE4ckligt f\xF6rr\xE5d";
    return "";
  }
  const k = action - 3;
  if (t.done[k]) return "F\xE4rdig";
  if (k === 3 && s.towns.some((o) => o.done[3] || o.work === 3)) return "H\xF6gbron \xE4r gemensam";
  if (t.work >= 0) return "Byggarna \xE4r upptagna";
  if ((k === 1 || k === 4) && !t.done[0]) return "Bygg en kaj f\xF6rst";
  if (k === 6 && t.lost) return "Lagret \xE4r f\xF6rst\xF6rt";
  if (t.wood < cost(t, k)) return "Mer virke beh\xF6vs";
  return "";
}
function act(s, side, action) {
  if (reason(s, side, action)) return false;
  const t = s.towns[side], n = settlements[side];
  if (action < 3) {
    t.focus = action;
    return true;
  }
  if (action === 10) {
    t.promise = 1;
    note(s, n + " lovade att hj\xE4lpa " + request(s, side).name);
  } else if (action === 11) {
    const req = request(s, side);
    if (side) {
      t.wood -= req.amount;
      t.wood += 70;
    } else {
      t.food -= req.amount;
      if (t.done[0] || t.work === 0) t.wood += 65;
      else t.done[0] = true;
    }
    t.promise = 2;
    t.trust = Math.min(100, t.trust + 30);
    note(s, req.name + " tackade " + n + " \xB7 f\xF6rtroende +30");
  } else {
    const k = action - 3;
    t.wood -= cost(t, k);
    t.work = k;
    t.ready = s.sec + buildTime(t, k);
  }
  return true;
}
function score(s, side) {
  const t = s.towns[side];
  return t.people * 10 + t.exports * 8 + t.deliveries * 4 + t.trust + Math.min(100, t.food) + t.bonus;
}
function memoryOf(s) {
  return {
    trust: s.towns.map((t) => t.trust),
    saved: s.towns.map((t) => !t.lost),
    route: route(s),
    chapter: s.chapter,
    folk: s.towns[0].folk
  };
}
function partner(s) {
  const t = s.towns[1];
  if (s.sec >= 90 && s.sec < s.tideAt && t.wood >= 45 && !t.promise) {
    act(s, 1, 10);
    act(s, 1, 11);
  }
  if (t.work < 0) {
    if (!t.done[0]) act(s, 1, 3);
    else if (!t.done[6] && !t.lost) act(s, 1, 9);
    else if (!t.done[1]) act(s, 1, 4);
  }
  t.focus = t.food < (s.tide ? 72 : 48) ? 0 : t.wood < 70 ? 1 : 2;
}
function flood(s, tide) {
  s.tide = tide;
  const crossing = route(s);
  for (const cargo of s.freight) cargo.route = crossing;
  if (!tide) {
    note(s, "Vattnet drar sig tillbaka");
    return;
  }
  for (const [i, t] of s.towns.entries()) {
    if (t.promise === 1) {
      t.promise = 3;
      t.trust = Math.max(0, t.trust - 30);
      note(s, settlements[i] + " br\xF6t sitt l\xF6fte \xB7 f\xF6rtroende \u221230");
    }
    if (!protectedStore(t) && !t.lost) {
      t.lost = true;
      t.food = Math.floor(t.food / 2);
      t.people -= Math.min(5, t.people);
      s.lostStores++;
      note(s, settlements[i] + " f\xF6rlorade lagret och halva maten");
    }
  }
  if (!crossing) {
    s.interrupted += s.freight.length;
    s.freight = [];
  }
  note(s, (tide === 2 ? "Stormflod" : "Flod") + " \xB7 " + (crossing || "leden \xE4r bruten"));
}
function supplies(s, t) {
  if (t.people <= 0) return;
  const harvest = t.work === 6 ? 0 : t.focus === 0 ? 10 : t.focus === 1 ? 1 : 4;
  const fish = t.done[1] ? t.done[4] ? 5 : 3 : 0;
  t.food += harvest + fish + (s.tide && t.done[5] ? 3 : 0) - 6 - (s.chapter === 1 ? 1 : 0) - (s.tide ? s.tide === 2 ? 6 : 3 : 0);
  t.wood += t.focus === 1 ? 8 : t.focus === 0 ? 1 : 3;
  if (t.food < 0) {
    t.hunger++;
    t.people = Math.max(0, t.people - 2);
    t.food = 0;
  }
}
function maxLoss(s) {
  return s.mode === "weekly" || s.chapter > 0 ? 0 : 1;
}
function nextFlood(s) {
  if (s.sec < s.tideAt) return s.tideAt;
  return (s.chapter === 2 || s.mode === "weekly") && s.sec < 540 ? 540 : 0;
}
function outlook(s) {
  const end = Math.min(duration, s.sec + 60);
  const copy2 = structuredClone(s);
  while (copy2.sec < end && !copy2.end) stepCoast(copy2);
  return { route: route(copy2), shortages: copy2.towns.map((t, i) => t.hunger > s.towns[i].hunger) };
}
function stepCoast(s) {
  if (s.end) return;
  const sec = ++s.sec;
  if ((s.mode === "solo" || s.mode === "weekly") && sec % 5 === 0) partner(s);
  s.towns.forEach((t, i) => {
    if (t.work >= 0 && sec >= t.ready) {
      t.done[t.work] = true;
      note(s, settlements[i] + " \xB7 " + projects[t.work].title + " klar");
      t.work = -1;
    }
  });
  if (sec === 90 && s.mode !== "duel") note(s, "Fyr\xF6n och Skogsby ber om hj\xE4lp");
  if (sec === s.tideAt - 60) note(s, "Fyren varnar \xB7 en minut kvar");
  if (sec === s.tideAt) flood(s, 1);
  if (s.chapter === 2 || s.mode === "weekly") {
    if (sec === 420) flood(s, 0);
    if (sec === 480) {
      s.surge = true;
      note(s, "Stormflod om en minut \xB7 vallen r\xE4cker inte");
    }
    if (sec === 540) flood(s, 2);
  }
  if (sec % 10 === 0) for (const t of s.towns) supplies(s, t);
  const road = route(s);
  if (road) for (const cargo of s.freight) cargo.route = road;
  if (sec >= s.tideAt) {
    if (road) {
      s.connected++;
      if (s.restored < 0) {
        s.restored = sec;
        note(s, "F\xF6rbindelsen fungerar via " + road.toLowerCase());
      }
    } else s.broken++;
  }
  for (const ship of s.freight) {
    if (sec !== ship.arrival) continue;
    const source = s.towns[ship.from], target = s.towns[1 - ship.from];
    source.exports++;
    target.food += ship.amount;
    target.deliveries++;
    if (sec >= s.tideAt) {
      source.bonus += 6;
      s.rescued++;
    }
  }
  s.freight = s.freight.filter((o) => o.arrival > sec);
  if (sec >= s.nextShipment && sec + 16 <= duration) {
    s.nextShipment += 20;
    if (!road) s.interrupted++;
    else
      s.towns.forEach((t, i) => {
        const amount2 = t.focus === 2 ? 10 : 5;
        if (t.food < 18 + amount2 || !t.people) return;
        if (t.focus === 2) {
          t.wood += 5;
          t.bonus += 5;
        }
        t.food -= amount2;
        s.freight.push({ from: i, sent: sec, route: road, arrival: sec + 16, amount: amount2 });
      });
  }
  if (sec === duration || s.towns.some((t) => !t.people)) {
    if (s.mode === "duel") {
      s.winner = score(s, 0) === score(s, 1) ? -1 : Number(score(s, 1) > score(s, 0));
      s.end = s.winner < 0 ? "Lika po\xE4ng" : settlements[s.winner] + " vinner";
    } else {
      const ok = road && s.rescued >= 4 && s.towns.every((t) => t.people >= 20 && t.food > 0) && s.broken <= 100 && s.lostStores <= maxLoss(s);
      s.winner = ok ? 0 : 1;
      s.end = ok ? "Kusten \xF6verlevde" : "F\xF6rs\xF6rjningen brast";
    }
    note(s, s.end);
  }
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

// src/mapsize.ts
var MAP_SIZE = (globalThis.__MAP | 0) === 1 ? 1 : 0;
var HALF = MAP_SIZE ? 104 : 80;
var GRID_N = HALF * 2;
var PLAY_R = MAP_SIZE ? 98 : 70;
var SCATTER_R = MAP_SIZE ? 112 : 95;
var SCATTER_TRIES = MAP_SIZE ? 21e3 : 14e3;

// src/world.ts
var PLAY = PLAY_R;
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
function footprintBlocked(x, z, margin = 0, only) {
  for (const f of FOOT) {
    if (only && f.id !== only) continue;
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
  const N = GRID_N, O = -HALF;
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
  const LIM = HALF - 18, DMIN = MAP_SIZE ? 80 : 44, DMAX = MAP_SIZE ? 135 : 90, DIDEAL = MAP_SIZE ? 108 : 62;
  for (let z = -LIM; z <= LIM; z += 3) for (let x = -LIM; x <= LIM; x += 3) {
    const d = Math.hypot(x - 4, z);
    if (d < DMIN || d > DMAX) continue;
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
    for (let j = z - O - 6; j < z - O + 6 && good; j++)
      for (let i = x - O - 7; i < x - O + 7; i++)
        if (!ok[j * N + i] || !seen[j * N + i]) {
          good = false;
          break;
        }
    if (!good) continue;
    const sc = Math.min(d, MAP_SIZE ? 120 : 70) - sl * 2 - Math.abs(d - DIDEAL) * 0.2;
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

// src/sim/harbor.ts
var harborActions = [
  ...projects.map((p) => p.title),
  "Ge l\xF6fte",
  "Skicka hj\xE4lp",
  "Virke",
  "Malm",
  "Pausa handel"
];
var harborHints = [
  "\xD6ppnar sj\xF6handel. Varje tur kostar 10 mat. Leveransen g\xE5r till basens f\xF6rr\xE5d.",
  "Ger 8 mat var tionde sekund n\xE4r hamnen \xE4r \xF6ppen.",
  "Skyddar hamnen \xE4ven vid h\xF6gt vatten.",
  "\xD6ppnar en passage \xF6ver kanalen f\xF6r b\xE5da arm\xE9erna.",
  "\xD6ppnar farleden vid l\xE5gvatten och kortar b\xE5tturen fr\xE5n 30 till 20 s. Sk\xE4r av strandv\xE4gen.",
  "Skyddar mot f\xF6rsta h\xF6gvattnet. Ger 4 extra mat per sk\xF6rd d\xE5.",
  "Flyttar lagret in\xE5t land och skyddar det vid h\xF6gvatten. Trafiken stannar under flytten.",
  "Lova 60 mat inom 90 s. Uppfyllt l\xF6fte ger b\xE4ttre pris och st\xF6rre laster. Brutet l\xF6fte h\xF6jer priserna.",
  "L\xE4mna 60 mat innan tiden g\xE5r ut. Kr\xE4ver \xF6ppen hamn.",
  "N\xE4sta f\xE4rja h\xE4mtar virke.",
  "N\xE4sta f\xE4rja h\xE4mtar malm.",
  "Stoppa nya handelsresor. Fisket forts\xE4tter."
];
var partners = ["Fyr\xF6n", "Skogsby"];
var second = 20;
function port(x, z) {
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
    last: "",
    lastTick: 0
  };
}
function price(s, t, k) {
  return cost({ folk: s.folk[t], trust: s.harbor.ports[t].trust }, k);
}
function seconds(s, t, k) {
  return buildTime({ folk: s.folk[t] }, k);
}
function amount(p, resource) {
  return (resource === 1 ? 32 : 22) + (p.trust >= 75 ? 10 : p.trust < 40 ? -6 : 0);
}
function protects(p, sea) {
  return sea <= 0 || p.done[2] || p.done[6] || p.done[5] && sea <= 1.5;
}
function closure(p, sea) {
  if (!p.done[0]) return "Ingen kaj";
  if (p.blocked) return "Blockad";
  if (p.cut) return "Landv\xE4gen bruten";
  if (p.work === 6) return "Lagerflytt";
  if (!protects(p, sea)) return "\xD6versv\xE4mmat";
  if (sea < 0 && !p.done[4]) return "L\xE5gvatten";
  return "";
}
function connected(s, team, x, z) {
  const g = s.grid, n = g.n, home = s.eco.buildings.find((b) => b.team === team && !b.dead && b.done && b.kind === 0);
  if (!home) return false;
  const start = (Math.floor(z) - g.oz) * n + Math.floor(x) - g.ox;
  if (g.blocked[start]) return false;
  const seen = new Uint8Array(n * n), q = new Int32Array(n * n);
  let tail = 1;
  q[0] = start;
  seen[start] = 1;
  for (let h = 0; h < tail; h++) {
    const k = q[h], i = k % n, j = Math.floor(k / n);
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
var Harbors = class {
  constructor(sim) {
    this.sim = sim;
    this.ports = [];
  }
  setup() {
    if (this.ports.length) return;
    const s = this.sim, g = s.grid, n = g.n;
    if (!g.water || !s.eco.startSites[1]) return;
    const sites = [];
    const cover = /* @__PURE__ */ new Map();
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
      if (s.eco.buildings.some(
        (b) => !b.dead && Math.abs(z - b.z) < b.hd + 3.4 && x + 4 > b.x - b.hw && x - 4 < b.x + b.hw
      ))
        continue;
      if (clear && !g.blocked[(j + 3) * n + i + 7]) {
        const site = port(x, z);
        let obstructions = 0;
        for (let dz = 2; dz <= 7; dz++)
          for (let dx = -3; dx <= 9; dx++) {
            const k = (j + dz) * n + i + dx;
            if (g.terrain?.[k] || s.eco.occupied(k)) obstructions++;
          }
        const foreground = s.eco.nodes.some(
          (a) => ["pin", "cyp", "oli"].includes(a.kind) && Math.abs(a.x - x) < 5 && a.z > z && a.z < z + 10
        );
        cover.set(site, Math.min(1300, obstructions * 65) + (foreground ? 1500 : 0));
        sites.push(site);
      }
    }
    for (const t of [0, 1]) {
      const home = s.eco.startSites[t];
      const dist = (p) => (p.x - home.x) ** 2 + (p.z - home.z) ** 2 + cover.get(p);
      const chosen = sites.filter((p) => this.ports.every((o) => Math.abs(p.z - o.z) >= 18)).sort((a, b) => dist(a) - dist(b)).find((p) => connected(s, t, p.x + 7, p.z + 3));
      if (!chosen) {
        this.ports = [];
        return;
      }
      this.ports.push(chosen);
    }
  }
  reserved(x, z) {
    return this.ports.some((p) => x >= p.x - 1 && x <= p.x + 10 && Math.abs(z - p.z) <= 4);
  }
  channel(x, z) {
    return this.ports.find((p) => p.done[4] && x >= p.x - 13.5 && x < p.x + 9.5 && Math.abs(z - p.z) < 1.5);
  }
  bridge(x, z) {
    const p = this.channel(x, z);
    return !!p && p.done[3] && Math.abs(x - p.x - 6) < 1.5;
  }
  // Farleden är vatten även när en bro gör rutan framkomlig till fots.
  syncGrid() {
    const s = this.sim, g = s.grid;
    if (!g.water) return;
    for (const p of this.ports)
      if (p.done[4]) {
        for (let dx = -13; dx <= 9; dx++)
          for (let dz = -1; dz <= 1; dz++) {
            const x = p.x + dx, z = p.z + dz, k = (Math.floor(z) - g.oz) * g.n + Math.floor(x) - g.ox;
            g.water[k] = 1;
            g.blocked[k] = Number(!this.bridge(x, z) || s.eco.occupied(k));
          }
      }
    s.invalidateFlows();
  }
  reason(t, k) {
    const s = this.sim, p = this.ports[t];
    if (!p || s.winner >= 0 || !Number.isInteger(k) || !harborActions[k]) return "Ogiltigt val";
    if (k === 0 && p.done[0]) return "Kaj f\xE4rdig";
    if (k !== 0 && !p.done[0]) return "Bygg en kaj f\xF6rst";
    if (k === 7) return p.pledge ? "Avtalet \xE4r redan behandlat" : "";
    if (k === 8) {
      if (p.pledge !== 1) return "Ge ett l\xF6fte f\xF6rst";
      if (s.tick >= p.deadline) return "Tiden har g\xE5tt ut";
      return closure(p, s.skifte.sea) || (s.eco.res[t * 3] < 60 ? "Det beh\xF6vs 60 mat" : "");
    }
    if (k >= 9) return "";
    if (p.done[k]) return "F\xE4rdig";
    if (p.work >= 0) return "Inv\xE4nta bygget";
    if (k === 3 && !p.done[4]) return "Gr\xE4v en kanal f\xF6rst";
    if (s.eco.res[t * 3 + 1] < price(s, t, k)) return "Mer virke beh\xF6vs";
    return "";
  }
  note(t, text) {
    const p = this.ports[t];
    p.last = text;
    p.lastTick = this.sim.tick;
    this.sim.eco.msg(text, t);
  }
  act(t, k) {
    const s = this.sim, p = this.ports[t], why = this.reason(t, k);
    if (why) {
      s.eco.msg(why, t);
      return;
    }
    if (k === 7) {
      p.pledge = 1;
      p.deadline = s.tick + 90 * second;
      this.note(t, partners[t] + " v\xE4ntar p\xE5 60 mat.");
    } else if (k === 8) {
      p.pledge = 2;
      p.trust = 80;
      s.eco.res[3 * t] -= 60;
      this.note(t, "Avtal klart \xB7 +10 per last och \u221210 virke per bygge");
    } else if (k >= 9) p.order = k === 11 ? 0 : k - 8;
    else {
      s.eco.res[3 * t + 1] -= price(s, t, k);
      p.work = k;
      p.ready = s.tick + seconds(s, t, k) * second;
      this.note(t, projects[k].title + " p\xE5b\xF6rjad");
    }
  }
  blocked(t) {
    const s = this.sim, p = this.ports[t];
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
        this.note(t, projects[k].title + " klar");
      }
      if (!p.done[0]) continue;
      if (p.pledge === 1 && s.tick >= p.deadline) {
        p.trust = 20;
        p.pledge = 3;
        this.note(t, "Brutet l\xF6fte \xB7 dyrare byggen och mindre laster");
      }
      if (s.tick % second === 0 || s.skifte.lastDone === s.tick || p.ready === s.tick) {
        const block = this.blocked(t);
        if (block !== p.blocked) {
          p.blocked = block;
          this.note(t, block ? "Blockad i hamnen! Skicka soldater." : "Blockaden \xE4r h\xE4vd.");
        }
        if (s.tick % 100 === 0 || s.skifte.lastDone === s.tick || p.ready === s.tick)
          p.cut = !connected(s, t, p.x + 7, p.z + 3);
      }
      if (p.blocked) p.blockadeTicks++;
      if (closure(p, s.skifte.sea)) continue;
      const base = t * 3, r = s.eco.res;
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
  hash(mix) {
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
        p.opening
      ])
        mix(v);
      for (const v of [...p.done, p.cut, p.blocked]) mix(+v);
    }
  }
};

// src/sim/research.ts
var TRACKS = [
  { title: "Ekonomi", effects: ["+2 i b\xE4rf\xF6rm\xE5ga", "+4 i b\xE4rf\xF6rm\xE5ga totalt"] },
  { title: "Samh\xE4lle", effects: ["+2 folk per hus och snabbare trohet", "+4 folk per hus och \xE4nnu snabbare trohet"] },
  { title: "Anpassning", effects: ["10 % billigare Skiften", "20 % billigare Skiften totalt"] }
];
var Research = class {
  constructor(sim) {
    this.sim = sim;
    this.levels = [[0, 0, 0], [0, 0, 0]];
  }
  available(team) {
    return this.sim.skifte.level[team] - this.levels[team].reduce((a, b) => a + b, 0);
  }
  choose(team, track) {
    if (!Number.isInteger(track) || !TRACKS[track] || !this.levels[team] || this.available(team) < 1 || this.levels[team][track] >= 2) return;
    this.levels[team][track]++;
    this.sim.eco.msg(TRACKS[track].title + " \xB7 " + TRACKS[track].effects[this.levels[team][track] - 1], team);
  }
};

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
  const tries = SCATTER_TRIES;
  for (let i = 0; i < tries; i++) {
    const x = R(-SCATTER_R, SCATTER_R), z = R(-SCATTER_R, SCATTER_R);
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
  for (let i = 0; i < (MAP_SIZE ? 13500 : 9e3) && rocks.length < (MAP_SIZE ? 640 : 420); i++) {
    const x = R(-SCATTER_R - 5, SCATTER_R + 5), z = R(-SCATTER_R - 5, SCATTER_R + 5);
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
var HP = [25, 120, 45, 80, 300, 150, 65, 70, 65, 190, 60, 110, 150];
var DMG = [3, 8, 7, 9, 14, 6, 8, 9, 11, 8, 6, 10, 9];
var BDMG = { 5: 32 };
var RANGE = [1.2, 1.2, 7, 1.2, 1.4, 1.4, 1.2, 1.2, 8.5, 1.4, 6, 1.2, 1.2];
var CD = [20, 20, 28, 16, 20, 30, 16, 18, 36, 22, 22, 18, 18];
var SIGHT = [8, 9, 11, 11, 10, 8, 12, 8, 11, 8, 12, 9, 10];
var BONUS = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 6, 0, 0, 5, 0, 0],
  [0, 5, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 4, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 6, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 3, 0, 0, 0, 0, 0],
  [0, 4, 0, 0, 0, 0, 0, 0, 0]
];
for (const r of BONUS) while (r.length < 13) r.push(0);
while (BONUS.length < 13) BONUS.push(new Array(13).fill(0));
BONUS[9][6] = 6;
BONUS[10][1] = 4;
BONUS[11][2] = 4;
BONUS[12][5] = 5;
BONUS[12][3] = 3;
var BHP = [1500, 250, 350, 150, 800, 600, 320, 380, 420];
var BUILD_DIV = 2;
var FOLK = [
  { name: "Palatsfolket", short: "A", info: "Bofasta: arbetare n\xE4ra Hj\xE4rtat f\xE5r +20 % sk\xF6rd. Torn, Murbrytare och Pansarvakt. F\xF6rlorar sk\xF6rdebonusen n\xE4r havet st\xE5r h\xF6gt (V\xE5tt).", color: 4161488 },
  { name: "St\xE4ppvandrarna", short: "B", info: "Vandrare: L\xE4ger som kan packas, starka Ryttare, dubbelt s\xE5 tidig Skifte-f\xF6rvarning. Ryttare och Pilryttare.", color: 5941322 },
  { name: "Hamnst\xE4derna", short: "C", info: "Handlare: +14 % sk\xF6rd. Marknad v\xE4xlar resurser (25 % f\xF6rlust), Hyrlingar f\xF6r Malm f\xF6rsvinner efter 5 min. Livvakt.", color: 10115272 },
  { name: "Havsvandrarna", short: "D", info: "Skiftare: Skiften 40 % billigare, +16 % sk\xF6rd och en tredje variant, Storm. Stormb\xE4rare, V\xE5gbrytare och Fyr (ser l\xE5ngt).", color: 14716973 }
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
  grow(size) {
    this.hp = expand(this.hp, size);
    this.alive = expand(this.alive, size);
    this.tgt = expand(this.tgt, size, -1);
    this.tgtB = expand(this.tgtB, size, -1);
    this.cd = expand(this.cd, size);
    this.face = expand(this.face, size);
    this.auto = expand(this.auto, size);
    this.amove = expand(this.amove, size);
    this.mvx = expand(this.mvx, size);
    this.mvz = expand(this.mvz, size);
  }
  init(id, type) {
    this.hp[id] = HP[type];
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
    if (s.tick % 30 === 0) for (const b of eco.buildings) {
      if (b.dead || !b.done || b.kind !== BK.tower) continue;
      let best = -1, bd = 144;
      for (let i = 0; i < n; i++) {
        if (!this.alive[i] || s.team[i] === b.team) continue;
        const dx = s.x[i] / FX - b.x, dz = s.z[i] / FX - b.z, d = dx * dx + dz * dz;
        if (d < bd) {
          bd = d;
          best = i;
        }
      }
      if (best >= 0) {
        this.hp[best] -= 9;
        eco.events.push({ kind: "shot", unit: -1, node: best, bld: b.id, text: "r" });
        if (this.hp[best] <= 0) {
          this.kill(best, -1);
          this.kills[b.team]++;
        }
      }
    }
    if (s.tick % 20 === 0) {
      for (let i = 0; i < n; i++) if (this.alive[i] && s.type[i] === 7 && s.tick - s.born[i] > 6e3) this.kill(i, -1);
    }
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
          if (this.amove[i] && s.ord[i] === 0 && (s.tick + i) % 10 === 0) {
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
            const dmg = DMG[T] + BONUS[T][s.type[t]];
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
            this.hurtBuilding(tb, BDMG[T] ?? Math.max(1, DMG[T] / BUILD_DIV | 0), i);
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
var BK = { hearth: 0, house: 1, store: 2, field: 3, barracks: 4, tower: 5, camp: 6, market: 7, beacon: 8 };
var BNAME = ["Hj\xE4rta", "Hus", "Lager", "\xC5ker", "Kasern", "Torn", "L\xE4ger", "Marknad", "Fyr"];
var FOLK_BUILD = { 5: 0, 6: 1, 7: 2, 8: 3 };
var BCOST = [[0, 0, 0], [0, 40, 0], [0, 60, 0], [0, 60, 0], [0, 100, 0], [0, 100, 60], [0, 110, 0], [0, 120, 0], [0, 100, 40]];
var BTIME = [0, 500, 600, 400, 1e3, 700, 600, 700, 600];
var BSIZE = [[6.6, 5.2], [2.3, 2.2], [4.4, 3.3], [3, 2.5], [6.3, 3.5], [2.9, 2.9], [3.6, 3.2], [3.8, 3], [2.4, 2.4]];
var POP_HOUSE = 8;
var POP_BASE = 20;
var POP_MAX = 150;
var UCOST = [[50, 0, 0], [60, 40, 0], [40, 50, 0], [70, 0, 30], [200, 0, 150], [0, 85, 50], [100, 40, 60], [0, 0, 40], [45, 25, 35], [60, 20, 25], [90, 30, 60], [0, 0, 85], [40, 40, 25]];
var UTIME = [300, 400, 400, 440, 800, 620, 510, 220, 470, 510, 540, 450, 440];
var UNAMES = ["Arbetare", "H\xE5llare", "Kastare", "L\xF6pare", "H\xF6vding", "Murbrytare", "Ryttare", "Hyrling", "Stormb\xE4rare", "Pansarvakt", "Pilryttare", "Livvakt", "V\xE5gbrytare"];
var TRAINS = [[0], [], [], [], [1, 2, 3], [], [0, 1, 2], []];
var FOLK_UNITS = [[[4, 5], [4, 9]], [[4, 6], [6, 6], [6, 10]], [[7, 7], [7, 11]], [[4, 8], [4, 12]]];
var HIRE_TICKS = 20 * 60 * 5;
var PROG = [0, 10, 17, 23, 28, 32, 36, 40];
var Eco = class {
  constructor(sim) {
    this.sim = sim;
    this.nodes = [];
    this.buildings = [];
    this.res = new Int32Array(6);
    this.events = [];
    // Ett hus äger exakt de rutor som togs i anspråk när det byggdes.
    this.cells = /* @__PURE__ */ new Map();
    this.occupancy = new Uint16Array(this.sim.grid.n ** 2);
    this.startSites = [];
    this.enemy = null;
    this.jbld = new Int32Array(this.sim.cap);
    const c = sim.cap;
    this.job = new Uint8Array(c);
    this.jnode = new Int32Array(c).fill(-1);
    this.carry = new Uint8Array(c);
    this.ctype = new Uint8Array(c);
    this.jtimer = new Uint16Array(c);
    this.jtry = new Uint8Array(c);
  }
  grow(size) {
    this.job = expand(this.job, size);
    this.jnode = expand(this.jnode, size, -1);
    this.carry = expand(this.carry, size);
    this.ctype = expand(this.ctype, size);
    this.jtimer = expand(this.jtimer, size);
    this.jtry = expand(this.jtry, size);
    this.jbld = expand(this.jbld, size);
  }
  occupied(k) {
    return this.occupancy[k] > 0;
  }
  occupy(id, cells) {
    this.cells.set(id, cells);
    for (const k of cells) {
      this.occupancy[k]++;
      this.sim.grid.blocked[k] = 1;
    }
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
      if (d2(t) < (MAP_SIZE ? 68 : 55) ** 2) this.nodes.push({ x: t.x, z: t.z, type: NT_WOOD, kind, idx, amt: 40, alive: true, reach: 2.7, bld: -1 });
    });
    addTrees(sc.cyp, "cyp");
    addTrees(sc.oli, "oli");
    addTrees(sc.pin, "pin");
    sc.bus.forEach((t, idx) => {
      if (d2(t) < (MAP_SIZE ? 46 : 38) ** 2) this.nodes.push({ x: t.x, z: t.z, type: NT_MAT, kind: "bus", idx, amt: 150, alive: true, reach: 1.7, bld: -1 });
    });
    const bigRocks = sc.rocks.map((r, idx) => ({ r, idx })).filter((o) => o.r.s > 1.2);
    const pick = (h) => bigRocks.filter((o) => dh(o.r, h) < 70 * 70).sort((a, b) => dh(a.r, h) - dh(b.r, h) || a.idx - b.idx).slice(0, MAP_SIZE ? 10 : 8);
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
      const g = this.sim.grid, cells = [];
      const r = Math.ceil(hw + hd + Math.abs(f.cz) + 1);
      for (let j = Math.floor(p.z - g.oz) - r; j <= p.z - g.oz + r; j++)
        for (let i = Math.floor(p.x - g.ox) - r; i <= p.x - g.ox + r; i++)
          if (i >= 0 && j >= 0 && i < g.n && j < g.n && footprintBlocked(g.ox + i + 0.5, g.oz + j + 0.5, 0.1, f.id)) cells.push(j * g.n + i);
      this.occupy(this.buildings.length, cells);
      this.buildings.push({ id: this.buildings.length, kind, team: 0, x: p.x, z: p.z, c: cos(p.rot), s: sin(p.rot), hw, hd, cz: f.cz, prog: 1, total: 1, done: true, queue: [], timer: 0, rx: p.x, rz: p.z + 8, rnode: -1, hp: BHP[kind] });
    }
    for (const id of ["field1", "field2"]) {
      const p = pid(id);
      this.addField(p.x, p.z, true);
    }
    if (E) this.buildEnemyBase(E);
    this.startSites = [0, 1].map((t) => {
      const h = this.buildings.find((b) => b.team === t && b.kind === BK.hearth);
      return h && { x: h.x, z: h.z };
    });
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
    for (let r = 0; r < 14 && !this.buildings.some((b) => b.team === 1 && b.kind === 0); r += 2) for (let a = 0; a < (r ? 6.3 : 0.1) && !this.buildings.some((b) => b.team === 1 && b.kind === 0); a += 0.6) this.placeBuilding(0, 1, Math.round((E.x + Math.cos(a) * r) * 2) / 2, Math.round((E.z + Math.sin(a) * r) * 2) / 2);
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
    for (const b of this.buildings) if (b.team === team && b.done && !b.dead && b.kind === BK.house) c += POP_HOUSE + 2 * this.sim.research.levels[team][1];
    else if (b.team === team && b.done && !b.dead && b.kind === BK.camp) c += 4;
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
      if (i < 0 || j < 0 || i >= g.n || j >= g.n || g.blocked[j * g.n + i] || s.harbor.reserved(g.ox + i + 0.5, g.oz + j + 0.5)) return "Marken g\xE5r inte att bygga p\xE5";
    }
    for (let i = 0; i < s.count; i++) {
      if (!s.combat.alive[i]) continue;
      const ux = s.x[i] / FX, uz = s.z[i] / FX;
      const col = Math.floor(ux - g.ox), row = Math.floor(uz - g.oz);
      if (Math.abs(ux - x) < hw + 0.5 && Math.abs(uz - z) < hd + 0.5 || kind !== BK.field && col >= i0 && col <= i1 && row >= j0 && row <= j1) return "N\xE5got st\xE5r i v\xE4gen";
    }
    void team;
    return null;
  }
  stamp(b) {
    const g = this.sim.grid;
    const i0 = Math.floor(b.x - b.hw - 0.2 - g.ox), i1 = Math.floor(b.x + b.hw + 0.2 - g.ox), j0 = Math.floor(b.z - b.hd - 0.2 - g.oz), j1 = Math.floor(b.z + b.hd + 0.2 - g.oz);
    const cells = [];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) cells.push(j * g.n + i);
    this.occupy(b.id, cells);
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
  gather(ids, node, manual = false) {
    const n = this.nodes[node];
    if (!n || !n.alive) return;
    const s = this.sim;
    for (const i of this.workers(ids)) {
      if (n.type === NT_FIELD && this.fieldCount(node, i) >= FIELD_SLOTS) {
        this.msg("\xC5kern \xE4r full", s.team[i]);
        continue;
      }
      if (manual && s.team[i] === 0) s.progress.gathered = true;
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
    if (kind < 1 || kind > 8) return;
    if (FOLK_BUILD[kind] !== void 0 && FOLK_BUILD[kind] !== this.sim.folk[team]) {
      this.msg("Inte ditt folks byggnad", team);
      return;
    }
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
    if (!this.trainable(b).includes(ut)) return;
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
  /** Vad en byggnad kan träna, inklusive folkets egna enheter. */
  trainable(b) {
    const out = (TRAINS[b.kind] ?? []).slice();
    for (const [k, u] of FOLK_UNITS[this.sim.folk[b.team]] ?? []) if (k === b.kind && !out.includes(u)) out.push(u);
    return out;
  }
  /** Hamnstäderna: växla 100 av en resurs mot 75 av en annan vid Marknad. kind = från * 3 + till. */
  trade(team, kind) {
    if (this.sim.folk[team] !== 2) return;
    const from = Math.floor(kind / 3), to = kind % 3;
    if (from === to || from > 2 || to > 2) return;
    if (!this.buildings.some((b) => b.team === team && b.kind === BK.market && b.done && !b.dead)) {
      this.msg("Du beh\xF6ver en Marknad", team);
      return;
    }
    if (this.res[team * 3 + from] < 100) {
      this.msg("F\xF6r lite " + RES[from], team);
      return;
    }
    this.res[team * 3 + from] -= 100;
    this.res[team * 3 + to] += 75;
  }
  /** Stäppvandrarna: packa ett Läger och få tillbaka 50 Virke, så att det kan byggas om någon annanstans. */
  pack(bi, team) {
    const b = this.buildings[bi];
    if (!b || b.dead || b.team !== team || b.kind !== BK.camp || !b.done) return;
    this.destroy(bi);
    this.res[team * 3 + 1] += 50;
    this.msg("L\xE4gret packat, 50 Virke tillbaka", team);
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
      if (b.dead || b.team !== team || !b.done || b.kind !== BK.hearth && b.kind !== BK.store && b.kind !== BK.camp) continue;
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
        if (++this.jtimer[i] * this.gatherPct(i) >= GT[n.type] * 100) {
          this.jtimer[i] = 0;
          this.carry[i]++;
          this.ctype[i] = n.type === NT_FIELD ? NT_MAT : n.type;
          if (n.type !== NT_FIELD && --n.amt <= 0) {
            n.alive = false;
            this.events.push({ kind: "depleted", node: this.jnode[i] });
          }
          if (this.carry[i] >= CARRY + 2 * s.research.levels[s.team[i]][0]) this.toDrop(i);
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
            if (s.hasNext(i)) {
              this.clear(i);
              continue;
            }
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
          if (b.team === 0) s.progress.built[b.kind]++;
          if (b.kind === BK.field) {
            const k = this.nodeOfField(b.id);
            if (k >= 0) this.nodes[k].alive = true;
          }
          this.events.push({ kind: "built", bld: b.id });
        }
      }
      if (b.done && b.queue.length) {
        if (--b.timer <= 0) {
          const ut = b.queue[0], id = this.spawnAt(b, ut);
          if (id < 0) {
            b.timer = 1;
            continue;
          }
          b.queue.shift();
          if (b.team === 0) s.progress.trained[ut === 0 ? 0 : 1]++;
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
  /** Skördefart i procent: Palatsfolkets närhetsbonus när arbetaren är nära det egna Hjärtat. */
  gatherPct(i) {
    const s = this.sim, t = s.team[i];
    if (s.folk[t] === 2) return 114;
    if (s.folk[t] === 3) return 116;
    if (s.folk[t] !== 0) return 100;
    if (s.skifte.sea > 0.4) return 100;
    const h = this.buildings.find((b) => b.team === t && b.kind === BK.hearth && !b.dead);
    if (!h) return 100;
    const dx = s.x[i] / FX - h.x, dz = s.z[i] / FX - h.z;
    return dx * dx + dz * dz < 20 * 20 ? 120 : 100;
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
      for (const k of this.cells.get(b.id) ?? []) {
        this.occupancy[k]--;
        g.blocked[k] = this.occupied(k) || g.terrain?.[k] || g.water?.[k] ? 1 : 0;
      }
      this.cells.delete(b.id);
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
    if (g.blocked[cell]) return -1;
    return s.spawn(ut, b.team, g.ox + cell % g.n + 0.5, g.oz + (cell / g.n | 0) + 0.5);
  }
  /** Startjobb: två arbetare per åker, resten på närmaste träd. */
  autoStart(team) {
    const s = this.sim;
    const ws = [];
    for (let i = 0; i < s.count; i++) if (s.team[i] === team && s.type[i] === 0) ws.push(i);
    const hub = this.buildings.find((b) => b.team === team && b.kind === BK.hearth);
    if (!hub) return;
    const fields2 = this.nodes.map((n, k) => ({ n, k })).filter((o) => o.n.kind === "field" && o.n.alive && this.buildings[o.n.bld].team === team).sort((a, b) => (a.n.x - hub.x) ** 2 + (a.n.z - hub.z) ** 2 - ((b.n.x - hub.x) ** 2 + (b.n.z - hub.z) ** 2));
    let w = 0;
    for (const f of fields2.slice(0, 2)) {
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
    for (const b of s.eco.buildings) if (!b.dead && b.done && b.kind !== BK.field) mark(b.team, b.x, b.z, b.kind === BK.hearth ? 14 : b.kind === BK.tower ? 13 : b.kind === BK.beacon ? 24 : 8);
    for (const [team, p] of s.harbor.ports.entries()) {
      mark(team, p.x + 2, p.z, 10);
      if (p.done[0]) mark(team, p.x - 8, p.z, 9);
    }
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

// src/sim/villages.ts
var VILLAGE_FEED = 60;
var LEAGUE_NEED = 3;
var LEAGUE_TICKS = 20 * 60 * 5;
var TRUST_OK = 50;
var NAMES = ["Sandviken", "R\xF6dhamn", "Korpholmen", "Gr\xE4svall", "Bryggebo"];
var Villages = class {
  constructor(sim) {
    this.sim = sim;
    this.list = [];
    this.on = false;
    this.timer = [0, 0];
  }
  /** Väljer fem platser jämnt fördelade mellan baserna, bara där båda lagen kan nå dem till fots. */
  setup() {
    const s = this.sim, e = s.eco, g = s.grid;
    if (this.list.length) return;
    const h0 = e.buildings.find((b) => b.team === 0 && b.kind === BK.hearth), h1 = e.buildings.find((b) => b.team === 1 && b.kind === BK.hearth) ?? h0;
    const n = g.n, reach = new Uint8Array(n * n), q = [];
    const c0 = s.cellOf(h0.x, h0.z - 7);
    const st = s.freeCell(c0.i, c0.j);
    reach[st] = 1;
    q.push(st);
    for (let k = 0; k < q.length; k++) {
      const c = q[k], ci = c % n, cj = c / n | 0;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = ci + di, b = cj + dj;
        if (a < 0 || b < 0 || a >= n || b >= n) continue;
        const t = b * n + a;
        if (!reach[t] && !g.blocked[t]) {
          reach[t] = 1;
          q.push(t);
        }
      }
    }
    const mx = (h0.x + h1.x) / 2, mz = (h0.z + h1.z) / 2, dx = h1.x - h0.x, dz = h1.z - h0.z, len = Math.hypot(dx, dz) || 1, px = -dz / len, pz = dx / len;
    const slots = [[0, 0], [1, -0.28], [1, 0.3], [-1, -0.2], [-1, 0.25]];
    const sw = MAP_SIZE ? 1.45 : 1;
    const spots = [[0, 0], [24 * sw, -0.24], [-24 * sw, 0.24], [24 * sw, 0.24], [-24 * sw, -0.24]];
    void slots;
    for (let k = 0; k < 5; k++) {
      let placed = false;
      for (let r = 0; r < 64 && !placed; r += 2) for (let a = 0; a < 6.3 && !placed; a += 0.8) {
        const x = Math.round(mx + px * spots[k][0] + dx * spots[k][1] + Math.cos(a) * r) + 0.5, z = Math.round(mz + pz * spots[k][0] + dz * spots[k][1] + Math.sin(a) * r) + 0.5;
        const c = s.cellOf(x, z);
        if (c.i < 3 || c.j < 3 || c.i >= n - 3 || c.j >= n - 3) continue;
        let ok = true;
        for (let j = c.j - 2; j <= c.j + 2 && ok; j++) for (let i = c.i - 2; i <= c.i + 2; i++) if (g.blocked[j * n + i] || !reach[j * n + i]) {
          ok = false;
          break;
        }
        if (!ok) continue;
        if (this.list.some((v) => Math.hypot(v.x - x, v.z - z) < 14)) continue;
        if (e.buildings.some((b) => !b.dead && Math.hypot(b.x - x, b.z - z) < 13)) continue;
        this.list.push({ x, z, owner: -1, trust: 0, name: NAMES[k] });
        placed = true;
      }
    }
  }
  feed(team, idx) {
    const v = this.list[idx];
    if (!v || !this.on) return;
    const e = this.sim.eco;
    if (v.owner === team) {
      v.owner = -1;
      v.trust = Math.min(v.trust, 30);
      e.msg("Du sl\xE4ppte " + v.name, team);
      return;
    }
    if (v.owner >= 0 && v.trust > 40) {
      e.msg(v.name + " \xE4r redan bunden", team);
      return;
    }
    if (e.res[team * 3] < VILLAGE_FEED) {
      e.msg("F\xF6r lite Mat (60 beh\xF6vs)", team);
      return;
    }
    e.res[team * 3] -= VILLAGE_FEED;
    v.owner = team;
    v.trust = 25;
    e.msg(v.name + " f\xF6rs\xF6rjs nu av dig", team);
  }
  held(team) {
    let c = 0;
    for (const v of this.list) if (v.owner === team && v.trust >= TRUST_OK) c++;
    return c;
  }
  step() {
    if (!this.on || !this.list.length) return;
    const s = this.sim, e = s.eco;
    if (s.tick % 60 === 0) {
      for (const v of this.list) {
        if (v.owner >= 0) {
          if (e.res[v.owner * 3] >= 1) {
            e.res[v.owner * 3] -= 1;
            v.trust = Math.min(100, v.trust + 2 + s.research.levels[v.owner][1]);
          } else v.trust -= 3;
        }
        let foe = 0;
        for (let i = 0; i < s.count; i++) {
          if (!s.combat.alive[i] || s.type[i] === 0) continue;
          if (v.owner >= 0 && s.team[i] === v.owner) continue;
          if (Math.abs(s.x[i] / FX - v.x) < 7 && Math.abs(s.z[i] / FX - v.z) < 7) foe++;
        }
        if (foe) v.trust -= Math.min(10, 3 + foe);
        if (v.trust <= 0) {
          v.trust = 0;
          if (v.owner >= 0) {
            e.msg(v.name + " f\xF6ll ifr\xE5n", v.owner);
            v.owner = -1;
          }
        }
      }
    }
    for (let t = 0; t < 2; t++) this.timer[t] = this.held(t) >= LEAGUE_NEED ? this.timer[t] + 1 : 0;
  }
  winner() {
    for (let t = 0; t < 2; t++) if (this.timer[t] >= LEAGUE_TICKS) return t;
    return -1;
  }
  hash(mix) {
    for (const v of this.list) {
      mix(v.owner + 1);
      mix(v.trust);
    }
    mix(this.timer[0]);
    mix(this.timer[1]);
  }
};

// src/sim/ai.ts
var LEVELS = [
  { name: "L\xE4rling", workers: 9, wave0: 6, waveGrow: 2, grace: 20 * 60 * 8, period: 40, barracks: 1, armyCap: 7 },
  { name: "Ges\xE4ll", workers: 20, wave0: 16, waveGrow: 3, grace: 20 * 60 * 5.5, period: 14, barracks: 2, armyCap: 24 },
  { name: "M\xE4stare", workers: 34, wave0: 24, waveGrow: 6, grace: 20 * 60 * 4, period: 6, barracks: 3 },
  { name: "Veteran", workers: 44, wave0: 26, waveGrow: 6, grace: 20 * 60 * 4.5, period: 4, barracks: 5 }
];
var PERSONAS = ["Vargen", "Bonden", "Skuggan", "F\xF6rbundaren"];
function makeCfg(level, persona) {
  const b = { ...LEVELS[level], persona };
  if (persona === 1) return {
    ...b,
    name: b.name + " (Bonden)",
    workers: b.workers + 4,
    wave0: Math.min(b.armyCap ?? 100, b.wave0 + 4),
    grace: b.grace + 1200
  };
  if (persona === 2) return { ...b, name: b.name + " (Skuggan)", wave0: Math.max(7, b.wave0 - 5), grace: b.grace - 20 * 30 };
  if (persona === 3) return { ...b, name: b.name + " (F\xF6rbundaren)", wave0: b.wave0 + 3 };
  return { ...b, name: b.name + " (Vargen)" };
}
var Ai = class {
  constructor(sim, team, cfg, v = 0) {
    this.sim = sim;
    this.team = team;
    this.cfg = cfg;
    this.waving = false;
    this.launched = 0;
    this.phase = 0;
    this.stageT = 0;
    this.stuck = /* @__PURE__ */ new Map();
    this.deadlines = /* @__PURE__ */ new Map();
    // Minns bara byggnader som verkligen observerats. Alla ser startlägen på minikartan.
    this.sightings = /* @__PURE__ */ new Map();
    this.saveCost = [0, 0, 0];
    this.saving = false;
    this.saveStart = -1;
    this.saveCool = 0;
    this.oreLack = false;
    this.thr = cfg.wave0 + v % 4 - 1;
    if (v) this.cfg = { ...cfg, workers: cfg.workers + v % 3 * 2 - 2, grace: cfg.grace + (v * 7 % 5 - 2) * 400 };
  }
  persona() {
    return this.cfg.persona ?? 0;
  }
  due(task, interval) {
    if (this.sim.tick < (this.deadlines.get(task) ?? 0)) return false;
    this.deadlines.set(task, this.sim.tick + interval);
    return true;
  }
  scan() {
    const s = this.sim;
    for (const b of s.eco.buildings) {
      if (b.team === this.team || b.kind === BK.field || s.fog.at(this.team, b.x, b.z) !== 2) continue;
      if (b.dead) this.sightings.delete(b.id);
      else this.sightings.set(b.id, { kind: b.kind, x: b.x, z: b.z });
    }
    return [...this.sightings.values()];
  }
  save(c) {
    const s = this.sim, t = this.team;
    if (this.saveStart < 0) this.saveStart = s.tick;
    if (s.tick - this.saveStart > 20 * 60 * 6) {
      this.saveStart = -1;
      this.saveCool = s.tick + 20 * 60 * 3;
      return;
    }
    this.saving = true;
    this.saveCost = c;
    this.oreLack = s.eco.res[t * 3 + 2] < c[2] + 40;
  }
  skifte() {
    this.saving = false;
    this.oreLack = false;
    if (this.sim.tick < this.saveCool) return;
    const s = this.sim, sk = s.skifte, t = this.team;
    const c = sk.cost(t);
    if (!c || sk.follow[t] >= 0) return;
    if (s.scn?.shifts.some((a) => !a.done)) return;
    const e = s.eco, afford = [0, 1, 2].every((k) => e.res[t * 3 + k] >= c[k] + 40);
    if (sk.level[t] < sk.stage) {
      if (afford) {
        this.saveStart = -1;
        this.cmd({ type: "shift", ids: [], kind: 0 });
      } else this.save(c);
      return;
    }
    const when = 20 * 60 * [3.5, 7, 11, 15][sk.stage];
    if (s.tick < when) return;
    if (!afford) {
      this.save(c);
      return;
    }
    this.saveStart = -1;
    const exposed = e.buildings.filter((b) => b.team === t && !b.dead && sk.threatened(0, b.x, b.z));
    const floodEnemy = [...this.sightings.values()].some((b) => sk.threatened(0, b.x, b.z));
    const storm = s.folk[t] === 3 && (sk.stage === 2 || e.res[t * 3 + 1] < 100);
    const wet = !exposed.length && (floodEnemy || sk.sea < 0 && s.folk[t] !== 0);
    this.cmd({ type: "shift", ids: [], kind: storm ? 2 : wet ? 0 : 1 });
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
  shipping() {
    const s = this.sim, t = this.team, p = s.harbor.ports[t];
    if (!p || s.tick < 20 * (this.persona() === 0 ? 50 : 18) || !this.due("harbor", 80)) return;
    const wood = s.eco.res[t * 3 + 1], food = s.eco.res[t * 3], ore = s.eco.res[t * 3 + 2];
    const order = (kind) => this.cmd({ type: "harbor", ids: [], kind });
    const build = (k, keep = 35) => {
      if (s.harbor.reason(t, k) || wood < price(s, t, k) + keep) return false;
      order(k);
      return true;
    };
    if (!p.done[0]) {
      if (!this.saving) build(0);
      return;
    }
    const sk = s.skifte;
    const change = sk.revealed(t) ? sk.pending.variant : -1;
    const sea = sk.sea + (change === 0 ? 1.5 : change === 1 ? -1.2 : 0);
    if (!protects(p, sea) && !p.done[6] && build(s.folk[t] === 3 && sea <= 1.5 ? 5 : 6, 0)) return;
    if (sea < 0 && !p.done[4] && build(4, 0)) return;
    if (p.pledge === 1 && !s.harbor.reason(t, 8)) {
      order(8);
      return;
    }
    if (food < 35 && p.order) {
      order(11);
      return;
    }
    if (food > 95) {
      const want = ore < 100 && wood > 130 ? 2 : 1;
      if (p.order !== want) {
        order(want + 8);
        return;
      }
    }
    if (this.saving || p.blocked || p.cut) return;
    if (!p.pledge && food > 170 && p.work !== 6 && protects(p, sk.sea) && (sk.sea >= 0 || p.done[4])) {
      order(7);
      return;
    }
    if (!p.done[1] && build(1)) return;
    if (this.persona() !== 0 && !p.done[4] && build(4, 130)) return;
    if (p.done[4] && !p.done[3]) build(3, 180);
  }
  step() {
    const s = this.sim, e = s.eco, t = this.team, cfg = this.cfg;
    if ((s.tick + t * 3) % cfg.period !== 0) return;
    if (s.research.available(t) > 0) {
      const order = this.persona() === 3 && s.villages.on ? [1, 0, 2] : this.persona() === 1 ? [0, 2, 1] : [2, 0, 1];
      const kind = order.find((k) => s.research.levels[t][k] < 2);
      if (kind !== void 0) this.cmd({ type: "research", ids: [], kind });
    }
    this.skifte();
    this.shipping();
    const hearth = e.buildings.find((b) => b.team === t && b.kind === BK.hearth && b.done && !b.dead);
    const res = (k) => e.res[t * 3 + k];
    const afford = (c) => res(0) >= c[0] && res(1) >= c[1] && res(2) >= c[2];
    const ws = [], sol = [];
    const cnt = [0, 0, 0, 0];
    const types = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    const folk = s.folk[t];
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
    for (const b of e.buildings) {
      if (b.team !== t || b.done || b.dead || b.kind === BK.field) continue;
      const m = this.stuck.get(b.id);
      if (!m || m.p !== b.prog) {
        this.stuck.set(b.id, { p: b.prog, t: s.tick });
        continue;
      }
      if (s.tick - m.t > 600 && ws.length && this.due("assist" + b.id, 100)) {
        const near = ws.slice().sort((x, y) => Math.hypot(s.x[x] / FX - b.x, s.z[x] / FX - b.z) - Math.hypot(s.x[y] / FX - b.x, s.z[y] / FX - b.z)).slice(0, 3);
        this.cmd({ type: "assist", ids: near, bld: b.id });
      }
    }
    const building = e.buildings.some((b) => b.team === t && !b.done && !b.dead && b.kind !== BK.field && !(this.stuck.has(b.id) && s.tick - this.stuck.get(b.id).t > 1800));
    if (hearth && ws.length + hearth.queue.length < cfg.workers && hearth.queue.length < 2 && !(this.saving && ws.length >= 14) && afford(UCOST[0]) && e.pop(t) < e.popCap(t)) this.cmd({ type: "train", ids: [], bld: hearth.id, utype: 0 });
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
    const stores = e.buildings.filter((b) => b.team === t && (b.kind === BK.store || b.kind === BK.camp) && !b.dead).length;
    if (!building && !this.saving && res(1) >= 60 && stores < 4 && ws.length >= 8) {
      let far = -1, fd = 15;
      for (const w of ws) {
        const j = e.job[w];
        if (j < 1 || j > 3) continue;
        const nd = e.nodes[e.jnode[w]];
        if (!nd || nd.type === NT_ORE) continue;
        let dmin = 1e9;
        for (const b of e.buildings) if (b.team === t && !b.dead && b.done && (b.kind === BK.hearth || b.kind === BK.store || b.kind === BK.camp)) dmin = Math.min(dmin, e.distToBld(b, nd.x, nd.z));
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
          if (!e.canPlace(folk === 1 ? BK.camp : BK.store, x, z, t)) {
            const near = ws.filter((i) => (e.job[i] === 1 || e.job[i] === 2) && Math.hypot(s.x[i] / FX - nd.x, s.z[i] / FX - nd.z) < 14).slice(0, 2);
            if (near.length) {
              this.cmd({ type: "build", ids: near, kind: folk === 1 ? BK.camp : BK.store, x, z });
              placed = true;
            }
          }
        }
      }
    }
    const total = Math.max(1, ws.length);
    if (ws.length >= 10) {
      for (let k = 0; k < 3; k++) if (res(k) > 250) {
        let need = -1, lowest = 120;
        for (let q = 0; q < 3; q++) if (q !== k && res(q) < lowest && !(q === 2 && bars.length === 0)) {
          lowest = res(q);
          need = q;
        }
        if (need >= 0) {
          const mv = ws.filter((i) => {
            const j = e.job[i];
            return (j === 1 || j === 2) && e.jnode[i] >= 0 && (e.nodes[e.jnode[i]].type === k || k === 0 && e.nodes[e.jnode[i]].type === NT_FIELD);
          }).slice(0, 2);
          const tn = need === 0 ? NT_FIELD : need === 1 ? NT_WOOD : NT_ORE;
          for (const w of mv) {
            const nk = e.nearestNode(tn, hx, hz, 70, w);
            if (nk >= 0) this.cmd({ type: "gather", ids: [w], node: nk });
          }
        }
      }
    }
    const want = this.saving ? this.oreLack ? [0.4, 0.3, 0.3] : [0.4, 0.5, 0.1] : [0.6, 0.28, 0.12];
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
    const vil = s.villages;
    if (vil.on && home && this.due("villages", cfg.period * (this.persona() === 3 ? 3 : 5))) {
      const mineN = vil.list.filter((v) => v.owner === t).length;
      if (mineN < (this.persona() === 3 ? 5 : 4) && res(0) >= 60 + 140) {
        let bi = -1, bd = 1e9;
        vil.list.forEach((v, k) => {
          if (v.owner === t || v.owner >= 0 && v.trust >= 25) return;
          const d = Math.hypot(v.x - hx, v.z - hz);
          if (d < bd) {
            bd = d;
            bi = k;
          }
        });
        if (bi >= 0) this.cmd({ type: "feed", ids: [], kind: bi });
      }
    }
    if (home && !building && !this.saving) {
      if (folk === 1 && res(1) >= BCOST[BK.camp][1] && ws.length >= 8 && !e.buildings.some((b) => b.team === t && b.kind === BK.camp && !b.dead)) {
        const p = this.spot(BK.camp, hx, hz), b = builder();
        if (p && b !== void 0) this.cmd({ type: "build", ids: [b], kind: BK.camp, x: p.x, z: p.z });
      }
      if (folk === 0 && e.buildings.filter((b) => b.team === t && b.kind === BK.tower && !b.dead).length < Math.min(1, Math.floor(s.tick / (20 * 60 * 3))) && res(1) >= 100 && res(2) >= 60) {
        const p = this.spot(BK.tower, hx, hz), b = builder();
        if (p && b !== void 0) this.cmd({ type: "build", ids: [b], kind: BK.tower, x: p.x, z: p.z });
      }
      if (folk === 2 && !e.buildings.some((b) => b.team === t && b.kind === BK.market && !b.dead) && res(1) >= 140 && ws.length >= 10) {
        const p = this.spot(BK.market, hx, hz), b = builder();
        if (p && b !== void 0) this.cmd({ type: "build", ids: [b], kind: BK.market, x: p.x, z: p.z });
      }
    }
    if (folk === 2 && this.due("market", 400) && e.buildings.some((b) => b.team === t && b.kind === BK.market && b.done && !b.dead)) {
      let hi = 0, lo = 0;
      for (let k = 1; k < 3; k++) {
        if (res(k) > res(hi)) hi = k;
        if (res(k) < res(lo)) lo = k;
      }
      if (res(hi) >= 450 && res(lo) < 130 && hi !== lo) this.cmd({ type: "trade", ids: [], kind: hi * 3 + lo });
      const mk = e.buildings.find((b) => b.team === t && b.kind === BK.market && b.done && !b.dead);
      if (mk && mk.queue.length < 2 && types[11] < 4 && sol.length >= 8 && afford(UCOST[11]) && e.pop(t) < e.popCap(t) && s.tick > 20 * 60 * 4) this.cmd({ type: "train", ids: [], bld: mk.id, utype: 11 });
      if (mk && mk.queue.length < 2 && types[7] < 6 && sol.length >= this.thr - 8 && afford(UCOST[7]) && e.pop(t) < e.popCap(t) && s.tick >= cfg.grace - 20 * 60) this.cmd({ type: "train", ids: [], bld: mk.id, utype: 7 });
    }
    if (folk === 1) {
      const cp = e.buildings.find((b) => b.team === t && b.kind === BK.camp && b.done && !b.dead);
      if (cp && cp.queue.length < 2 && types[10] < 4 && sol.length >= 8 && afford(UCOST[10]) && e.pop(t) < e.popCap(t) && s.tick > 20 * 60 * 4 && this.due("camp", 100)) this.cmd({ type: "train", ids: [], bld: cp.id, utype: 10 });
    }
    if (folk === 3 && home && !building && !this.saving && s.tick > 20 * 60 * 4 && !e.buildings.some((b) => b.team === t && b.kind === BK.beacon && !b.dead) && res(1) >= 130 && res(2) >= 50) {
      const p = this.spot(BK.beacon, hx, hz), b = builder();
      if (p && b !== void 0) this.cmd({ type: "build", ids: [b], kind: BK.beacon, x: p.x, z: p.z });
    }
    const affordU = (c) => afford(c) && (c !== UCOST[3] || s.skifte.level[t] > 0) && (!this.saving || [0, 1, 2].every((k) => c[k] === 0 || res(k) >= this.saveCost[k] + 40));
    for (const b of bars) {
      if (!b.done || b.queue.length >= 2 || sol.length >= (cfg.armyCap ?? 999)) continue;
      const u2 = folk === 0 ? 9 : folk === 3 ? 12 : -1;
      if (u2 >= 0 && types[u2] < 4 && sol.length >= 8 && affordU(UCOST[u2]) && e.pop(t) < e.popCap(t) && s.tick > 20 * 60 * 4) {
        this.cmd({ type: "train", ids: [], bld: b.id, utype: u2 });
        types[u2]++;
        continue;
      }
      const uq = folk === 0 ? 5 : folk === 1 ? 6 : folk === 3 ? 8 : -1;
      const ucap = uq === 5 ? 1 : uq === 6 ? 7 : 5;
      if (uq >= 0 && types[uq] < ucap && sol.length >= 5 && affordU(UCOST[uq]) && e.pop(t) < e.popCap(t) && s.tick > 20 * 60 * 3) {
        this.cmd({ type: "train", ids: [], bld: b.id, utype: uq });
        types[uq]++;
        continue;
      }
      const order = types[1] * 0.5 <= types[2] * 0.83 ? [1, 2, 3] : [2, 1, 3];
      if ((this.persona() === 0 || this.persona() === 2) && types[3] < (types[1] + types[2]) * 0.7) order.splice(0, 0, ...order.splice(order.indexOf(3), 1));
      else if (types[3] * 5 > (types[1] + types[2] + 3) * 1.5) order.splice(order.indexOf(3), 1);
      for (const u of order) if (affordU(UCOST[u]) && e.pop(t) < e.popCap(t) && (ws.length >= Math.min(cfg.workers, 12) || res(0) > 250)) {
        this.cmd({ type: "train", ids: [], bld: b.id, utype: u });
        types[u]++;
        break;
      }
    }
    const foes = this.scan();
    let threat = -1;
    const mine = e.buildings.filter((b) => b.team === t && !b.dead && b.kind !== BK.field);
    if (mine.length) for (let i = 0; i < s.count && threat < 0; i++) {
      if (s.team[i] === t || !s.combat.alive[i] || s.fog.at(t, s.wx(i), s.wz(i)) !== 2) continue;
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
    const port2 = s.harbor.ports[t], rival = s.harbor.ports[1 - t];
    if (port2?.blocked && free.length && this.due("relief", 180)) {
      this.cmd({ type: "move", ids: free.slice(0, 6), x: port2.x + 5, z: port2.z + 3, amove: true });
      return;
    }
    if (rival && this.persona() === 2 && s.tick >= cfg.grace && free.length >= 5 && this.due("harborScout", 1100)) {
      const seen = s.fog.at(t, rival.x + 3, rival.z) === 2;
      if (!seen || rival.done[0]) {
        this.cmd({ type: "move", ids: free.slice(0, seen ? 5 : 3), x: rival.x + 5, z: rival.z + 3, amove: true });
        return;
      }
    }
    if (!foes.length && s.tick >= cfg.grace && free.length && this.due("scout", 400)) {
      const start = s.eco.startSites[1 - t];
      if (start) {
        const scouts = free.filter((i) => !s.ord[i]).sort((a, b) => Number(s.type[b] === 3) - Number(s.type[a] === 3));
        const angle = Math.floor(s.tick / 400) * 2.4;
        const radius = s.fog.at(t, start.x, start.z) ? 16 : 0;
        if (scouts.length) this.cmd({ type: "move", ids: scouts.slice(0, 2), x: start.x + Math.cos(angle) * radius, z: start.z + Math.sin(angle) * radius, amove: true });
      }
    }
    if (!this.waving && sol.length >= Math.max(5, this.thr - Math.max(0, Math.floor((s.tick - cfg.grace) / (20 * 60 * 2))) * 2) && s.tick >= cfg.grace && foes.length) {
      this.waving = true;
      this.phase = 0;
      this.stageT = s.tick;
      this.launched = sol.length;
      this.thr += cfg.waveGrow;
    }
    if (this.waving) {
      if (sol.length < Math.max(3, this.launched * 0.3) || !foes.length) {
        this.waving = false;
        if (home) this.cmd({ type: "move", ids: sol, x: hx + 4, z: hz + 4 });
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
      if (s.villages.on) {
        const tv = s.villages.list.filter((v) => v.owner >= 0 && v.owner !== t && v.trust >= 30).sort((a, b) => Math.hypot(a.x - cx, a.z - cz) - Math.hypot(b.x - cx, b.z - cz))[0];
        if (tv && (this.persona() === 2 || s.tick % 2400 < 1500)) {
          const ids2 = free.filter((i) => s.ord[i] === 0 || !s.combat.amove[i]);
          if (ids2.length) this.cmd({ type: "move", ids: ids2, x: tv.x, z: tv.z, amove: true });
          return;
        }
      }
      for (const b of foes) {
        const raid = this.persona() === 2 && (b.kind === BK.store || b.kind === BK.house || b.kind === BK.market) ? 900 : 0;
        const d = (b.x - cx) ** 2 + (b.z - cz) ** 2 - (b.kind === BK.hearth && !raid ? 400 : 0) - raid;
        if (d < bd) {
          bd = d;
          best = b;
        }
      }
      if (this.phase === 0 && home) {
        const dx = hx - best.x, dz = hz - best.z, dl = Math.hypot(dx, dz) || 1, px = best.x + dx / dl * 24, pz = best.z + dz / dl * 24;
        let near = 0;
        for (const i of sol) if (Math.hypot(s.x[i] / FX - px, s.z[i] / FX - pz) < 11) near++;
        if (near >= sol.length * 0.8 || s.tick - this.stageT > 20 * 50) this.phase = 1;
        else {
          const ids0 = sol.filter((i) => s.combat.tgt[i] < 0 && s.combat.tgtB[i] < 0 && Math.hypot(s.x[i] / FX - px, s.z[i] / FX - pz) > 9);
          if (ids0.length && (s.tick - this.stageT) % (cfg.period * 6) < cfg.period) this.cmd({ type: "move", ids: ids0, x: px, z: pz, amove: true });
          return;
        }
      }
      const ids = free.filter((i) => s.ord[i] === 0 || !s.combat.amove[i]);
      if (ids.length) this.cmd({ type: "move", ids, x: best.x, z: best.z, amove: true });
    }
  }
};

// src/sim/missions.ts
var MISSIONS = [
  {
    name: "F\xF6rsta h\xF6sten",
    seed: 7,
    level: 0,
    persona: 1,
    folk: 0,
    opp: 1,
    goal: "tutorial",
    passive: true,
    intro: ["Det \xE4r sen h\xF6st i hamnen vid Salthamn. Sk\xF6rdarna \xE4r inne och folket vill se att byn klarar vintern.", "Palatsfolkets \xE4ldste ber dig om tre saker: ett hus till de nyf\xF6dda, ett lager f\xF6r vinterf\xF6rr\xE5den, och ett folk som v\xE4xer till 24 sj\xE4lar.", "Grannarna i skogen \xE4r fredliga i h\xF6st. L\xE4r dig grunderna medan det g\xE5r."],
    goalText: "Bygg ett Hus och ett Lager och v\xE4x till 24 inv\xE5nare.",
    tip: "Handledningen i h\xF6rnet visar n\xE4sta steg."
  },
  {
    name: "Sv\xE4lten",
    seed: 21,
    level: 0,
    persona: 1,
    folk: 0,
    opp: 2,
    goal: "conquer",
    nodeScale: 0.6,
    startRes: [120, 120, 0],
    intro: ["Tv\xE5 d\xE5liga somrar har t\xF6mt markerna. B\xE4rbuskarna ger h\xE4lften och skogen \xE4r glest.", "Folket i bergen, som \xE4ger malmen, har st\xE4ngt sina stigar. Du m\xE5ste hush\xE5lla med varje b\xE4rbuske och bygga Lager n\xE4ra det som finns kvar.", "Ta ner fiendens Hj\xE4rta innan du sj\xE4lv sv\xE4lter."],
    goalText: "F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Fyndigheterna \xE4r sm\xE5.",
    tip: "Bygg \xE5krar tidigt, de tar aldrig slut."
  },
  {
    name: "Vadst\xE4llet",
    seed: 33,
    level: 1,
    persona: 0,
    folk: 0,
    opp: 1,
    goal: "survive",
    minutes: 12,
    shifts: [{ at: 5, variant: 0 }],
    intro: ["St\xE4ppvandrarna har kommit till kusten med sina ryttare och vill ha ditt br\xE4ddfulla vad.", "\xC4ldste har sett tecken i vattnet: om fem minuter kommer flodv\xE5gen. Den sl\xE5r ut allt som st\xE5r f\xF6r n\xE4ra stranden, hos dig och hos dem.", "H\xE5ll ut tills v\xE5gen har g\xE5tt \xF6ver och striden v\xE4nt. Tolv minuter."],
    goalText: "\xD6verlev 12 minuter och beh\xE5ll ditt Hj\xE4rta. Flodv\xE5gen kommer efter 5 min.",
    tip: "Flytta hamnlagret eller bygg en vall f\xF6re floden. Hus p\xE5 l\xE5g mark kan rasa."
  },
  {
    name: "Torkans pris",
    seed: 58,
    level: 1,
    persona: 1,
    folk: 3,
    opp: 2,
    goal: "conquer",
    shifts: [{ at: 3, variant: 1 }],
    intro: ["Havsvandrarna har seglat \xF6ver havet f\xF6r att bo i ett land som inte vill ha dem. Efter tre minuter sjunker havet.", "Torkan \xF6ppnar nya stigar och l\xE4gger malm i dagen, men den l\xE4gger ocks\xE5 fienden n\xE4ra. Hamnst\xE4derna i norr kommer snart.", "Anv\xE4nd botten som havet l\xE4mnar, innan den g\xF6r det."],
    goalText: "F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Torkan kommer efter 3 min.",
    tip: "Gr\xE4v en kanal f\xF6r att forts\xE4tta handla vid l\xE5gvatten. Bygg en h\xF6gbro \xF6ver kanalen."
  },
  {
    name: "Byarna",
    seed: 91,
    level: 1,
    persona: 1,
    folk: 2,
    opp: 1,
    goal: "league",
    league: true,
    intro: ["Mellan er och St\xE4ppvandrarna ligger fem byar som ingen \xE4ger. De f\xF6ljer den som ger dem mat.", "Hamnst\xE4derna vinner s\xE4llan med sv\xE4rd. F\xF6rs\xF6rj byarna med 20 Mat i minuten och h\xE5ll tre av dem trogna i fem minuter, s\xE5 skriver de under f\xF6rbundet.", "Men St\xE4ppvandrarna vet det ocks\xE5. De plundrar det de inte kan k\xF6pa."],
    goalText: "F\xF6rbund: h\xE5ll tre byar \xF6ver 50 % trohet i 5 minuter i str\xE4ck.",
    tip: "Klicka p\xE5 en by och v\xE4lj F\xF6rs\xF6rj. Skydda byarna mot plundrare."
  },
  {
    name: "H\xF6vdingens fall",
    seed: 117,
    level: 1,
    persona: 0,
    folk: 1,
    opp: 0,
    goal: "chief",
    towers: 3,
    intro: ["Palatsfolkets h\xF6vding har bundit tre kustbyar till sig med fruktan och murar. Hans torn skjuter mot allt som r\xF6r sig.", "St\xE4ppvandrarna har ryttare och r\xF6rlighet, men inga murbr\xE4ckor. Sl\xE5 dig in, n\xE5 hans palats och f\xE4ll honom.", "N\xE4r h\xF6vdingen faller, faller riket."],
    goalText: "F\xE4ll fiendens h\xF6vding. Tre torn bevakar basen.",
    tip: "Ryttare \xE4r snabba men tornen skjuter. Samla en stor styrka."
  },
  {
    name: "Sista Skiftet",
    seed: 140,
    level: 2,
    persona: 1,
    folk: 0,
    opp: 3,
    goal: "conquer",
    shifts: [{ at: 3, variant: 0 }, { at: 7, variant: 1 }, { at: 11, variant: 2 }],
    intro: ["De gamla ber\xE4ttar om en tid d\xE5 havet steg, f\xF6ll och rycktes upp av stormen, alla tre i samma generation.", "Nu kommer de tillbaka. V\xE5tt efter tre minuter, Torrt efter sju, Storm efter elva. Havsvandrarna, som kan l\xE4sa Skiftena, v\xE4ntar redan.", "Bygg f\xF6r det som kommer. Den som f\xF6rst\xE5r kartan vinner den."],
    goalText: "F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Alla tre Skiften kommer.",
    tip: "Varje Skifte \xE4ndrar kartan. Planera ekonomin efter det."
  },
  {
    name: "Salthamnsleden",
    seed: 7,
    level: 0,
    persona: 1,
    folk: 2,
    opp: 1,
    goal: "harbor",
    startRes: [300, 360, 60],
    shifts: [{ at: 3, variant: 0 }],
    intro: [
      "Fyr\xF6n beh\xF6ver mat. I utbyte kan f\xE4rjan h\xE4mta virke eller malm till din arm\xE9. Om tre minuter stiger havet.",
      "\xD6ppna Hamn och bygg en kaj. Ge Fyr\xF6n ett l\xF6fte och skicka 60 mat inom 90 sekunder. Flytta lagret eller bygg ett skydd f\xF6re floden.",
      "Soldater fr\xE5n b\xE5da sidor kan ta kontroll \xF6ver en hamn. Tv\xE5 fler fiender \xE4n f\xF6rsvarare inom tio rutor stoppar trafiken."
    ],
    goalText: "H\xE5ll l\xF6ftet och ta emot tv\xE5 laster vid h\xF6gvatten. Beh\xE5ll Hj\xE4rtat.",
    tip: "Samma hamn finns i fria matcher. H\xF6gbron l\xE5ter \xE4ven fienden korsa din kanal."
  }
];
function setupMission(sim, idx) {
  const m = MISSIONS[idx];
  sim.folk = [m.folk, m.opp];
  sim.scn = { idx, shifts: (m.shifts ?? []).map((s) => ({ tick: Math.round(s.at * 1200), variant: s.variant, done: false })), baseHouses: 0, baseStores: 0 };
  const e = sim.eco;
  if (m.nodeScale) {
    for (const n of e.nodes) if (n.type !== 3) n.amt = Math.max(8, Math.round(n.amt * m.nodeScale));
  }
  if (m.startRes) for (let k = 0; k < 3; k++) e.res[k] = m.startRes[k];
  if (m.towers) {
    const h = e.buildings.find((b) => b.team === 1 && b.kind === BK.hearth);
    let n = 0;
    for (let r = 11; r < 24 && n < m.towers; r += 1.5) for (let a = 0.3; a < 6.3 && n < m.towers; a += 1.1) {
      const x = Math.round(h.x + Math.cos(a) * r) + 0.5, z = Math.round(h.z + Math.sin(a) * r) + 0.5;
      if (e.placeBuilding(BK.tower, 1, x, z)) n++;
    }
  }
  if (m.league) {
    sim.villages.on = true;
    sim.villages.setup();
  }
  sim.scn.baseHouses = e.buildings.filter((b) => b.team === 0 && b.kind === BK.house && !b.dead).length;
  sim.scn.baseStores = e.buildings.filter((b) => b.team === 0 && b.kind === BK.store && !b.dead).length;
  const cfg = makeCfg(m.level, m.persona);
  return m.passive ? { ...cfg, grace: 20 * 60 * 90, waveGrow: 0 } : cfg;
}
function evalMission(sim) {
  const sc = sim.scn;
  if (!sc) return null;
  const m = MISSIONS[sc.idx];
  const e = sim.eco;
  for (const s of sc.shifts) if (!s.done && sim.tick >= s.tick - 1200 && !sim.skifte.pending) {
    s.done = true;
    sim.skifte.script(s.variant);
  }
  if (m.goal === "harbor") {
    const p = sim.harbor.ports[0];
    if (!e.buildings.some((b) => b.team === 0 && b.kind === BK.hearth && !b.dead)) return [1, "hamnbas"];
    if (p?.pledge === 3) return [1, "l\xF6ftesbrott"];
    if (p?.pledge === 2 && p.afterFlood >= 2) return [0, "sj\xF6handel"];
  }
  if (m.goal === "survive" && sim.tick >= (m.minutes ?? 10) * 1200) return [0, "\xF6verlevde"];
  if (m.goal === "chief") {
    let alive = false;
    for (let i = 0; i < sim.count; i++) if (sim.team[i] === 1 && sim.type[i] === 4 && sim.combat.alive[i]) {
      alive = true;
      break;
    }
    if (!alive) return [0, "h\xF6vding"];
  }
  if (m.goal === "tutorial") {
    const nh = e.buildings.filter((b) => b.team === 0 && b.kind === BK.house && b.done && !b.dead).length, ns = e.buildings.filter((b) => b.team === 0 && b.kind === BK.store && b.done && !b.dead).length;
    if (nh > sc.baseHouses && ns > sc.baseStores && e.pop(0, false) >= 24) return [0, "handledning"];
  }
  return null;
}
function goalLine(sim) {
  const sc = sim.scn, vl = sim.villages;
  if (!sc) return vl.on ? `F\xF6rbund: du ${vl.held(0)}/3 byar, datorn ${vl.held(1)}/3` + (vl.timer[0] ? ` (${Math.ceil((6e3 - vl.timer[0]) / 20)} s kvar)` : "") : "";
  const m = MISSIONS[sc.idx], e = sim.eco;
  if (m.goal === "harbor") {
    const p = sim.harbor.ports[0];
    if (!p?.done[0]) return "Bygg en kaj i Hamn";
    if (!p.pledge) return "Ge Fyr\xF6n ett l\xF6fte";
    if (p.pledge === 1) return "Skicka hj\xE4lp \xB7 " + Math.max(0, Math.ceil((p.deadline - sim.tick) / 20)) + " s";
    return "Laster vid h\xF6gvatten " + p.afterFlood + "/2" + (sim.tick < 3600 ? " \xB7 flod om " + Math.ceil((3600 - sim.tick) / 20) + " s" : "");
  }
  if (m.goal === "survive") {
    const left = Math.max(0, (m.minutes ?? 10) * 60 - Math.floor(sim.tick / 20));
    return `\xD6verlev: ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} kvar`;
  }
  if (m.goal === "league") return `F\xF6rbund: du ${vl.held(0)}/3 byar` + (vl.timer[0] ? ` (${Math.ceil((6e3 - vl.timer[0]) / 20)} s kvar)` : ", datorn " + vl.held(1) + "/3");
  if (m.goal === "chief") return "F\xE4ll fiendens h\xF6vding";
  if (m.goal === "tutorial") {
    const nh = e.buildings.filter((b) => b.team === 0 && b.kind === BK.house && b.done && !b.dead).length - sc.baseHouses, ns = e.buildings.filter((b) => b.team === 0 && b.kind === BK.store && b.done && !b.dead).length - sc.baseStores;
    return `Hus ${Math.min(1, nh)}/1 \xB7 Lager ${Math.min(1, ns)}/1 \xB7 Folk ${Math.min(24, e.pop(0, false))}/24`;
  }
  const nx = sc.shifts.find((s) => !s.done);
  return "F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern" + (nx ? ` \xB7 Skifte om ${Math.max(0, Math.ceil((nx.tick - sim.tick) / 1200))} min` : "");
}

// src/sim/grid.ts
function isWaterAt(x, z, sea) {
  return heightAt(x, z) < sea + 0.25 || inPond(x, z, -1.5 + 5 * sea);
}
function buildWorldGrid(withWater = true) {
  const n = GRID_N, ox = -HALF, oz = -HALF;
  const blocked2 = new Uint8Array(n * n), water = blocked2.slice();
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = ox + i + 0.5, z = oz + j + 0.5;
    const k = j * n + i;
    if (withWater && isWaterAt(x, z, 0)) water[k] = 1;
    if (slopeAt(x, z) > 0.9) blocked2[k] = 1;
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
  const terrain = blocked2.slice();
  for (let k = 0; k < blocked2.length; k++) {
    if (water[k] || footprintBlocked(ox + k % n + 0.5, oz + Math.floor(k / n) + 0.5, 0.1)) blocked2[k] = 1;
  }
  return { n, ox, oz, blocked: blocked2, terrain, water };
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
var VARIANT = ["V\xE5tt", "Torrt", "Storm"];
var SEA_DELTA = [1.5, -1.2, 0];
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
  restoreWater() {
    if (!this.initWater) return;
    this.base = this.sim.grid.terrain ?? this.sim.grid.blocked.slice();
    this.water = this.sim.grid.water ?? this.initWater.slice();
  }
  init() {
    if (this.base) return;
    const g = this.sim.grid, n = g.n;
    this.base = g.terrain ?? g.blocked.slice();
    this.water = new Uint8Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) this.water[j * n + i] = isWaterAt(g.ox + i + 0.5, g.oz + j + 0.5, 0) ? 1 : 0;
    this.initWater = this.water.slice();
    if (g.water) this.water = g.water;
  }
  cost(team) {
    const c = this.cost0(team);
    const pct = (this.sim.folk[team] === 3 ? 60 : 100) * (10 - this.sim.research.levels[team][2]);
    return c && c.map((v) => Math.floor(v * pct / 1e3));
  }
  revealed(team) {
    const p = this.pending;
    return !!p && (p.team === team || this.sim.folk[team] === 1 || p.at - this.sim.tick <= 600);
  }
  nextSea(variant) {
    return Math.max(-2.6, Math.min(3.2, this.sea + SEA_DELTA[variant]));
  }
  threatened(variant, x, z) {
    if (variant !== 0) return false;
    const cx = Math.floor(x) + 0.5, cz = Math.floor(z) + 0.5;
    if (this.sim.harbor.channel(cx, cz)) return false;
    return !isWaterAt(cx, cz, this.sea) && isWaterAt(cx, cz, this.nextSea(variant));
  }
  forecast(variant) {
    const g = this.sim.grid, sea = this.nextSea(variant);
    const delta = new Int8Array(g.n * g.n);
    for (let k = 0; k < delta.length; k++) {
      const x = g.ox + k % g.n + 0.5, z = g.oz + Math.floor(k / g.n) + 0.5;
      if (this.sim.harbor.channel(x, z)) continue;
      delta[k] = Number(isWaterAt(x, z, sea)) - Number(isWaterAt(x, z, this.sea));
    }
    return delta;
  }
  cost0(team) {
    if (this.sim.scn && MISSIONS[this.sim.scn.idx]?.goal === "harbor") return null;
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
  /** Uppdragets egna Skiften: utan kostnad, med full förvarning, och båda lagen får Skiftet. */
  script(variant) {
    if (this.pending || this.stage >= MAXL) return;
    this.pending = { team: 0, variant, at: this.sim.tick + WARN_TICKS, all: true };
    this.sim.eco.events.push({ kind: "shift", text: "warn", node: variant, bld: this.stage });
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
      this.pending = { team, variant: variant === 2 && this.sim.folk[team] === 3 ? 2 : variant === 1 ? 1 : 0, at: this.sim.tick + WARN_TICKS };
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
      if (p.all) this.level[0] = this.level[1] = this.stage;
      else this.level[p.team] = this.stage;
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
    if (variant === 2) {
      this.storm();
      return;
    }
    const newSea = this.nextSea(variant);
    const nw = new Uint8Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) nw[j * n + i] = isWaterAt(g.ox + i + 0.5, g.oz + j + 0.5, newSea) ? 1 : 0;
    for (const p of s.harbor.ports) if (p.done[4]) {
      for (let dx = -13; dx <= 9; dx++) for (let dz = -1; dz <= 1; dz++) nw[(Math.floor(p.z) - g.oz + dz) * n + Math.floor(p.x) - g.ox + dx] = 1;
    }
    const flooded = [], dried = [];
    for (let k = 0; k < n * n; k++) {
      if (old[k] === nw[k]) continue;
      if (nw[k]) {
        g.blocked[k] = 1;
        flooded.push(k);
      } else if (!base[k] && !e.occupied(k)) {
        g.blocked[k] = 0;
        dried.push(k);
      }
    }
    if (!this.diff) this.diff = new Int8Array(n * n);
    for (let k = 0; k < n * n; k++) this.diff[k] = nw[k] === this.initWater[k] ? 0 : nw[k] ? 1 : -1;
    this.changed = [...flooded, ...dried].map((k) => ({ x: g.ox + k % n + 0.5, z: g.oz + (k / n | 0) + 0.5 }));
    g.water = nw;
    this.water = nw;
    this.sea = newSea;
    s.harbor.syncGrid();
    for (const b of e.buildings) {
      if (b.dead) continue;
      const c = s.cellOf(b.x, b.z);
      if (c.i >= 0 && c.j >= 0 && c.i < n && c.j < n && nw[c.j * n + c.i] && old[c.j * n + c.i] === 0) e.destroy(b.id);
    }
    s.relocateBlocked();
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
  /** Storm (Havsvandrarna): en del av skogen rycks upp och nya lundar skjuter upp på öppna platser. Havet står still. */
  storm() {
    this.init();
    const s = this.sim, g = s.grid, n = g.n, e = s.eco;
    this.changed = [];
    e.nodes.forEach((nd, k) => {
      if (nd.alive && (nd.kind === "cyp" || nd.kind === "oli" || nd.kind === "pin") && (nd.idx * 7 + k) % 5 < 2) {
        nd.alive = false;
        this.changed.push({ x: nd.x, z: nd.z });
        e.events.push({ kind: "depleted", node: k });
      }
    });
    const home = e.buildings[0], foe = e.buildings.find((b) => b.team === 1 && !b.dead) ?? home;
    let made = 0;
    for (let r = 10; r < 60 && made < 10; r += 5) for (let a = 0; a < 6.3 && made < 10; a += 0.7) {
      const base = made % 2 ? foe : home;
      const x = Math.round(base.x + Math.cos(a + r) * r) + 0.5, z = Math.round(base.z + Math.sin(a + r) * r) + 0.5;
      const c = s.cellOf(x, z);
      if (c.i < 1 || c.j < 1 || c.i >= n - 1 || c.j >= n - 1 || g.blocked[c.j * n + c.i] || e.canPlace(2, x, z, 0)) continue;
      if (e.nodes.some((q) => q.alive && Math.hypot(q.x - x, q.z - z) < 6)) continue;
      e.nodes.push({ x, z, type: 1, kind: "sapl", idx: -1, amt: 60, alive: true, reach: 2.2, bld: -1 });
      e.events.push({ kind: "node", node: e.nodes.length - 1 });
      this.changed.push({ x, z });
      made++;
    }
    s.invalidateFlows();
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
var SPEED = [1.4, 1.7, 1.9, 2.8, 1.9, 1.3, 3.3, 2.5, 1.8, 1.5, 3.2, 2.2, 1.9];
var TYPE_NAMES = ["worker", "holder", "slinger", "runner", "chief"];
var DX = [1, 1, 0, -1, -1, -1, 0, 1];
var DZ = [0, 1, 1, 1, 0, -1, -1, -1];
var DC = [10, 14, 10, 14, 10, 14, 10, 14];
var VX = [1, 0.70710678, 0, -0.70710678, -1, -0.70710678, 0, 0.70710678];
var VZ = [0, 0.70710678, 1, 0.70710678, 0, -0.70710678, -1, -0.70710678];
function expand(a, size, fill = 0) {
  const Ctor = a.constructor;
  const out = new Ctor(size);
  if (fill) out.fill(fill);
  out.set(a);
  return out;
}
var Sim = class {
  constructor(gridIn, cap = 1200) {
    this.research = new Research(this);
    this.harbor = new Harbors(this);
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
    /** Folk per lag: 0 Palatsfolket, 1 Stäppvandrarna, 2 Hamnstäderna, 3 Havsvandrarna. */
    this.folk = [0, 0];
    this.scn = null;
    this.routes = /* @__PURE__ */ new Map();
    this.progress = { gathered: false, marched: false, trained: [0, 0], built: new Array(9).fill(0) };
    this.reason = "";
    const grid = { n: gridIn.n, ox: gridIn.ox, oz: gridIn.oz, blocked: gridIn.blocked.slice(), terrain: gridIn.terrain?.slice(), water: gridIn.water?.slice() };
    this.grid = grid;
    this.cap = cap;
    const n = grid.n;
    this.eco = new Eco(this);
    this.combat = new Combat(this);
    this.fog = new Fog(this);
    this.skifte = new Skifte(this);
    this.villages = new Villages(this);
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
    this.born = new Int32Array(cap);
    this.type = new Uint8Array(cap);
    this.team = new Uint8Array(cap);
    this.ord = new Uint8Array(cap);
    this.stall = new Uint16Array(cap);
    this.los = new Uint8Array(cap);
    this.hn = (n >> 1) + 1;
    this.head = new Int32Array(this.hn * this.hn);
    this.next = new Int32Array(cap);
    this.near = new Uint8Array(n * n);
    this.refreshEdges();
  }
  refreshEdges() {
    const grid = this.grid, n = grid.n;
    this.near.fill(0);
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
    this.harbor.setup();
  }
  setupVillage() {
    this.eco.setupWorld(cosA, sinA);
  }
  // Stabila enhets-id:n även när en lång match passerar den första allokeringen.
  grow() {
    const size = Math.max(32, this.cap * 2);
    this.x = expand(this.x, size);
    this.z = expand(this.z, size);
    this.px = expand(this.px, size);
    this.pz = expand(this.pz, size);
    this.vx = expand(this.vx, size);
    this.vz = expand(this.vz, size);
    this.tx = expand(this.tx, size);
    this.tz = expand(this.tz, size);
    this.lx = expand(this.lx, size);
    this.lz = expand(this.lz, size);
    this.born = expand(this.born, size);
    this.flowId = expand(this.flowId, size);
    this.type = expand(this.type, size);
    this.team = expand(this.team, size);
    this.stall = expand(this.stall, size);
    this.ord = expand(this.ord, size);
    this.los = expand(this.los, size);
    this.next = expand(this.next, size);
    this.combat.grow(size);
    this.eco.grow(size);
    this.cap = size;
  }
  spawn(type, team, wx, wz) {
    if (this.count >= this.cap) this.grow();
    const id = this.count++;
    this.x[id] = this.px[id] = Math.round(wx * FX);
    this.z[id] = this.pz[id] = Math.round(wz * FX);
    this.type[id] = type;
    this.team[id] = team;
    this.born[id] = this.tick;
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
    const cost2 = new Int32Array(N).fill(INF);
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
    cost2[cell] = 0;
    push(cell);
    while (hs > 0) {
      const k = pop();
      const idx = k & 65535, c = k >>> 16;
      if (c > cost2[idx]) continue;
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
        if (nc < cost2[ni]) {
          cost2[ni] = nc;
          push(nc << 16 | ni);
        }
      }
    }
    const dir = new Uint8Array(N).fill(255);
    for (let idx = 0; idx < N; idx++) {
      if (cost2[idx] >= INF || idx === cell) continue;
      const i = idx % n, j = idx / n | 0;
      let best = INF, bd = 255;
      for (let d = 0; d < 8; d++) {
        const a = i + DX[d], b = j + DZ[d];
        if (a < 0 || b < 0 || a >= n || b >= n) continue;
        const ni = b * n + a;
        if (cost2[ni] >= INF || g.blocked[ni]) continue;
        if (d & 1) {
          if (g.blocked[j * n + a] || g.blocked[b * n + i]) continue;
        }
        if (cost2[ni] < best) {
          best = cost2[ni];
          bd = d;
        }
      }
      dir[idx] = bd;
    }
    const f = { dir, cost: cost2, key: cell };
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
    this.refreshEdges();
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
  hasNext(i) {
    return this.routes.has(i);
  }
  busy(i) {
    return this.ord[i] || this.eco.job[i] || this.combat.tgt[i] >= 0 || this.combat.tgtB[i] >= 0;
  }
  dispatch(c) {
    if (!c.ids.length) {
      this.applyCmd(c);
      return;
    }
    const ids = c.ids.filter((i) => this.combat.alive[i]);
    if (c.append) {
      for (const i of ids) {
        const queue = this.routes.get(i) ?? [];
        queue.push({ ...c, ids: [i], append: false });
        this.routes.set(i, queue);
      }
    } else {
      for (const i of ids) this.routes.delete(i);
      if (ids.length) this.applyCmd({ ...c, ids });
    }
  }
  advanceRoutes() {
    for (const [i, queue] of this.routes) {
      if (!this.combat.alive[i]) {
        this.routes.delete(i);
        continue;
      }
      if (this.busy(i)) continue;
      this.applyCmd(queue.shift());
      if (!queue.length) this.routes.delete(i);
    }
  }
  relocateBlocked() {
    const s = this, e = s.eco, g = s.grid, n = g.n;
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
  }
  applyCmd(c) {
    if (c.type === "harbor") {
      this.harbor.act(c.team ?? 0, c.kind ?? -1);
      return;
    }
    const e = this.eco;
    if (c.type === "research") {
      this.research.choose(c.team ?? 0, c.kind);
      return;
    }
    if (c.type === "shift") {
      this.skifte.start(c.team ?? 0, c.kind ?? 0);
      return;
    }
    if (c.type === "feed") {
      this.villages.feed(c.team ?? 0, c.kind ?? 0);
      return;
    }
    if (c.type === "trade") {
      e.trade(c.team ?? 0, c.kind ?? 0);
      return;
    }
    if (c.type === "pack") {
      e.pack(c.tbld ?? -1, c.team ?? 0);
      return;
    }
    if (c.type === "attack") {
      this.combat.attack(c.ids, c.target ?? -1, c.tbld ?? -1);
      return;
    }
    if (c.type === "gather") {
      e.gather(c.ids, c.node, !c.ai);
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
      this.orderMove(c.ids, c.x, c.z, c.formation);
      if (c.amove && !c.ai && c.ids.some((i) => this.team[i] === 0 && this.type[i] !== 0 && this.ord[i])) this.progress.marched = true;
      if (c.amove) this.combat.amoveTo(c.ids, c.x, c.z);
    }
  }
  /** Flytta enheter (utan att röra jobb). */
  orderMove(idsIn, x, z, formation = 0) {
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
      const bearing = Math.atan2(z - this.wz(ids[0]), x - this.wx(ids[0])) + Math.PI / 2;
      for (let k = 0, tries = 0; slots.length < n && tries < n * 14; tries++, k++) {
        const line = formation === 1 && k < n;
        const r = line ? Math.abs(k - (n - 1) / 2) * 1.15 : (formation === 2 ? 1.65 : 0.855) * Math.sqrt(k + 0.5);
        const a = line ? bearing + (k < (n - 1) / 2 ? Math.PI : 0) : k * GA;
        const sx = x + r * cosA(a), sz = z + r * sinA(a);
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
        this.dispatch(c);
      }
      this.queue.length = 0;
    }
    if (this.routes.size) this.advanceRoutes();
    this.eco.step();
    this.combat.step();
    this.skifte.step();
    this.harbor.step();
    this.villages.step();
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
          if (this.stall[i] >= 120 && this.team[i] === 0 && !chase && !this.eco.job[i] && !this.combat.amove[i]) {
            this.eco.msg("V\xE4gen \xE4r blockerad. V\xE4lj en ny v\xE4gpunkt med h\xF6gerklick.", 0);
          }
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
    const mv = evalMission(this);
    if (mv) {
      end(mv[0], mv[1]);
      return;
    }
    const lw = this.villages.on ? this.villages.winner() : -1;
    if (lw >= 0) end(lw, "f\xF6rbund");
    else if (d1) end(0, "bas");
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
    for (const levels of this.research.levels) levels.forEach(mix);
    mix(this.folk[0] * 4 + this.folk[1]);
    mix(this.tick);
    mix(this.count);
    mix(this.winner);
    this.eco.hash(mix);
    this.combat.hash(mix);
    this.fog.hash(mix);
    this.skifte.hash(mix);
    this.villages.hash(mix);
    this.harbor.hash(mix);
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

// src/sim/save.ts
var SAVE_VERSION = 5;
var vectors = { Uint8Array, Int8Array, Uint16Array, Int32Array };
function encode(_key, value) {
  if (value instanceof Map) return { entriesMap: [...value] };
  if (ArrayBuffer.isView(value)) {
    const bytes = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
    let raw = "";
    for (let i = 0; i < bytes.length; i += 8192) raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return { vector: value.constructor.name, data: btoa(raw) };
  }
  return value;
}
function decode(_key, value) {
  if (value?.entriesMap) return new Map(value.entriesMap);
  if (value?.vector && Object.prototype.hasOwnProperty.call(vectors, value.vector)) {
    const Ctor = vectors[value.vector];
    return new Ctor(Uint8Array.from(atob(value.data), (c) => c.charCodeAt(0)).buffer);
  }
  return value;
}
function fields(source, skip = []) {
  return Object.fromEntries(Object.entries(source).filter(([name]) => name !== "sim" && !skip.includes(name)));
}
var transient = [
  "harbor",
  "eco",
  "combat",
  "grid",
  "fog",
  "research",
  "ais",
  "skifte",
  "villages",
  "log",
  "head",
  "next",
  "near",
  "flows",
  "flowOrder",
  "stats"
];
function snapshot(s) {
  return JSON.stringify({
    v: SAVE_VERSION,
    n: s.grid.n,
    hash: s.hash(),
    core: fields(s, transient),
    blocked: s.grid.blocked,
    water: s.grid.water,
    harbor: fields(s.harbor),
    eco: fields(s.eco, ["events"]),
    combat: fields(s.combat),
    fog: fields(s.fog, ["offs"]),
    research: fields(s.research),
    villages: fields(s.villages),
    skifte: fields(s.skifte, ["base", "water", "changed"]),
    ais: s.ais.map((a) => fields(a))
  }, encode);
}
function copy(target, data, skip = []) {
  for (const key of Object.keys(fields(target, skip))) {
    if (!Object.prototype.hasOwnProperty.call(data, key)) throw new Error("Sparfilen saknar " + key);
    Reflect.set(target, key, data[key]);
  }
}
function restore(grid, raw) {
  const d = JSON.parse(raw, decode);
  if (d.v !== SAVE_VERSION || grid.n !== d.n || d.blocked?.length !== grid.n ** 2 || !Number.isSafeInteger(d.core.cap) || d.core.cap < 1 || d.core.cap > 1e6 || d.core.count > d.core.cap || !Array.isArray(d.ais)) throw new Error("Ogiltig sparfil");
  const s = new Sim(grid, d.core.cap);
  copy(s, d.core, transient);
  s.grid.blocked = d.blocked;
  s.grid.water = d.water;
  if (d.harbor) copy(s.harbor, d.harbor);
  copy(s.eco, d.eco, ["events"]);
  copy(s.combat, d.combat);
  copy(s.fog, d.fog, ["offs"]);
  copy(s.research, d.research);
  copy(s.villages, d.villages);
  copy(s.skifte, d.skifte, ["base", "water", "changed"]);
  s.skifte.restoreWater();
  for (const row of d.ais) {
    const ai = new Ai(s, row.team, row.cfg);
    copy(ai, row);
    s.ais.push(ai);
  }
  s.invalidateFlows();
  if (s.hash() !== d.hash) throw new Error("Sparfilens tillst\xE5nd st\xE4mmer inte");
  if (!d.harbor) s.harbor.setup();
  return s;
}
export {
  Ai,
  BCOST,
  BDMG,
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
  FOLK_BUILD,
  FOLK_UNITS,
  FOLLOW_TICKS,
  FX,
  GRID_N,
  HIRE_TICKS,
  HP,
  Harbors,
  LEAGUE_NEED,
  LEAGUE_TICKS,
  LEVELS,
  MAXL,
  MISSIONS,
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
  Research,
  SAVE_VERSION,
  SEA_DELTA,
  SHIFT_COST,
  SIGHT,
  SPEED,
  Sim,
  Skifte,
  TICK_HZ,
  TRACKS,
  TRAINS,
  TRUST_OK,
  TYPE_NAMES,
  UCOST,
  UNAMES,
  UTIME,
  VARIANT,
  VILLAGE_FEED,
  Villages,
  WARN_TICKS,
  act,
  actions,
  amount,
  buildTime,
  buildWorldGrid,
  chapters,
  closure,
  cost,
  createCoast,
  duration,
  emptyGrid,
  evalMission,
  expand,
  folkSkill,
  goalLine,
  harborActions,
  harborHints,
  isWaterAt,
  jobs,
  makeCfg,
  maxLoss,
  memoryOf,
  nextFlood,
  note,
  outlook,
  partners,
  price,
  projects,
  protectedStore,
  protects,
  reason,
  request,
  reseed,
  resetScatter,
  restore,
  route,
  score,
  seconds,
  settlements,
  setupMission,
  snapshot,
  stepCoast,
  weekId
};
