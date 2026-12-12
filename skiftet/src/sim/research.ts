import type { Sim } from './sim';

// Ett val per inlärt Skifte. Varje inriktning har två steg.
export const TRACKS = [
  { title: 'Ekonomi', effects: ['+2 i bärförmåga', '+4 i bärförmåga totalt'] },
  { title: 'Samhälle', effects: ['+2 folk per hus och snabbare trohet', '+4 folk per hus och ännu snabbare trohet'] },
  { title: 'Anpassning', effects: ['10 % billigare Skiften', '20 % billigare Skiften totalt'] },
];

export class Research {
  levels = [[0, 0, 0], [0, 0, 0]];
  constructor(private sim: Sim) {}
  available(team: number) {
    return this.sim.skifte.level[team] - this.levels[team].reduce((a, b) => a + b, 0);
  }
  choose(team: number, track: number) {
    if (!Number.isInteger(track) || !TRACKS[track] || !this.levels[team] ||
        this.available(team) < 1 || this.levels[team][track] >= 2) return;
    this.levels[team][track]++;
    this.sim.eco.msg(TRACKS[track].title + ' · ' + TRACKS[track].effects[this.levels[team][track] - 1], team);
  }
}
