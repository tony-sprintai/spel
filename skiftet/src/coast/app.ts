import { FOLK } from '../sim/combat';
import {
  act,
  actions,
  buildTime,
  chapters,
  cost,
  createCoast,
  duration,
  folkSkill,
  maxLoss,
  memoryOf,
  nextFlood,
  note,
  outlook,
  projects,
  protectedStore,
  reason,
  request,
  route,
  score,
  settlements,
  stepCoast,
  weekId,
  type Coast,
  type Memory,
  type Mode,
} from '../sim/coast';
import { coastView } from './sea';
import { style } from './style';

document.title = 'Skiftet · Den sista färjan';
document.body.innerHTML = `<main id="coast"><style>${style}</style>
<canvas id="sund" aria-label="Kusten med Salthamn till vänster och Höjden till höger"></canvas>
<section id="playing" hidden>
  <div id="marker0" class="tag"></div><div id="marker1" class="tag"></div>
  <header class="glass bar" id="top">
    <div><h3 id="title"></h3><div id="clock"></div></div>
    <div><b class="alert" id="sea"></b><div id="traffic"></div></div>
    <div class="row"><button id="forecast">Vattenlinje</button><button id="pause">Pausa</button>
    <button id="speed">1×</button><button id="settings">Meny</button></div>
  </header>
  <div class="ticker" id="hintline" role="status"></div>
  <div class="docks" id="docks"></div>
</section>
<div class="veil" id="shade"><section class="sheet glass" id="sheet"></section></div>
<small class="caption" id="caption">Dra för att flytta · hjul för zoom · dubbelklick återställer</small>
</main>`;
const $ = (id: string) => document.getElementById(id)!;
const canvas = $('sund') as HTMLCanvasElement;
const fmt = (n: number) => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
const modes: Record<Mode, string> = {
  solo: 'Kampanj',
  coop: 'Samarbete',
  duel: 'Duell',
  weekly: 'Veckans kust',
};
const tips = [
  'Skörda 10 mat och 1 virke var tionde sekund.',
  'Skörda 8 virke och 1 mat var tionde sekund.',
  'Skörda 4 mat och 3 virke. Skicka dubbel last mot 5 extra virke.',
  ...projects.map((p) => p.tip),
  'Håll löftet före floden för lägre priser. Ett brutet löfte höjer priserna.',
  'Lämna varan till grannen nu. Förtroendet ökar med 30.',
];
function read(key: string) {
  try {
    return localStorage.getItem('coast.1.' + key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem('coast.1.' + key, value);
    return true;
  } catch {
    return false;
  }
}
const sessionMemory = new Map<number, Memory>();
function historyOf(ch: number): Memory | undefined {
  if (sessionMemory.has(ch)) return sessionMemory.get(ch);
  try {
    const m = JSON.parse(read('chapter' + ch) ?? 'null');
    if (
      m &&
      m.chapter === ch - 1 &&
      m.saved.length === 2 &&
      m.trust.length === 2 &&
      m.trust.every(Number.isFinite) &&
      typeof m.route === 'string' &&
      FOLK[m.folk]
    )
      return m;
  } catch {}
}
const esc = (x: string) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
let s = createCoast('solo'),
  view: ReturnType<typeof coastView> | undefined;
let mode: Mode = 'solo',
  chapter = 0,
  folk = 0,
  playing = false,
  paused = false,
  forecast = false,
  held = false;
let calm =
  read('calm') === null ? matchMedia('(prefers-reduced-motion: reduce)').matches : read('calm') === '1';
let quality = read('quality') === null ? 1 : Math.min(2, Math.max(0, Number(read('quality')) || 0));
let mute = read('mute') === '1',
  audio: AudioContext | undefined;
let part = 0,
  time = 0,
  speed = 1,
  last = performance.now(),
  message = '',
  until = 0,
  practice = false;
let checkpoints: Coast[] = [],
  crossings: Coast[] = [];
function ring(hz: number, pan = 0, length = 0.52) {
  if (!audio || mute) return;
  const a = audio,
    at = a.currentTime,
    osc = a.createOscillator(),
    gain = a.createGain(),
    p = a.createStereoPanner();
  osc.frequency.value = hz;
  p.pan.value = pan;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(0.09, at + 0.013);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(p).connect(a.destination);
  osc.start();
  osc.stop(at + length);
}
function options() {
  return `<div class="row"><button id="quality"></button><button id="calm"></button><button id="mute"></button></div>`;
}
function bindOptions() {
  function update() {
    $('quality').textContent = 'Grafik · ' + ['Låg', 'Medel', 'Hög'][quality];
    $('calm').textContent = calm ? 'Lugn rörelse' : 'Full rörelse';
    $('mute').textContent = mute ? 'Ljud av' : 'Ljud på';
  }
  $('quality').onclick = () => {
    quality = (quality + 1) % 3;
    write('quality', String(quality));
    update();
  };
  $('calm').onclick = () => {
    calm = !calm;
    write('calm', String(+calm));
    update();
  };
  $('mute').onclick = () => {
    mute = !mute;
    write('mute', String(+mute));
    update();
    ring(650);
  };
  update();
}
function resetScene() {
  view?.dispose();
  try {
    view = coastView(canvas, s);
  } catch (e) {
    view = undefined;
    console.error(e);
    $('caption').textContent = '3D saknas. Öppna spelet i en webbläsare med WebGL.';
  }
}
function setup() {
  playing = false;
  paused = false;
  held = forecast = false;
  part = 0;
  $('shade').hidden = false;
  $('playing').hidden = true;
  $('caption').hidden = false;
  $('sheet').classList.remove('report');
  const weekly = mode === 'weekly',
    solo = mode === 'solo';
  if (!solo) chapter = 0;
  const prior = solo ? historyOf(chapter) : undefined;
  if (prior) folk = prior.folk;
  s = createCoast(mode, chapter, folk, prior);
  const f = s.towns[0].folk;
  $('sheet').innerHTML = `
    <div class="row split"><span class="kicker">Skiftet · Kustlandet</span><button id="classic">← Grundspelet</button></div>
    <h1>${weekly ? 'Veckans kust' : chapters[chapter]}</h1>
    <p>${['Om sex minuter hamnar vägen mellan byarna under vatten. Bygg en kaj i Salthamn eller samla virke till en vall.', 'En generation senare kräver saltjorden mer mat. Rädda båda lagren.', 'Barnbarnen tar över. En andra flod vid 9:00 bryter igenom vallen.'][chapter]}</p>
    <div class="modes">${Object.entries(modes)
      .map(
        ([m, title]) =>
          '<button data-mode="' + m + '" class="' + (m === mode ? 'on' : '') + '">' + title + '</button>',
      )
      .join('')}</div>
    ${solo ? `<select id="chapter" aria-label="Kapitel">${chapters.map((n, j) => '<option ' + (chapter === j ? 'selected ' : '') + (j && !historyOf(j) ? 'disabled' : '') + ' value="' + j + '">' + (j + 1) + ' · ' + n + (j && !historyOf(j) ? ' · låst' : '') + '</option>').join('')}</select>` : ''}
    <div><div class="row split"><select aria-label="Folk" id="people" ${weekly || prior ? 'disabled' : ''}>${FOLK.map((p, j) => '<option ' + (j === f ? 'selected' : '') + '>' + p.name + '</option>').join('')}</select><small>${folkSkill[f]}</small></div></div>
    <div class="rule"><b class="alert">Flod ${fmt(s.tideAt)}${weekly || chapter === 2 ? ' och 9:00' : ''} · 10 min</b>
    <p>${mode === 'duel' ? 'Flest poäng vinner. Bybor, mat, förtroende och handel räknas. Båda spelar samma folk.' : mode === 'coop' ? 'Rädda båda byarna tillsammans på samma dator.' : 'Du styr Salthamn. Datorn styr Höjden.'}</p>
    <small>${solo || weekly ? 'Välj vad byn ska samla och bygg sedan ett skydd.' : 'Spelare 1 använder vänster panel och 1–9, 0, Q, W. Spelare 2 använder höger panel och musen.'}
    ${prior ? 'Senast via ' + esc(prior.route.toLowerCase()) + '. Räddade lager ger 30 extra mat. Förtroendet följer med.' : ''}
    ${weekly ? 'Kust #' + s.week + ' · Lokalt rekord ' + best() + ' poäng. Skydda båda lagren.' : ''}</small></div>
    <button id="start" class="primary">Börja spela &nbsp; →</button>${options()}`;
  $('classic').onclick = () => {
    location.search = '';
  };
  document.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach(
    (b) =>
      (b.onclick = () => {
        mode = b.dataset.mode as Mode;
        setup();
      }),
  );
  if (solo)
    $('chapter').onchange = (e) => {
      chapter = Number((e.target as HTMLSelectElement).value);
      setup();
    };
  $('people').onchange = (e) => {
    folk = (e.target as HTMLSelectElement).selectedIndex;
    setup();
  };
  $('start').onclick = () => {
    practice = false;
    checkpoints = [];
    crossings = [];
    start();
  };
  bindOptions();
  resetScene();
}
const keys = '1234567890qw';
function ai(i: number) {
  return i === 1 && (s.mode === 'solo' || s.mode === 'weekly');
}
function start() {
  try {
    if (!audio && window.AudioContext) audio = new AudioContext();
  } catch {
    mute = true;
  }
  void audio?.resume().catch(() => {});
  playing = true;
  paused = false;
  held = forecast = false;
  part = 0;
  speed = 1;
  last = performance.now();
  until = 0;
  $('playing').hidden = false;
  $('shade').hidden = $('caption').hidden = true;
  $('title').textContent =
    (s.mode === 'solo' ? chapters[s.chapter] : modes[s.mode]) + (practice ? ' · Övning' : '');
  if (!s.sec) note(s, 'Vägen är öppen');
  $('docks').innerHTML = settlements
    .map(
      (n, i) => `<section class="glass dock">
    <div class="row split"><h3>${n} <small>${ai(i) ? 'Dator' : i ? '2 · Mus' : '1 · Tangenter'}</small></h3><span class="stats" id="stat${i}"></span></div>
    <div class="status" id="state${i}"></div><small id="deal${i}"></small>
    ${ai(i) ? '<div class="rule" id="plan"></div><small id="goalText"></small>' : '<div class="commands">' + actions.map((a, j) => '<button id="c' + i + 'a' + j + '">' + a + '<small></small></button>').join('') + '</div>'}
  </section>`,
    )
    .join('');
  s.towns.forEach((_, i) => {
    if (!ai(i))
      actions.forEach((_, j) => {
        const b = $('c' + i + 'a' + j);
        b.onclick = () => order(i, j);
        b.onpointerenter = () => flash(b.title, 3200);
        b.onpointerleave = () => {
          until = 0;
          hint();
        };
      });
  });
  refresh();
  ring(554);
}
function order(i: number, j: number) {
  if (!playing || s.end || !$('shade').hidden || ai(i)) return;
  const why = reason(s, i, j);
  if (!act(s, i, j)) {
    flash(why);
    ring(135, 0, 0.24);
    return;
  }
  flash(settlements[i] + ' · ' + actions[j] + ' · ' + tips[j]);
  ring(430 + 18 * j, i ? 0.7 : -0.7, 0.32);
  refresh();
}
function flash(msg: string, ms = 2600) {
  message = msg;
  until = performance.now() + ms;
  hint();
}
function goal() {
  if (s.mode === 'duel') return 'Högst poäng vid matchens slut vinner.';
  return (
    'Minst 20 invånare och mat i varje by. Håll leden öppen vid slutet. Högst 100 s avbrott och ' +
    maxLoss(s) +
    ' förlorade lager. Minst 4 leveranser efter floden.'
  );
}
let warning = '';
function hint() {
  const n = nextFlood(s),
    log = s.log[s.log.length - 1],
    cut = !route(s);
  const tip = paused
    ? 'Paus · du kan fortfarande ge order'
    : cut
      ? 'Leden bruten! Bygg kajer, kanal eller högbro.'
      : warning
        ? warning
        : log && s.sec - log.at < 8 && s.sec > 8
          ? log.text
          : s.sec < 90
            ? 'Bygg en kaj eller välj Virke för en vall. Håll mellanslag för vattenlinjen.'
            : s.sec < s.tideAt && s.mode !== 'duel' && s.towns[0].promise < 2
              ? 'Fyrön erbjuder hjälp · ge ett löfte och leverera före floden.'
              : s.mode === 'duel'
                ? 'Poäng · ' + score(s, 0) + ' mot ' + score(s, 1)
                : s.sec < s.tideAt
                  ? 'Skydda lagret med vall, pålhus eller flytt. Håll leden öppen efter floden.'
                  : 'Efter floden · ' +
                    s.rescued +
                    '/4 leveranser · ' +
                    s.broken +
                    '/100 s avbrott · ' +
                    s.lostStores +
                    '/' +
                    maxLoss(s) +
                    ' lager förlorade';
  $('hintline').textContent = performance.now() < until ? message : tip;
  $('hintline').style.top = $('top').getBoundingClientRect().bottom + 7 + 'px';
}
function refresh() {
  const n = nextFlood(s);
  const prediction = outlook(s);
  const risk = settlements.filter((_, i) => prediction.shortages[i]);
  warning =
    n && n - s.sec <= 60
      ? 'Flod om ' +
        (n - s.sec) +
        ' s · ' +
        (prediction.route ? 'Prognos · ' + prediction.route : 'Leden bryts')
      : '';
  if (risk.length) warning += (warning ? ' · ' : '') + 'Matbrist inom 1 min i ' + risk.join(' och ');
  $('clock').textContent = fmt(s.sec) + ' / 10:00' + (paused ? ' · Paus' : '');
  $('sea').textContent = n ? (n === 540 ? 'Stormflod' : 'Flod') + ' om ' + fmt(n - s.sec) : 'Högvatten';
  $('traffic').textContent =
    (route(s) || 'Avbrott') +
    ' · ' +
    (s.freight.length
      ? s.freight.length + ' på väg'
      : s.nextShipment + 16 <= duration
        ? 'avgång ' + fmt(s.nextShipment)
        : 'sista turen');
  $('speed').textContent = speed + '×';
  $('pause').textContent = paused ? 'Fortsätt' : 'Pausa';
  ($('forecast') as HTMLButtonElement).disabled = !n;
  $('forecast').classList.toggle('on', forecast || held);
  $('forecast').title = 'Håll mellanslag för att se var nästa flod når';
  s.towns.forEach((t, i) => {
    const r = request(s, i),
      p = t.promise;
    $('stat' + i).textContent = t.people + ' bybor · ' + t.food + ' mat · ' + t.wood + ' virke';
    $('state' + i).textContent =
      FOLK[t.folk].name +
      ' · ' +
      (t.work >= 0
        ? projects[t.work].title + ' klar om ' + (t.ready - s.sec) + ' s'
        : 'Samlar · ' + actions[t.focus]) +
      ' · ' +
      (t.lost ? 'Lager förlorat' : protectedStore(t) ? 'Lager säkert' : 'Lager hotat');
    $('deal' + i).textContent =
      s.mode === 'duel'
        ? 'Poäng ' + score(s, i)
        : 'Förtroende ' +
          t.trust +
          ' · ' +
          (p === 2
            ? 'Avtal uppfyllt'
            : p === 3
              ? 'Brutet löfte'
              : s.sec < 90
                ? 'Grannen hör av sig 1:30'
                : s.sec >= s.tideAt
                  ? 'Avtal stängt'
                  : r.name + ' · ' + (p ? 'Lovat ' : '') + r.amount + ' ' + r.resource + ' mot ' + r.reward);
    if (ai(i)) {
      $('plan').textContent =
        'Höjden · ' +
        (t.done[0] ? 'Kaj klar' : 'Bygger kaj först') +
        ' · ' +
        t.deliveries +
        ' leveranser mottagna';
      $('goalText').textContent = goal();
      return;
    }
    actions.forEach((a, j) => {
      const b = $('c' + i + 'a' + j),
        k = j - 3,
        why = reason(s, i, j);
      const key = i ? '' : keys[j].toUpperCase() + ' · ';
      b.className = j === t.focus ? 'on' : t.done[k] ? 'done' : !why && j >= 10 ? 'offer' : '';
      b.setAttribute('aria-disabled', String(!!why));
      b.title = tips[j] + (projects[k] ? ' ' + buildTime(t, k) + ' s.' : '') + (why ? ' ' + why + '.' : '');
      b.querySelector('small')!.textContent =
        key +
        (j < 3
          ? ['+10', '+8', '×2'][j]
          : projects[k]
            ? t.done[k]
              ? '✓ klar'
              : t.work === k
                ? t.ready - s.sec + ' s'
                : cost(t, k) + ' virke'
            : p === 2
              ? '✓'
              : j === 10
                ? 'Avtal'
                : r.amount + ' ' + r.resource);
    });
  });
  hint();
}
function toggle() {
  paused = !paused;
  until = 0;
  refresh();
}
$('pause').onclick = toggle;
$('speed').onclick = () => {
  speed = ({ 1: 3, 3: 10, 10: 30, 30: 1 } as Record<number, number>)[speed];
  refresh();
};
$('forecast').onclick = () => {
  forecast = !forecast;
  refresh();
};
function menu() {
  paused = true;
  held = false;
  refresh();
  $('shade').hidden = false;
  $('sheet').innerHTML =
    `<h2>Paus</h2><p>${goal()}</p><p>Byarna skickar mat var tjugonde sekund om det finns minst 18 mat kvar. Matbrist kostar två bybor per skörd.</p>
  <small>1–9, 0, Q, W styr Salthamn. Musen styr valfri spelarby. P pausar. Håll mellanslag för prognos. Zooma med hjulet och dra kartan. Dubbelklick återställer kameran.</small>
  ${options()}<button id="resume" class="primary">Fortsätt</button><button id="exit">Avsluta till kustmenyn</button>`;
  $('resume').onclick = () => {
    $('shade').hidden = true;
    toggle();
  };
  $('exit').onclick = () => {
    if (confirm('Avsluta den pågående matchen?')) setup();
  };
  bindOptions();
}
$('settings').onclick = menu;
window.addEventListener('keydown', (e) => {
  if (!playing || s.end || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === 'Escape') {
    if (!e.repeat) {
      if ($('shade').hidden) menu();
      else $('resume')?.click();
    }
    return;
  }
  if (!$('shade').hidden) return;
  if (e.code === 'Space') {
    e.preventDefault();
    if (!held) {
      held = true;
      refresh();
    }
    return;
  }
  if (e.repeat) return;
  if (e.key.toLowerCase() === 'p') toggle();
  const j = keys.indexOf(e.key.toLowerCase());
  if (j >= 0) order(0, j);
});
window.addEventListener('keyup', (e) => {
  if (e.code === 'Space' && held) {
    held = false;
    refresh();
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing && !s.end) {
    paused = true;
    held = false;
    refresh();
  }
});
function best() {
  return Number(read('best' + s.week)) || 0;
}
function chart(title: string, state: Coast) {
  const water = state.tide ? 46 : 32;
  const line = route(state);
  return `<figure><svg viewBox="0 0 160 60" aria-label="${title}"><rect width="160" height="60" fill="#69945f"/>
  <rect x="${80 - water}" width="${2 * water}" height="60" fill="#238b98"/>
  <path d="M25 31H135" stroke="${line ? '#fadd9b' : '#9ed0d2'}" stroke-width="${line ? 5 : 1}" stroke-dasharray="${!line || line === 'Färja' || line === 'Kanal' ? '7 3' : 'none'}"/>
  ${state.towns.map((t, i) => '<circle cx="' + (i ? 135 : 25) + '" cy="31" r="10" fill="' + (t.lost ? '#994325' : '#ffeba0') + '"/>').join('')}</svg>
  <small>${title} · ${line || 'Avbrott'}</small></figure>`;
}
function finish() {
  playing = false;
  paused = true;
  $('playing').hidden = true;
  const win = s.winner === 0 && s.mode !== 'duel',
    next = win && s.mode === 'solo' && chapter < 2;
  const points = score(s, 0) + score(s, 1) - s.broken * 2;
  let record = '';
  if (win && s.mode === 'weekly' && !practice) {
    if (points > best() && !write('best' + s.week, String(points))) record = 'Rekordet kunde inte sparas.';
    else record = 'Veckans kust · ' + points + ' poäng · lokalt rekord ' + best();
  }
  if (next) sessionMemory.set(chapter + 1, memoryOf(s));
  if (next && !write('chapter' + (chapter + 1), JSON.stringify(memoryOf(s))))
    record = 'Kunde inte spara kapitlet lokalt.';
  ring(win ? 880 : 147, 0, 1.8);
  $('shade').hidden = false;
  $('sheet').classList.add('report');
  $('sheet').innerHTML =
    `<span class="kicker">Kustkrönika · ${fmt(s.sec)} ${practice ? '· Övning' : ''}</span>
    <h1>${s.end}</h1>
    <p>${s.towns.map((t, i) => settlements[i] + ' · ' + t.people + ' bybor · ' + t.food + ' mat · ' + score(s, i) + ' poäng').join('<br>')}</p>
    <div class="maprow">${checkpoints.map((c, i) => chart(fmt(c.sec), c) + (crossings[i] ? chart(fmt(crossings[i].sec), crossings[i]) : '')).join('')}${chart('Slut', s)}</div>
    <p>${s.lostStores} förlorade lager · ${s.interrupted} avbrott i trafiken · ${s.broken} s utan led · ${s.rescued} leveranser efter floden</p>
    ${win ? '' : '<small>' + goal() + '</small>'}
    <div class="log rule">${s.log.map((l) => '<div><time>' + fmt(l.at) + '</time>' + esc(l.text) + ' · ' + l.people + ' bybor</div>').join('')}</div>
    <span class="record">${record}</span>
    <div class="row">${next ? '<button class="primary" id="next">Nästa kapitel</button>' : ''}
    ${checkpoints.map((c, i) => '<button id="retry' + i + '">Spela från ' + fmt(c.sec) + '</button>').join('')}
    <button id="home">Kustmeny</button></div>`;
  if (next)
    $('next').onclick = () => {
      chapter++;
      setup();
    };
  checkpoints.forEach(
    (c, i) =>
      ($('retry' + i).onclick = () => {
        s = structuredClone(c);
        practice = true;
        checkpoints.length = i + 1;
        crossings.length = i;
        $('sheet').classList.remove('report');
        start();
      }),
  );
  $('home').onclick = setup;
}
function tick() {
  const before = route(s),
    n = nextFlood(s);
  stepCoast(s);
  if (n && s.sec === n - 60) {
    checkpoints.push(structuredClone(s));
    ring(732, -0.56, 2);
    ring(1098, -0.52, 1.5);
  }
  if (n && s.sec === n) crossings.push(structuredClone(s));
  if (before && !route(s)) {
    ring(130, 0, 2);
    ring(148, 0, 1.5);
  } else if (s.freight.length && s.freight[0].sent === s.sec)
    ring(440, s.freight[0].from ? 0.75 : -0.75, 0.41);
  if (s.end) finish();
}
function frame(now: number) {
  const dt = Math.max(0, Math.min(0.25, (now - last) / 1000));
  last = now;
  if (!paused) time += dt;
  if (playing && !paused) {
    part += dt * speed;
    if (part >= 1) {
      while (part >= 1 && !s.end) {
        part--;
        tick();
      }
      refresh();
    }
  }
  if (until && now >= until) {
    until = 0;
    hint();
  }
  const n = nextFlood(s),
    show = playing && !!n && (forecast || held || n - s.sec <= 40);
  const labels = view?.draw(s, time, Math.min(part, 1), show, quality, calm, !playing && !s.end);
  s.towns.forEach((t, i) => {
    const el = $('marker' + i);
    el.hidden = !labels || !show;
    if (labels && show) {
      const safe = protectedStore(t);
      el.style.left = labels[i][0] + 'px';
      el.style.top = labels[i][1] + 'px';
      el.classList.toggle('danger', !safe);
      el.textContent = t.lost ? '× Förlorat' : safe ? '✓ Skyddat' : '! Lager i fara';
    }
  });
  requestAnimationFrame(frame);
}
setup();
requestAnimationFrame(frame);
