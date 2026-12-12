/** Österleden. Ett simuleringssteg är en spelsekund. Allt sparbart tillstånd är ren data. */
export type Mode = 'solo' | 'coop' | 'duel' | 'weekly';
export const chapters = ['Den sista färjan', 'Saltets pris', 'Barnen vid sundet'];
export const settlements = ['Salthamn', 'Höjden'];
export const projects = [
  { title: 'Kaj', cost: 65, duration: 32, tip: 'En kaj på varje sida öppnar färjan när vägen bryts.' },
  { title: 'Fiskebåt', cost: 42, duration: 25, tip: 'Kräver kaj. Ger 3 extra mat var tionde sekund.' },
  {
    title: 'Vall',
    cost: 145,
    duration: 55,
    tip: 'Skyddar båda sidors väg vid normalt högvatten. Skyddar ditt lager.',
  },
  { title: 'Högbro', cost: 195, duration: 80, tip: 'Tål alla floder. Båda byarna får fri passage.' },
  {
    title: 'Kanal',
    cost: 70,
    duration: 35,
    tip: 'Med kaj kan du trafikera andra stranden utan en andra kaj. Ger 2 extra mat per fiske.',
  },
  {
    title: 'Pålhus',
    cost: 55,
    duration: 30,
    tip: 'Räddar lagret och ger 3 mat från odling i bräckt vatten var tionde sekund vid flod.',
  },
  {
    title: 'Flytta lager',
    cost: 40,
    duration: 25,
    tip: 'Skyddar maten och räddar familjerna. Skörden stannar under flytten.',
  },
];
export const jobs = ['Mat', 'Virke', 'Handel'];
export const folkSkill = [
  'Vall −40 virke',
  'Flytt för 10 virke på 10 s',
  'Kaj −25 virke',
  'Pålhus −30 virke',
];
export const actions = [...jobs, ...projects.map((p) => p.title), 'Ge löfte', 'Leverera'];
export const duration = 600;

export function weekId(date = new Date()) {
  // Måndag 00.00 UTC. Samma karta och villkor över hela veckan.
  return Math.floor((date.getTime() - Date.UTC(2026, 0, 5)) / 604800000);
}
export type Memory = { trust: number[]; saved: boolean[]; route: string; folk: number; chapter: number };
export type LogRow = { at: number; text: string; route: string; people: number; food: number; tide: number };
function town(folk: number, reputation: number, saved: boolean) {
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
    previous: saved,
  };
}
export type Town = ReturnType<typeof town>;
export type Freight = { from: number; route: string; sent: number; arrival: number; amount: number };
export type Coast = ReturnType<typeof createCoast>;
export function createCoast(mode: Mode, chapter = 0, folk = 0, memory?: Memory, week = weekId()) {
  const weekly = mode === 'weekly';
  if (weekly) {
    chapter = 0;
    folk = ((week % 4) + 4) % 4;
    memory = undefined;
  }
  const seed = weekly ? Math.abs(week * 7919 + 17) : 73;
  const tideAt = weekly ? 300 + (seed % 61) : [360, 300, 240][chapter];
  const towns = [0, 1].map((i) =>
    town(mode === 'duel' ? folk : (folk + 2 * i) % 4, memory?.trust[i] ?? 50, !!memory?.saved[i]),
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
    previousRoute: memory?.route ?? '',
    freight: [] as Freight[],
    log: [] as LogRow[],
    interrupted: 0,
    rescued: 0,
    restored: -1,
    connected: 0,
    broken: 0,
    surge: false,
    end: '',
    winner: -1,
    nextShipment: 20,
    lostStores: 0,
  };
}
export function cost(t: Pick<Town,'folk'|'trust'>, k: number) {
  const special = [2, 6, 0, 5][t.folk];
  const discount = k === special ? [40, 30, 25, 30][t.folk] : 0;
  return Math.max(5, projects[k].cost - discount + (t.trust < 40 ? 15 : t.trust >= 75 ? -10 : 0));
}
export function buildTime(t: Pick<Town,'folk'>, k: number) {
  return k === 6 && t.folk === 1 ? 10 : projects[k].duration;
}
export function route(s: Coast) {
  if (s.towns.some((t) => t.done[3])) return 'Högbro';
  if (!s.tide) return 'Landväg';
  if (s.tide === 1 && s.towns.some((t) => t.done[2])) return 'Vallväg';
  if (s.towns.some((t) => t.done[4] && t.done[0])) return 'Kanal';
  if (s.towns.every((t) => t.done[0])) return 'Färja';
  return '';
}
export function protectedStore(t: Town) {
  return t.done[2] || t.done[5] || t.done[6];
}
export function note(s: Coast, text: string) {
  s.log.push({
    at: s.sec,
    text,
    route: route(s),
    people: s.towns[0].people + s.towns[1].people,
    food: s.towns[0].food + s.towns[1].food,
    tide: s.tide,
  });
}
export function request(s: Coast, i: number) {
  const t = s.towns[i];
  const amount = (i ? 45 : 35) + (t.trust < 40 ? 10 : 0);
  const reward = i ? '70 virke' : t.done[0] || t.work === 0 ? '65 virke' : 'en färdig kaj';
  return { amount, resource: i ? 'virke' : 'mat', reward, name: i ? 'Skogsby' : 'Fyrön' };
}
export function reason(s: Coast, side: number, action: number) {
  const t = s.towns[side];
  if (!t || !Number.isInteger(action) || !actions[action] || s.end) return 'Ogiltigt val';
  if (action < 3) return '';
  if (action === 10) {
    if (s.mode === 'duel') return 'Inga avtal i duell';
    if (t.promise) return 'Löftet är redan behandlat';
    if (s.sec < 90 || s.sec >= s.tideAt) return 'Erbjudandet gäller från 1:30 till första floden';
    return '';
  }
  if (action === 11) {
    if (t.promise !== 1) return 'Ge först ett löfte';
    if ((side ? t.wood : t.food) < request(s, side).amount) return 'Otillräckligt förråd';
    return '';
  }
  const k = action - 3;
  if (t.done[k]) return 'Färdig';
  if (k === 3 && s.towns.some((o) => o.done[3] || o.work === 3)) return 'Högbron är gemensam';
  if (t.work >= 0) return 'Byggarna är upptagna';
  if ((k === 1 || k === 4) && !t.done[0]) return 'Bygg en kaj först';
  if (k === 6 && t.lost) return 'Lagret är förstört';
  if (t.wood < cost(t, k)) return 'Mer virke behövs';
  return '';
}
export function act(s: Coast, side: number, action: number) {
  if (reason(s, side, action)) return false;
  const t = s.towns[side],
    n = settlements[side];
  if (action < 3) {
    t.focus = action;
    return true;
  }
  if (action === 10) {
    t.promise = 1;
    note(s, n + ' lovade att hjälpa ' + request(s, side).name);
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
    note(s, req.name + ' tackade ' + n + ' · förtroende +30');
  } else {
    const k = action - 3;
    t.wood -= cost(t, k);
    t.work = k;
    t.ready = s.sec + buildTime(t, k);
  }
  return true;
}
export function score(s: Coast, side: number) {
  const t = s.towns[side];
  return t.people * 10 + t.exports * 8 + t.deliveries * 4 + t.trust + Math.min(100, t.food) + t.bonus;
}
export function memoryOf(s: Coast): Memory {
  return {
    trust: s.towns.map((t) => t.trust),
    saved: s.towns.map((t) => !t.lost),
    route: route(s),
    chapter: s.chapter,
    folk: s.towns[0].folk,
  };
}
function partner(s: Coast) {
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
function flood(s: Coast, tide: number) {
  s.tide = tide;
  const crossing = route(s);
  // Övergången lastas om vid vattenskiftet, utan att fördubbla leveransen.
  for (const cargo of s.freight) cargo.route = crossing;
  if (!tide) {
    note(s, 'Vattnet drar sig tillbaka');
    return;
  }
  for (const [i, t] of s.towns.entries()) {
    if (t.promise === 1) {
      t.promise = 3;
      t.trust = Math.max(0, t.trust - 30);
      note(s, settlements[i] + ' bröt sitt löfte · förtroende −30');
    }
    if (!protectedStore(t) && !t.lost) {
      t.lost = true;
      t.food = Math.floor(t.food / 2);
      t.people -= Math.min(5, t.people);
      s.lostStores++;
      note(s, settlements[i] + ' förlorade lagret och halva maten');
    }
  }
  if (!crossing) {
    s.interrupted += s.freight.length;
    s.freight = [];
  }
  note(s, (tide === 2 ? 'Stormflod' : 'Flod') + ' · ' + (crossing || 'leden är bruten'));
}
function supplies(s: Coast, t: Town) {
  if (t.people <= 0) return;
  const harvest = t.work === 6 ? 0 : t.focus === 0 ? 10 : t.focus === 1 ? 1 : 4;
  const fish = t.done[1] ? (t.done[4] ? 5 : 3) : 0;
  t.food +=
    harvest +
    fish +
    (s.tide && t.done[5] ? 3 : 0) -
    6 -
    (s.chapter === 1 ? 1 : 0) -
    (s.tide ? (s.tide === 2 ? 6 : 3) : 0);
  t.wood += t.focus === 1 ? 8 : t.focus === 0 ? 1 : 3;
  if (t.food < 0) {
    t.hunger++;
    t.people = Math.max(0, t.people - 2);
    t.food = 0;
  }
}
export function maxLoss(s: Coast) {
  return s.mode === 'weekly' || s.chapter > 0 ? 0 : 1;
}
export function nextFlood(s: Coast) {
  if (s.sec < s.tideAt) return s.tideAt;
  return (s.chapter === 2 || s.mode === 'weekly') && s.sec < 540 ? 540 : 0;
}
// Prognosen kör samma regler som matchen. Kopian påverkar varken order eller historik.
export function outlook(s: Coast) {
  const end = Math.min(duration, s.sec + 60);
  const copy = structuredClone(s);
  while (copy.sec < end && !copy.end) stepCoast(copy);
  return { route: route(copy), shortages: copy.towns.map((t, i) => t.hunger > s.towns[i].hunger) };
}
export function stepCoast(s: Coast) {
  if (s.end) return;
  const sec = ++s.sec;
  if ((s.mode === 'solo' || s.mode === 'weekly') && sec % 5 === 0) partner(s);
  s.towns.forEach((t, i) => {
    if (t.work >= 0 && sec >= t.ready) {
      t.done[t.work] = true;
      note(s, settlements[i] + ' · ' + projects[t.work].title + ' klar');
      t.work = -1;
    }
  });
  if (sec === 90 && s.mode !== 'duel') note(s, 'Fyrön och Skogsby ber om hjälp');
  if (sec === s.tideAt - 60) note(s, 'Fyren varnar · en minut kvar');
  if (sec === s.tideAt) flood(s, 1);
  if (s.chapter === 2 || s.mode === 'weekly') {
    if (sec === 420) flood(s, 0);
    if (sec === 480) {
      s.surge = true;
      note(s, 'Stormflod om en minut · vallen räcker inte');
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
        note(s, 'Förbindelsen fungerar via ' + road.toLowerCase());
      }
    } else s.broken++;
  }
  for (const ship of s.freight) {
    if (sec !== ship.arrival) continue;
    const source = s.towns[ship.from],
      target = s.towns[1 - ship.from];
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
        const amount = t.focus === 2 ? 10 : 5;
        if (t.food < 18 + amount || !t.people) return;
        if (t.focus === 2) {
          t.wood += 5;
          t.bonus += 5;
        }
        t.food -= amount;
        s.freight.push({ from: i, sent: sec, route: road, arrival: sec + 16, amount });
      });
  }
  if (sec === duration || s.towns.some((t) => !t.people)) {
    if (s.mode === 'duel') {
      s.winner = score(s, 0) === score(s, 1) ? -1 : Number(score(s, 1) > score(s, 0));
      s.end = s.winner < 0 ? 'Lika poäng' : settlements[s.winner] + ' vinner';
    } else {
      const ok =
        road &&
        s.rescued >= 4 &&
        s.towns.every((t) => t.people >= 20 && t.food > 0) &&
        s.broken <= 100 &&
        s.lostStores <= maxLoss(s);
      s.winner = ok ? 0 : 1;
      s.end = ok ? 'Kusten överlevde' : 'Försörjningen brast';
    }
    note(s, s.end);
  }
}
