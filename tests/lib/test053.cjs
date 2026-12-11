// TEST-053 · shared fakes for the voice / audio regression tests (no real sound, no real microphone, no network).
// AUDIO: every <audio>.play() is logged; a clip "plays" for window.__clipMs (default 400 ms) and then fires «ended», as a
// real recording does. window.__deny = true → play() rejects with NotAllowedError (browser autoplay policy, as Safari /
// Samsung Internet do before a tap). Device voice: speechSynthesis.speak is logged and «speaks» for __ttsMs.
// SR: a controlled SpeechRecognition. window.__heard = {lang: 'uk', text: '…'} is what the learner "says": a recogniser
// whose lang starts with that language returns the text (once: the learner said it once); any other language returns nothing (no-speech), which is what a
// Dutch recogniser does with Ukrainian speech. window.__srError = 'network' | 'not-allowed' | … makes it fail instead;
// window.__srUnsupported = ['nl-BE'] answers language-not-supported for those codes. Every start / abort is logged.
// This is EMULATION: it proves what the app does with the browser's events, not that a real microphone recognises speech.
const AUDIO = () => {
  window.__audio = []; window.__tts = []; window.__deny = false; window.__clipMs = 400; window.__ttsMs = 400;
  const P = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    const src = (this.src || '').split('/').pop();
    if (/^(data|blob):/.test(this.src || '') || /^audio\/wav/.test(src)) return Promise.resolve(); // the unlock silence
    if (window.__deny) { window.__audio.push({src, denied: true, t: performance.now()}); const e = new Error('blocked'); e.name = 'NotAllowedError'; return Promise.reject(e) }
    window.__audio.push({src, t: performance.now()});
    const el = this, my = (el.__n = (el.__n || 0) + 1);
    setTimeout(() => { if (el.__n === my) el.dispatchEvent(new Event('playing')) }, 10);
    clearTimeout(el.__end); el.__end = setTimeout(() => { if (el.__n === my) { el.__ended = true; el.dispatchEvent(new Event('ended')) } }, 10 + window.__clipMs);
    return Promise.resolve();
  };
  const pause = HTMLMediaElement.prototype.pause;
  HTMLMediaElement.prototype.pause = function () { this.__n = (this.__n || 0) + 1; clearTimeout(this.__end); try { pause.call(this) } catch (e) {} };
  const S = window.speechSynthesis;
  if (S) {
    let cur = null;
    S.speak = u => { window.__tts.push({text: u.text, lang: u.lang, t: performance.now()}); if (!u.text.trim()) return; cur = u;
      setTimeout(() => { if (cur === u) { u.onstart && u.onstart(); u.dispatchEvent && u.dispatchEvent(new Event('start')) } }, 10);
      setTimeout(() => { if (cur === u) { cur = null; u.onend && u.onend(); u.dispatchEvent && u.dispatchEvent(new Event('end')) } }, 10 + window.__ttsMs) };
    S.cancel = () => { const u = cur; cur = null; if (u && u.onerror) u.onerror({error: 'canceled'}) };
    Object.defineProperty(S, 'speaking', {get: () => !!cur, configurable: true}); Object.defineProperty(S, 'pending', {get: () => false, configurable: true});
  }
};
const SR = () => {
  window.__sr = []; window.__heard = null; window.__srError = ''; window.__srUnsupported = [];
  class Rec {
    constructor() { this.lang = ''; window.__sr.push({event: 'new', r: this}) }
    start() {
      const me = this; window.__sr.push({event: 'start', lang: me.lang}); me.__live = true;
      setTimeout(() => {
        if (!me.__live) return;
        if (window.__srUnsupported.includes(me.lang)) { me.onerror && me.onerror({error: 'language-not-supported'}); me.__live = false; me.onend && me.onend(); return }
        if (window.__srError) { me.onerror && me.onerror({error: window.__srError}); me.__live = false; me.onend && me.onend(); return }
        const h = window.__heard;
        if (h && me.lang.toLowerCase().startsWith(h.lang)) { window.__heard = null; /* said once */ const alt = [{transcript: h.text, confidence: .9}]; alt.isFinal = true; me.onresult && me.onresult({results: [alt], resultIndex: 0}) }
        else { me.onerror && me.onerror({error: 'no-speech'}) }
        setTimeout(() => { if (!me.__live) return; me.__live = false; me.onend && me.onend() }, 30);
      }, 40);
    }
    stop() { window.__sr.push({event: 'stop', lang: this.lang}); setTimeout(() => { if (this.__live) { this.__live = false; this.onend && this.onend() } }, 10) }
    abort() { window.__sr.push({event: 'abort', lang: this.lang}); this.__live = false; setTimeout(() => this.onend && this.onend(), 10) }
  }
  window.SpeechRecognition = Rec; window.webkitSpeechRecognition = Rec;
};
// the FNV-1a name of a recorded clip, as app.js audioHash()
const clip = w => { let h = 0x811c9dc5; for (const c of String(w).toLowerCase().replace(/\s+/g, ' ').trim()) { h ^= c.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0 } return h.toString(16).padStart(8, '0') + '.m4a' };
module.exports = {AUDIO, SR, clip};
