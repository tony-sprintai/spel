/** Berättarröst via webbläsarens talsyntes (svenska om rösten finns). Ingen ljudfil, inget nätverk. */
const KEY = 'skiftet.narr';
let last = '';
export const narrator = {
  supported(): boolean { return typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined'; },
  on(): boolean { try { return localStorage.getItem(KEY) !== '0'; } catch { return true; } },
  set(on: boolean) { try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* */ } if (!on) this.stop(); },
  stop() { if (this.supported()) speechSynthesis.cancel(); last = ''; },
  say(text: string, queue = false) {
    if (!this.supported() || !this.on() || !text || text === last) return; last = text;
    if (!queue) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, '')); u.lang = 'sv-SE'; u.rate = 0.96; u.pitch = 0.92; u.volume = 0.9;
    const v = speechSynthesis.getVoices().find(x => x.lang.toLowerCase().startsWith('sv')); if (v) u.voice = v;
    speechSynthesis.speak(u);
  },
};
