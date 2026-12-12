import type { SimView } from './view';
import {
  amount,
  closure,
  protects,
  harborActions,
  harborHints,
  partners,
  price,
  seconds,
} from './sim/harbor';
import { projects } from './sim/coast';
import { sfx } from './audio';

export function harborPanel(view: SimView) {
  const $ = (key: string) => document.getElementById(key)!;
  const panel = $('harborPanel'),
    toggle = $('harborToggle');
  panel.innerHTML = `
 <div class="phRow"><span class="phLabel">Västkusten</span><button id="leavePort" aria-label="Stäng hamn">×</button></div>
 <div class="phRow"><h2>Salthamn</h2><button id="seePort">Visa kaj</button><button id="seeBase">Till basen</button></div>
 <div class="phInfo"><b id="phState"></b><div id="phShipment"></div><progress id="phProgress" max="1" value="0"></progress><small id="phStats"></small></div>
 <div class="phLabel">Bygg vid kusten</div>
 <div class="phGrid" id="phBuild"></div>
 <div id="phPartner"></div>
 <div class="phGrid" id="phTrade"></div>
 <div class="phGrid" id="phOrders"></div>
 <p id="phHelp" aria-live="polite"></p>
 <div class="phRow"><small id="phDefense">Två fler soldater än motståndaren inom tio rutor stoppar trafiken i deras hamn.</small><button id="seeRival">Fiendens hamn</button></div>`;
  const hint = $('phHelp'),
    progress = $('phProgress') as HTMLProgressElement;
  let hovered = -1,
    changed = -1;
  const buttons = harborActions.map((title, k) => {
    const b = document.createElement('button');
    b.innerHTML = title + '<small></small>';
    b.onclick = () => {
      const s = view.sim,
        why = s.harbor.reason(0, k);
      if (why) {
        hint.textContent = why + '. ' + harborHints[k];
        return;
      }
      if (!view.started || view.paused || s.winner >= 0) return;
      s.command({ type: 'harbor', ids: [], kind: k });
      sfx.click();
    };
    b.onpointerenter = b.onfocus = () => {
      hovered = k;
      changed = -1;
    };
    b.onpointerleave = b.onblur = () => {
      hovered = -1;
      changed = -1;
    };
    $(k < 7 ? 'phBuild' : k < 9 ? 'phTrade' : 'phOrders').append(b);
    return b;
  });
  function go(team: number) {
    const p = view.sim.harbor.ports[team];
    if (p) view.rc.focus(p.x + 1, p.z + 1, -0.77, 42);
  }
  $('seePort').onclick = () => go(0);
  $('seeRival').onclick = () => go(1);
  $('seeBase').onclick = () => {
    const h = view.sim.eco.startSites[0];
    if (h) view.rc.focus(h.x, h.z, 0, 52);
  };
  $('leavePort').onclick = () => (panel.hidden = true);
  toggle.onclick = () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) {
      $('tracks').hidden = true;
      $('skpop').style.display = $('panel').style.display = 'none';
      changed = -1;
    }
  };
  $('gear').addEventListener('click', () => (panel.hidden = true));
  $('skbtn').addEventListener('click', () => (panel.hidden = true));
  window.addEventListener('keydown', (e) => {
    if (
      !view.started ||
      view.paused ||
      view.sim.winner >= 0 ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.repeat
    )
      return;
    if (e.code === 'KeyJ') toggle.click();
  });
  let prev = -1;
  return () => {
    const s = view.sim,
      p = s.harbor.ports[0];
    toggle.hidden = !view.started || !p || s.winner >= 0;
    if (toggle.hidden) {
      panel.hidden = true;
      return;
    }
    if (prev !== s.tick) {
      prev = s.tick;
      const stop = closure(p, s.skifte.sea);
      toggle.textContent = p.blocked
        ? 'Blockad!'
        : p.done[0] && stop && p.work !== 6
          ? 'Hamn !'
          : p.work >= 0
            ? 'Hamn · ' + Math.ceil((p.ready - s.tick) / 20) + ' s'
            : 'Hamn';
      toggle.classList.toggle('phDanger', p.done[0] && !!stop && p.work !== 6);
    }
    if (panel.hidden || changed === s.tick) return;
    changed = s.tick;
    const cause = closure(p, s.skifte.sea),
      running = p.work >= 0;
    const next = s.skifte.revealed(0) ? s.skifte.pending!.variant : -1;
    const forecast =
      next === 0
        ? protects(p, s.skifte.sea + 1.5)
          ? 'Högvatten på väg · lagret är skyddat'
          : 'Högvatten på väg · skydda lagret'
        : next === 1 && !p.done[4] && s.skifte.sea < 1.2
          ? 'Lågvatten på väg · gräv kanal'
          : '';
    const countdown = Math.max(0, Math.ceil((p.ready - s.tick) / 20));
    $('phState').textContent = running
      ? projects[p.work].title + ' · ' + countdown + ' s kvar'
      : cause || 'Farleden öppen';
    $('phShipment').textContent =
      p.work === 0
        ? 'Kajbygget pågår. Varje tur kostar 10 mat.'
        : !p.done[0]
          ? 'Bygg kajen för att öppna leden till Fyrön.'
          : p.cargo
            ? p.amount +
              (p.cargo === 1 ? ' virke' : ' malm') +
              (cause ? ' · väntar' : ' om ' + Math.ceil((p.travel - p.journey) / 20) + ' s')
            : !p.order
              ? 'Handeln är pausad'
              : s.eco.res[0] < 10
                ? '10 mat behövs för nästa tur'
                : 'Förbereder nästa tur';
    progress.value = running
      ? 1 - (p.ready - s.tick) / (20 * seconds(s, 0, p.work))
      : p.cargo
        ? p.journey / p.travel
        : 0;
    $('phStats').textContent =
      p.deliveries +
      (p.deliveries === 1 ? ' last · ' : ' laster · ') +
      p.fish +
      ' mat från fiske · ' +
      Math.floor(p.blockadeTicks / 20) +
      ' s blockad';
    $('phPartner').textContent =
      partners[0] +
      ' · Förtroende ' +
      p.trust +
      ' · ' +
      [
        'Erbjud 60 mat',
        'Hjälp inom ' + Math.max(0, Math.ceil((p.deadline - s.tick) / 20)) + ' s',
        'Löftet uppfyllt',
        'Brutet löfte',
      ][p.pledge];
    buttons.forEach((b, k) => {
      const why = s.harbor.reason(0, k);
      b.classList.toggle('phDone', !!p.done[k]);
      b.classList.toggle('phActive', k >= 9 && p.order === (k === 11 ? 0 : k - 8));
      b.setAttribute('aria-disabled', String(!!why));
      b.title = (why ? why + '. ' : '') + harborHints[k];
      b.querySelector('small')!.textContent =
        k < 7
          ? p.done[k]
            ? '✓ Klar'
            : p.work === k
              ? countdown + ' s'
              : price(s, 0, k) + ' virke · ' + seconds(s, 0, k) + ' s'
          : k === 7
            ? '90 s'
            : k === 8
              ? '60 mat'
              : k === 11
                ? 'Fiske kvar'
                : '+ ' + amount(p, k - 8) + ' / tur';
    });
    hint.textContent =
      hovered >= 0
        ? buttons[hovered].title
        : forecast ||
          (p.last && s.tick - p.lastTick < 180
            ? p.last
            : 'Varje tur kostar 10 mat. Välj virke eller malm för nästa last.');
  };
}
