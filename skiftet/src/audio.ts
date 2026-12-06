/** Ljud: allt syntetiseras med WebAudio, inga filer. Startar först efter första klicket. */
class Sfx {
  private ctx: AudioContext | null = null; private master!: GainNode; vol = 0.5; muted = false; private last = new Map<string, number>(); private amb: GainNode | null = null;
  init() {
    if (this.ctx) { void this.ctx.resume(); return; }
    try { this.ctx = new AudioContext(); } catch { return; }
    this.master = this.ctx.createGain(); this.master.gain.value = this.muted ? 0 : this.vol; this.master.connect(this.ctx.destination); this.ambience();
  }
  set(v: number, m: boolean) { this.vol = v; this.muted = m; if (this.ctx) this.master.gain.value = m ? 0 : v; }
  private ok(k: string, gap: number) { const t = performance.now(); if (t - (this.last.get(k) ?? -1e9) < gap) return false; this.last.set(k, t); return !!this.ctx && !this.muted; }
  private noise(dur: number) { const c = this.ctx!, b = c.createBuffer(1, Math.max(1, (c.sampleRate * dur) | 0), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = b; return s; }
  private env(g: GainNode, t: number, a: number, d: number, peak: number) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  private tone(f0: number, f1: number, dur: number, type: OscillatorType, peak: number, delay = 0) {
    const c = this.ctx!, t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); this.env(g, t, 0.01, dur, peak); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  private burst(dur: number, freq: number, q: number, peak: number, type: BiquadFilterType = 'bandpass', delay = 0) {
    const c = this.ctx!, t = c.currentTime + delay, n = this.noise(dur), f = c.createBiquadFilter(), g = c.createGain(); f.type = type; f.frequency.value = freq; f.Q.value = q; this.env(g, t, 0.005, dur, peak); n.connect(f); f.connect(g); g.connect(this.master); n.start(t); n.stop(t + dur + 0.05);
  }
  click() { if (this.ok('click', 60)) this.tone(900, 600, 0.05, 'square', 0.05); }
  order() { if (this.ok('order', 90)) this.tone(520, 780, 0.09, 'triangle', 0.08); }
  err() { if (this.ok('err', 300)) this.tone(200, 140, 0.18, 'sawtooth', 0.08); }
  hit() { if (this.ok('hit', 70)) { this.burst(0.09, 1800, 2, 0.12); this.tone(160, 70, 0.1, 'sine', 0.1); } }
  shot() { if (this.ok('shot', 90)) this.burst(0.14, 2600, 1.2, 0.07, 'highpass'); }
  die() { if (this.ok('die', 120)) this.tone(300, 90, 0.3, 'triangle', 0.1); }
  build() { if (this.ok('build', 400)) { this.tone(392, 392, 0.14, 'triangle', 0.1); this.tone(523, 523, 0.2, 'triangle', 0.1, 0.14); } }
  collapse() { if (this.ok('col', 300)) { this.burst(0.7, 260, 0.6, 0.35, 'lowpass'); this.tone(90, 40, 0.6, 'sine', 0.2); } }
  /** Förvarning: ett lågt horn, tre toner. */
  horn() { if (!this.ctx || this.muted) return; for (let k = 0; k < 3; k++) { this.tone(110, 110, 0.9, 'sawtooth', 0.12, k * 1.1); this.tone(165, 165, 0.9, 'sine', 0.1, k * 1.1); } }
  shift() { if (!this.ctx || this.muted) return; this.burst(2.6, 400, 0.5, 0.4, 'lowpass'); this.tone(70, 35, 2.4, 'sine', 0.3); }
  win() { if (!this.ctx || this.muted) return; [523, 659, 784, 1047].forEach((f, i) => this.tone(f, f, 0.5, 'triangle', 0.12, i * 0.18)); }
  lose() { if (!this.ctx || this.muted) return; [392, 330, 262, 196].forEach((f, i) => this.tone(f, f, 0.6, 'sawtooth', 0.08, i * 0.28)); }
  // --- musik: genererad, lugn pentatonisk melodi över ett dunkande grundtoner; spänning vid fara, mörk vid Skifte
  musicOn = true; private mood = 0; private mTimer: number | null = null; private mStep = 0; private mGain: GainNode | null = null;
  setMusic(on: boolean) { this.musicOn = on; if (this.mGain) this.mGain.gain.value = on ? 0.55 : 0; }
  setMood(m: number) { this.mood = m; }
  startMusic() {
    if (!this.ctx || this.mTimer !== null) return; const c = this.ctx; this.mGain = c.createGain(); this.mGain.gain.value = this.musicOn ? 0.55 : 0; this.mGain.connect(this.master);
    const calm = [0, 3, 5, 7, 10, 12, 7, 5], tense = [0, 1, 5, 6, 7, 3, 1, 0], dark = [0, -2, 3, 1, -5, 0, -2, -5];
    const note = (f: number, dur: number, type: OscillatorType, peak: number, delay = 0) => { const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; this.env(g, t, 0.35, dur, peak); o.connect(g); g.connect(this.mGain!); o.start(t); o.stop(t + dur + 0.5); };
    const tick = () => {
      if (!this.ctx || !this.musicOn || this.muted) return; const m = this.mood, sc = m === 2 ? dark : m === 1 ? tense : calm; const root = m === 2 ? 98 : m === 1 ? 110 : 123.47;
      const k = this.mStep++; const semi = sc[(k * 3 + (k >> 2)) % sc.length]; const f = root * Math.pow(2, (semi + (m === 0 && k % 8 === 7 ? 12 : 12)) / 12);
      note(f, m === 1 ? 1.4 : 2.6, m === 2 ? 'sawtooth' : 'triangle', m === 2 ? 0.05 : 0.08);
      if (k % 4 === 0) { note(root / 2, 7, 'sine', 0.16); note(root * 0.75, 7, 'sine', 0.07, 0.1); }
      if (m === 1 && k % 2 === 0) this.tone(root, root * 0.9, 0.18, 'square', 0.03);
    };
    tick(); this.mTimer = window.setInterval(tick, 1900);
  }
  private ambience() {
    const c = this.ctx!, n = this.noise(4); n.loop = true; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500; const g = c.createGain(); g.gain.value = 0.05; this.amb = g;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.12; const lg = c.createGain(); lg.gain.value = 0.03; lfo.connect(lg); lg.connect(g.gain); lfo.start(); n.connect(f); f.connect(g); g.connect(this.master); n.start();
  }
}
export const sfx = new Sfx();
