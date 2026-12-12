import type { Crowd } from './units';
import type { RtsCamera } from './camera';

// Isolerad grafikmätning. Inga order till simuleringen och ingen autosparning.
export function measure(crowd: Crowd, rc: RtsCamera, setQuality: (q: 'low' | 'med' | 'high') => void) {
  const panel = document.createElement('pre');
  panel.style.cssText =
    'position:fixed;z-index:90;top:10px;left:10px;padding:14px;background:#10292dee;color:white;font:14px/1.6 monospace';
  document.body.append(panel);
  const lines = [
    'Grafiktest · ' + innerWidth + ' × ' + innerHeight + ' CSS-pixlar',
    'Enheter  Nivå   Snitt   p50    p95 (ms)',
  ];
  const levels = ['low', 'med', 'high'] as const;
  const samples: number[] = [];
  let run = -1,
    begin = 0;
  rc.edge = rc.introOn = false;
  function next() {
    run++;
    if (run === 6) {
      panel.textContent = lines.join('\n') + '\nMätning klar';
      const back = document.createElement('button');
      back.textContent = 'Till spelet';
      back.onclick = () => (location.search = '');
      panel.append('  ', back);
      return;
    }
    const size = run < 3 ? 150 : 400;
    while (crowd.count < size) {
      const i = crowd.count;
      crowd.add({
        type: (['worker', 'holder', 'slinger', 'runner'] as const)[i % 4],
        team: i % 2 ? 'B' : 'A',
        x: ((i % 20) - 10) * 1.44,
        z: 19 + Math.floor(i / 20) * 1.25,
        mode: 'walk',
        yaw: i % 2 ? 1 : -1,
        seed: i * 0.71,
        speed: 1.75,
        route: [],
        loop: false,
      });
    }
    setQuality(levels[run % 3]);
    samples.length = 0;
    begin = performance.now();
    panel.textContent = lines.join('\n') + '\nMäter ' + (run + 1) + ' av 6';
  }
  next();
  return (dt: number) => {
    if (run === 6) return;
    const t = (performance.now() - begin) / 1000;
    const angle = Math.max(0, t - 1.5) * Math.PI * 0.5;
    rc.target.set(7 * Math.cos(angle), 2.5, 31 + 6 * Math.sin(angle));
    rc.dest.copy(rc.target);
    if (t < 1.5) return;
    samples.push(dt * 1000);
    if (t < 5.5) return;
    samples.sort((a, b) => a - b);
    const n = samples.length;
    const stats = [
      samples.reduce((a, b) => a + b) / n,
      samples[Math.floor(n * 0.5)],
      samples[Math.floor(n * 0.95)],
    ];
    lines.push(
      crowd.count +
        '      ' +
        levels[run % 3].padEnd(6) +
        stats.map((x) => x.toFixed(1).padStart(6)).join(' '),
    );
    next();
  };
}
