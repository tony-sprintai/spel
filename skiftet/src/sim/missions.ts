import type { Sim } from './sim';
import { BK } from './eco';
import { makeCfg } from './ai';
import type { AiCfg } from './ai';

/** Kampanjen: sju uppdrag med eget mål, startläge, karta och berättelse. Allt är deterministiskt så att sparade partier kan återspelas. */
export interface Mission {
  name: string; seed: number; level: number; persona: number; folk: number; opp: number; goal: 'tutorial' | 'conquer' | 'survive' | 'chief' | 'league' | 'harbor';
  minutes?: number; shifts?: { at: number; variant: number }[]; startRes?: number[]; nodeScale?: number; towers?: number; league?: boolean; passive?: boolean;
  intro: string[]; goalText: string; tip: string;
}
export const MISSIONS: Mission[] = [
  { name: 'Första hösten', seed: 7, level: 0, persona: 1, folk: 0, opp: 1, goal: 'tutorial', passive: true,
    intro: ['Det är sen höst i hamnen vid Salthamn. Skördarna är inne och folket vill se att byn klarar vintern.', 'Palatsfolkets äldste ber dig om tre saker: ett hus till de nyfödda, ett lager för vinterförråden, och ett folk som växer till 24 själar.', 'Grannarna i skogen är fredliga i höst. Lär dig grunderna medan det går.'],
    goalText: 'Bygg ett Hus och ett Lager och väx till 24 invånare.', tip: 'Handledningen i hörnet visar nästa steg.' },
  { name: 'Svälten', seed: 21, level: 0, persona: 1, folk: 0, opp: 2, goal: 'conquer', nodeScale: 0.6, startRes: [120, 120, 0],
    intro: ['Två dåliga somrar har tömt markerna. Bärbuskarna ger hälften och skogen är glest.', 'Folket i bergen, som äger malmen, har stängt sina stigar. Du måste hushålla med varje bärbuske och bygga Lager nära det som finns kvar.', 'Ta ner fiendens Hjärta innan du själv svälter.'],
    goalText: 'Förstör fiendens Hjärta och Kasern. Fyndigheterna är små.', tip: 'Bygg åkrar tidigt, de tar aldrig slut.' },
  { name: 'Vadstället', seed: 33, level: 1, persona: 0, folk: 0, opp: 1, goal: 'survive', minutes: 12, shifts: [{ at: 5, variant: 0 }],
    intro: ['Stäppvandrarna har kommit till kusten med sina ryttare och vill ha ditt bräddfulla vad.', 'Äldste har sett tecken i vattnet: om fem minuter kommer flodvågen. Den slår ut allt som står för nära stranden, hos dig och hos dem.', 'Håll ut tills vågen har gått över och striden vänt. Tolv minuter.'],
    goalText: 'Överlev 12 minuter och behåll ditt Hjärta. Flodvågen kommer efter 5 min.', tip: 'Flytta hamnlagret eller bygg en vall före floden. Hus på låg mark kan rasa.' },
  { name: 'Torkans pris', seed: 58, level: 1, persona: 1, folk: 3, opp: 2, goal: 'conquer', shifts: [{ at: 3, variant: 1 }],
    intro: ['Havsvandrarna har seglat över havet för att bo i ett land som inte vill ha dem. Efter tre minuter sjunker havet.', 'Torkan öppnar nya stigar och lägger malm i dagen, men den lägger också fienden nära. Hamnstäderna i norr kommer snart.', 'Använd botten som havet lämnar, innan den gör det.'],
    goalText: 'Förstör fiendens Hjärta och Kasern. Torkan kommer efter 3 min.', tip: 'Gräv en kanal för att fortsätta handla vid lågvatten. Bygg en högbro över kanalen.' },
  { name: 'Byarna', seed: 91, level: 1, persona: 1, folk: 2, opp: 1, goal: 'league', league: true,
    intro: ['Mellan er och Stäppvandrarna ligger fem byar som ingen äger. De följer den som ger dem mat.', 'Hamnstäderna vinner sällan med svärd. Försörj byarna med 20 Mat i minuten och håll tre av dem trogna i fem minuter, så skriver de under förbundet.', 'Men Stäppvandrarna vet det också. De plundrar det de inte kan köpa.'],
    goalText: 'Förbund: håll tre byar över 50 % trohet i 5 minuter i sträck.', tip: 'Klicka på en by och välj Försörj. Skydda byarna mot plundrare.' },
  { name: 'Hövdingens fall', seed: 117, level: 1, persona: 0, folk: 1, opp: 0, goal: 'chief', towers: 3,
    intro: ['Palatsfolkets hövding har bundit tre kustbyar till sig med fruktan och murar. Hans torn skjuter mot allt som rör sig.', 'Stäppvandrarna har ryttare och rörlighet, men inga murbräckor. Slå dig in, nå hans palats och fäll honom.', 'När hövdingen faller, faller riket.'],
    goalText: 'Fäll fiendens hövding. Tre torn bevakar basen.', tip: 'Ryttare är snabba men tornen skjuter. Samla en stor styrka.' },
  { name: 'Sista Skiftet', seed: 140, level: 2, persona: 1, folk: 0, opp: 3, goal: 'conquer', shifts: [{ at: 3, variant: 0 }, { at: 7, variant: 1 }, { at: 11, variant: 2 }],
    intro: ['De gamla berättar om en tid då havet steg, föll och rycktes upp av stormen, alla tre i samma generation.', 'Nu kommer de tillbaka. Vått efter tre minuter, Torrt efter sju, Storm efter elva. Havsvandrarna, som kan läsa Skiftena, väntar redan.', 'Bygg för det som kommer. Den som förstår kartan vinner den.'],
    goalText: 'Förstör fiendens Hjärta och Kasern. Alla tre Skiften kommer.', tip: 'Varje Skifte ändrar kartan. Planera ekonomin efter det.' },
  { name: 'Salthamnsleden', seed: 7, level: 0, persona: 1, folk: 2, opp: 1, goal: 'harbor',
    startRes: [300, 360, 60], shifts: [{at: 3, variant: 0}],
    intro: ['Fyrön behöver mat. I utbyte kan färjan hämta virke eller malm till din armé. Om tre minuter stiger havet.',
      'Öppna Hamn och bygg en kaj. Ge Fyrön ett löfte och skicka 60 mat inom 90 sekunder. Flytta lagret eller bygg ett skydd före floden.',
      'Soldater från båda sidor kan ta kontroll över en hamn. Två fler fiender än försvarare inom tio rutor stoppar trafiken.'],
    goalText: 'Håll löftet och ta emot två laster vid högvatten. Behåll Hjärtat.',
    tip: 'Samma hamn finns i fria matcher. Högbron låter även fienden korsa din kanal.' },
];

export function setupMission(sim: Sim, idx: number): AiCfg {
  const m = MISSIONS[idx]; sim.folk = [m.folk, m.opp]; sim.scn = { idx, shifts: (m.shifts ?? []).map(s => ({ tick: Math.round(s.at * 1200), variant: s.variant, done: false })), baseHouses: 0, baseStores: 0 };
  const e = sim.eco;
  if (m.nodeScale) for (const n of e.nodes) if (n.type !== 3) n.amt = Math.max(8, Math.round(n.amt * m.nodeScale));
  if (m.startRes) for (let k = 0; k < 3; k++) e.res[k] = m.startRes[k];
  if (m.towers) { const h = e.buildings.find(b => b.team === 1 && b.kind === BK.hearth)!; let n = 0; for (let r = 11; r < 24 && n < m.towers; r += 1.5) for (let a = 0.3; a < 6.3 && n < m.towers; a += 1.1) { const x = Math.round(h.x + Math.cos(a) * r) + 0.5, z = Math.round(h.z + Math.sin(a) * r) + 0.5; if (e.placeBuilding(BK.tower, 1, x, z)) n++; } }
  if (m.league) { sim.villages.on = true; sim.villages.setup(); }
  sim.scn.baseHouses = e.buildings.filter(b => b.team === 0 && b.kind === BK.house && !b.dead).length; sim.scn.baseStores = e.buildings.filter(b => b.team === 0 && b.kind === BK.store && !b.dead).length;
  const cfg = makeCfg(m.level, m.persona); return m.passive ? { ...cfg, grace: 20 * 60 * 90, waveGrow: 0 } : cfg;
}

/** Körs varje sekund från Sim.checkEnd: returnerar [vinnare, orsak] eller null. */
export function evalMission(sim: Sim): [number, string] | null {
  const sc = sim.scn; if (!sc) return null; const m = MISSIONS[sc.idx]; const e = sim.eco;
  for (const s of sc.shifts) if (!s.done && sim.tick >= s.tick - 1200 && !sim.skifte.pending) { s.done = true; sim.skifte.script(s.variant); }
  if (m.goal === 'harbor') {
    const p=sim.harbor.ports[0];
    if(!e.buildings.some(b=>b.team===0&&b.kind===BK.hearth&&!b.dead))return [1,'hamnbas'];
    if(p?.pledge===3)return [1,'löftesbrott'];
    if(p?.pledge===2&&p.afterFlood>=2)return [0,'sjöhandel'];
  }
  if (m.goal === 'survive' && sim.tick >= (m.minutes ?? 10) * 1200) return [0, 'överlevde'];
  if (m.goal === 'chief') { let alive = false; for (let i = 0; i < sim.count; i++) if (sim.team[i] === 1 && sim.type[i] === 4 && sim.combat.alive[i]) { alive = true; break; } if (!alive) return [0, 'hövding'];
  }
  if (m.goal === 'tutorial') { const nh = e.buildings.filter(b => b.team === 0 && b.kind === BK.house && b.done && !b.dead).length, ns = e.buildings.filter(b => b.team === 0 && b.kind === BK.store && b.done && !b.dead).length; if (nh > sc.baseHouses && ns > sc.baseStores && e.pop(0, false) >= 24) return [0, 'handledning']; }
  return null;
}
export function goalLine(sim: Sim): string {
  const sc = sim.scn, vl = sim.villages; if (!sc) return vl.on ? `Förbund: du ${vl.held(0)}/3 byar, datorn ${vl.held(1)}/3` + (vl.timer[0] ? ` (${Math.ceil((6000 - vl.timer[0]) / 20)} s kvar)` : '') : '';
  const m = MISSIONS[sc.idx], e = sim.eco;
  if (m.goal === 'harbor') {
    const p=sim.harbor.ports[0];
    if(!p?.done[0])return 'Bygg en kaj i Hamn';
    if(!p.pledge)return 'Ge Fyrön ett löfte';
    if(p.pledge===1)return 'Skicka hjälp · '+Math.max(0,Math.ceil((p.deadline-sim.tick)/20))+' s';
    return 'Laster vid högvatten '+p.afterFlood+'/2'+(sim.tick<3600?' · flod om '+Math.ceil((3600-sim.tick)/20)+' s':'');
  }
  if (m.goal === 'survive') { const left = Math.max(0, (m.minutes ?? 10) * 60 - Math.floor(sim.tick / 20)); return `Överlev: ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')} kvar`; }
  if (m.goal === 'league') return `Förbund: du ${vl.held(0)}/3 byar` + (vl.timer[0] ? ` (${Math.ceil((6000 - vl.timer[0]) / 20)} s kvar)` : ', datorn ' + vl.held(1) + '/3');
  if (m.goal === 'chief') return 'Fäll fiendens hövding';
  if (m.goal === 'tutorial') { const nh = e.buildings.filter(b => b.team === 0 && b.kind === BK.house && b.done && !b.dead).length - sc.baseHouses, ns = e.buildings.filter(b => b.team === 0 && b.kind === BK.store && b.done && !b.dead).length - sc.baseStores; return `Hus ${Math.min(1, nh)}/1 · Lager ${Math.min(1, ns)}/1 · Folk ${Math.min(24, e.pop(0, false))}/24`; }
  const nx = sc.shifts.find(s => !s.done); return 'Förstör fiendens Hjärta och Kasern' + (nx ? ` · Skifte om ${Math.max(0, Math.ceil((nx.tick - sim.tick) / 1200))} min` : '');
}
