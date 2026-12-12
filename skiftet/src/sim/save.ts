import { Sim } from './sim';
import { Ai } from './ai';
import type { Grid } from './grid';

export const SAVE_VERSION = 5;
const vectors = { Uint8Array, Int8Array, Uint16Array, Int32Array };
function encode(_key: string, value: unknown) {
  if (value instanceof Map) return { entriesMap: [...value] };
  if (ArrayBuffer.isView(value)) {
    const bytes = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
    let raw = '';
    for (let i = 0; i < bytes.length; i += 8192) raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return { vector: value.constructor.name, data: btoa(raw) };
  }
  return value;
}
function decode(_key: string, value: any) {
  if (value?.entriesMap) return new Map(value.entriesMap);
  if (value?.vector && Object.prototype.hasOwnProperty.call(vectors, value.vector)) {
    const Ctor = vectors[value.vector as keyof typeof vectors];
    return new Ctor(Uint8Array.from(atob(value.data), c => c.charCodeAt(0)).buffer);
  }
  return value;
}

// Spara levande tillstånd och väntande order. Återskapa sökfält, spatiala index och bildhändelser.
function fields(source: object, skip: string[] = []) {
  return Object.fromEntries(Object.entries(source).filter(([name]) => name !== 'sim' && !skip.includes(name)));
}
const transient = ['harbor', 'eco', 'combat', 'grid', 'fog', 'research', 'ais', 'skifte', 'villages',
  'log', 'head', 'next', 'near', 'flows', 'flowOrder', 'stats'];
export function snapshot(s: Sim) {
  return JSON.stringify({
    v: SAVE_VERSION, n: s.grid.n, hash: s.hash(), core: fields(s, transient),
    blocked: s.grid.blocked, water: s.grid.water,
    harbor: fields(s.harbor), eco: fields(s.eco, ['events']), combat: fields(s.combat), fog: fields(s.fog, ['offs']),
    research: fields(s.research), villages: fields(s.villages), skifte: fields(s.skifte, ['base', 'water', 'changed']),
    ais: s.ais.map(a => fields(a)),
  }, encode);
}

function copy(target: object, data: Record<string, unknown>, skip: string[] = []) {
  for (const key of Object.keys(fields(target, skip))) {
    if (!Object.prototype.hasOwnProperty.call(data, key)) throw new Error('Sparfilen saknar ' + key);
    Reflect.set(target, key, data[key]);
  }
}
export function restore(grid: Grid, raw: string): Sim {
  const d = JSON.parse(raw, decode);
  if (d.v !== SAVE_VERSION || grid.n !== d.n || d.blocked?.length !== grid.n ** 2 ||
      !Number.isSafeInteger(d.core.cap) || d.core.cap < 1 || d.core.cap > 1000000 ||
      d.core.count > d.core.cap || !Array.isArray(d.ais)) throw new Error('Ogiltig sparfil');
  const s = new Sim(grid, d.core.cap);
  copy(s, d.core, transient);
  s.grid.blocked = d.blocked;
  s.grid.water = d.water;
  if (d.harbor) copy(s.harbor, d.harbor);
  copy(s.eco, d.eco, ['events']);
  copy(s.combat, d.combat);
  copy(s.fog, d.fog, ['offs']);
  copy(s.research, d.research);
  copy(s.villages, d.villages);
  copy(s.skifte, d.skifte, ['base', 'water', 'changed']);
  s.skifte.restoreWater();
  for (const row of d.ais) {
    const ai = new Ai(s, row.team, row.cfg);
    copy(ai, row);
    s.ais.push(ai);
  }
  s.invalidateFlows();
  if (s.hash() !== d.hash) throw new Error('Sparfilens tillstånd stämmer inte');
  if (!d.harbor) s.harbor.setup(); // Äldre sparfiler i format 5 saknar hamnar.
  return s;
}
