// TEST-051 · one audio manager for every lesson sound (words, phrases, listening tasks, Lexi, the right answer after a
// mistake, answer tones). Before it, app.js, the course player, the clock and the diphthong widget each had a player of
// their own, so two sounds could overlap and none of them knew when the browser had blocked autoplay.
//
// What it does:
// · one sound at a time: a new sound stops the previous one (recorded clip or device voice), whoever started it;
// · recorded clips first (the host says which URL a text has), device voice (TTS) otherwise;
// · ONE reused <audio> element: once a tap has started it (unlock), Safari / iOS PWA let it play later sounds that start
//   from a timer, which a new Audio() per word does not get;
// · autoplay blocked (no tap yet: Chrome, Samsung Internet, Safari) → state "blocked", the sound waits; the page shows an
//   «enable sound» button that calls unlock() inside the tap and the waiting sound plays then;
// · speeds 0.7 / 0.85 / 1 (a multiplier of the app's teaching speed), a "playing" state for the indicator, stop();
// · the microphone wins: while it listens, automatic sounds are refused and a playing one is stopped;
// · the page hidden / closed, or a lesson left → stop;
// · settings saved on the device: auto audio, auto-advance, right/wrong tones, speed, Lexi's voice.
// TEST-053 (owner's manual test on lerenbe.com: «auto voice does not work», «the right answer shows for half a second»):
// · state "loading" from play() until the sound really starts, so nobody mistakes a clip that is still loading for silence;
// · the first tap anywhere on the page unlocks sound (Safari / iOS / Samsung): later sounds started by a timer still play,
//   and a sound that waited for that tap plays then (the «enable sound» button stays as the visible way);
// · the same automatic sound asked twice (two screens, a re-render) is said once;
// · one shared «next question» planner for every lesson: Fast 2 s / Normal 3 s / Slow 5 s / Manual; it never moves while a
//   sound is loading or playing, leaves reading time after it, gives long sentences more time and is cancelled by a newer
//   card, a tap on the answer, leaving the lesson or switching to Manual.
// No network, no AI: everything is local. Works without a DOM for the unit tests (node, mocked Audio / speechSynthesis).
(function (root) {
  'use strict';
  const RATES = [0.7, 0.85, 1];
  const PREFS_KEY = 'leren_audio_prefs', AUTO_KEY = 'leren_auto_speech';
  const DEFAULTS = {autoAudio: true, autoAdvance: true, answerSounds: true, rate: 1, lexiVoice: true, advance: 'normal'};
  // TEST-053: how long the right answer stays on screen before the next question (ms); 'manual' = until «Далі».
  const ADVANCE = {fast: 2000, normal: 3000, slow: 5000, manual: 0};
  const AFTER_SOUND = {fast: 800, normal: 1200, slow: 2000, manual: 0}; // reading time after the word / sentence was said
  const SPEEDS = Object.keys(ADVANCE);
  // Long answers need more reading time: +45 ms per character above 18 (≈ +1 s for a 40-character sentence), at most +4 s,
  // scaled with the speed (fast ×0.6, slow ×1.5).
  function advanceMs(speed, text) {
    if (!ADVANCE[speed]) return 0;
    const extra = Math.min(4000, Math.max(0, String(text || '').length - 18) * 45) * ({fast: 0.6, slow: 1.5}[speed] || 1);
    return Math.round(ADVANCE[speed] + extra);
  }
  // Old settings had only «move on automatically: on / off»: off stays Manual, on becomes Normal (3 s).
  function fixPrefs(p) {
    if (!RATES.includes(p.rate)) p.rate = 1;
    if (!SPEEDS.includes(p.advance)) p.advance = p.autoAdvance === false ? 'manual' : 'normal';
    p.autoAdvance = p.advance !== 'manual';
    return p;
  }
  // Silence: playing it inside a tap unlocks the shared element (iOS needs a real play() from the gesture).
  // TEST-053: the site's CSP (media-src 'self' blob:) refuses data: URLs, so the old data: silence never played on lerenbe.com;
  // the browser now gets 0.1 s of real silence (8 kHz, 8-bit WAV made here) as a blob: URL — no file, no network.
  // The data: form stays only for the Node unit tests (no Blob / URL there).
  const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  function silenceUrl(g) {
    try {
      if (g.Blob && g.URL && typeof g.URL.createObjectURL === 'function') {
        const n = 800, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, t) => { for (let i = 0; i < t.length; i++) b[o + i] = t.charCodeAt(i) };
        w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
        v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44);
        return g.URL.createObjectURL(new g.Blob([b], {type: 'audio/wav'}));
      }
    } catch (e) {}
    return SILENCE;
  }

  function create(opts = {}) {
    const g = opts.global || root;
    const store = opts.storage || {
      get(k, d) { try { const v = g.localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch (e) { return d } },
      set(k, v) { try { g.localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
    };
    const host = {
      recorded: opts.recorded || (() => null),   // (text, lang) → URL of a recorded clip or null
      voice: opts.voice || null,                 // (utterance, lang) → pick a device voice (app.js keeps its picker)
      ttsLang: opts.ttsLang || (l => ({nl: 'nl-BE', en: 'en-GB', fr: 'fr-BE'})[l] || l),
      recRate: opts.recRate == null ? 0.85 : opts.recRate, // recordings are made at -10 %: 0.85 → about 0.77 of normal speed
      ttsRate: opts.ttsRate == null ? 0.75 : opts.ttsRate,
      noVoice: opts.noVoice || (() => {}),       // (stuck) → tell the learner how to install / restart a voice
      clipFailed: opts.clipFailed || (() => {})  // (url) → the host forgets a missing clip
    };
    const saved = store.get(PREFS_KEY, {}) || {};
    let prefs = fixPrefs(Object.assign({}, DEFAULTS, {advance: undefined}, saved));
    prefs.autoAudio = store.get(AUTO_KEY, prefs.autoAudio) !== false; // the old «auto voice» switch stays the source of truth
    const listeners = new Set(), sources = {}; // sources[lang](text) → clip URL (the course player registers en / fr)
    const clipFor = (text, lang) => (sources[lang] && sources[lang](text)) || host.recorded(text, lang) || null;
    let state = {status: 'idle', text: '', kind: '', button: null};
    let silent = null; const quiet = () => silent || (silent = silenceUrl(g));
    let token = 0, el = null, unlocked = false, blocked = false, waiting = null, micBusy = false, ttsTok = 0, ctx = null, lastAuto = null, gestureAt = -1;
    const now = () => (g.performance && typeof g.performance.now === 'function') ? g.performance.now() : Date.now();
    const webkitOnly = () => { const ua = (g.navigator && g.navigator.userAgent) || ''; return /AppleWebKit/.test(ua) && !/Chrome|Chromium|CriOS|Android|Edg\//.test(ua) };

    const activated = () => { const a = g.navigator && g.navigator.userActivation; return !a || a.hasBeenActive || unlocked };
    function emit(next) {
      const prevBtn = state.button;
      state = Object.assign({status: 'idle', text: '', kind: '', button: null}, next);
      if (prevBtn && prevBtn !== state.button && prevBtn.classList) { prevBtn.classList.remove('is-speaking'); prevBtn.setAttribute && prevBtn.setAttribute('aria-busy', 'false') }
      if (state.button && state.button.classList) {
        const on = state.status === 'playing';
        state.button.classList.toggle('is-speaking', on); state.button.setAttribute && state.button.setAttribute('aria-busy', String(on));
      }
      for (const f of listeners) { try { f(Object.assign({blocked}, state)) } catch (e) {} }
    }
    function element() {
      if (el) return el;
      if (typeof g.Audio !== 'function') return null;
      el = new g.Audio(); el.preload = 'auto';
      try { el.preservesPitch = true } catch (e) {}
      return el;
    }
    function silenceAll() {
      ++ttsTok;
      try { if (el) { el.onended = el.onerror = el.onplaying = null; el.pause() } } catch (e) {}
      try { g.speechSynthesis && (g.speechSynthesis.speaking || g.speechSynthesis.pending) && g.speechSynthesis.cancel() } catch (e) {}
    }
    let current = null; // the sound being played or waiting for unlock
    function finish(item, how) {
      if (!item || item.finished) return; item.finished = true;
      if (current === item) current = null;
      if (how === 'ended' || how === 'failed') { try { item.onDone && item.onDone(how) } catch (e) {} }
      item.resolve && item.resolve(how);
    }
    function stop(reason = 'stopped') {
      const c = current;
      ++token; waiting = null; silenceAll();
      if (c) finish(c, 'stopped');
      if (state.status !== 'idle') emit({status: 'idle'});
      return reason;
    }
    function markBlocked(item) {
      blocked = true; waiting = item; current = item; ++token; // the waiting sound starts again only from unlock()
      emit({status: 'blocked', text: item.text, kind: item.kind, button: item.button});
    }

    // Device voice. Chrome can hang after a blocked call or a cancel(): if the voice has not started in 2.5 s, cancel and
    // speak once more; if that also stays silent, the device voice is stuck (the learner is told how to restart it).
    function tts(item, my, done) {
      const s = g.speechSynthesis, U = g.SpeechSynthesisUtterance;
      if (!s || !U) { host.noVoice(false); done('failed'); return }
      if (!activated()) { markBlocked(item); return }
      const make = () => {
        const u = new U(String(item.text || ''));
        u.lang = host.ttsLang(item.lang); u.rate = (item.ttsRate || host.ttsRate) * prefs.rate * (item.rate || 1); u.volume = 1;
        if (host.voice) { const ok = host.voice(u, item.lang); if (ok === false) return null }
        return u;
      };
      const first = make(); if (!first) { host.noVoice(false); done('failed'); return }
      const t = ++ttsTok;
      const speak = (u, retried) => {
        let started = false;
        u.onstart = () => { started = true; blocked = false; if (my === token) emit({status: 'playing', text: item.text, kind: item.kind, button: item.button}) };
        u.onend = () => { if (my === token) done('ended') };
        u.onerror = e => {
          if (my !== token) return;
          const err = e && e.error;
          if (err === 'not-allowed') { markBlocked(item); return }
          if (err !== 'interrupted' && err !== 'canceled') host.noVoice(false);
          done(err === 'interrupted' || err === 'canceled' ? 'stopped' : 'failed');
        };
        try { s.resume && s.resume() } catch (e) {}
        s.speak(u);
        if (typeof g.setTimeout === 'function') g.setTimeout(() => {
          if (started || t !== ttsTok || my !== token) return;
          u.onerror = u.onend = u.onstart = null; // the cancelled try must not end the sound
          try { s.cancel() } catch (e) {}
          if (retried) { host.noVoice(true); done('failed'); return }
          const again = make(); if (again) speak(again, true);
        }, 2500);
      };
      if (s.speaking || s.pending) { try { s.cancel() } catch (e) {} g.setTimeout(() => { if (t === ttsTok && my === token) speak(first, false) }, 120) }
      else speak(first, false);
    }

    function clip(item, url, my, done) {
      const a = element(); if (!a) { tts(item, my, done); return }
      a.onplaying = () => { if (my === token) emit({status: 'playing', text: item.text, kind: item.kind, button: item.button}) };
      a.onended = () => { if (my === token) done('ended') };
      a.onerror = () => { if (my !== token) return; host.clipFailed(url); tts(item, my, done) };
      try { a.src = url; a.playbackRate = (item.recRate || host.recRate) * prefs.rate * (item.rate || 1) } catch (e) {}
      let p; try { p = a.play() } catch (e) { p = Promise.reject(e) }
      if (p && p.then) p.then(() => { blocked = false; unlocked = true }, err => {
        if (my !== token) return;
        if (err && err.name === 'NotAllowedError') markBlocked(item);
        else if (err && err.name === 'AbortError') {} // a newer sound took over
        else { host.clipFailed(url); tts(item, my, done) }
      });
    }

    /* play(text, {lang, kind, auto, button, rate, onDone}) → Promise of how it ended:
       'ended' | 'stopped' | 'blocked' (waits for unlock) | 'off' (automatic sound switched off) | 'busy' (microphone) | 'failed'
       kind: word · phrase · listen · lexi · answer (automatic sounds of kind 'lexi' also follow the Lexi voice setting). */
    function start(item) {
      const my = ++token; current = item; item.at = now();
      const done = how => { if (my !== token) return; emit({status: 'idle'}); finish(item, how) };
      emit({status: 'loading', text: item.text, kind: item.kind, button: item.button});
      const url = clipFor(item.text, item.lang);
      if (url) clip(item, url, my, done); else tts(item, my, done);
    }
    function play(text, o = {}) {
      const item = {text: String(text || '').trim(), lang: o.lang || 'nl', kind: o.kind || 'word', auto: !!o.auto, button: o.button || null, rate: RATES.includes(o.rate) ? o.rate : 1, onDone: o.onDone, recRate: o.recRate, ttsRate: o.ttsRate};
      if (!item.text) return Promise.resolve('failed');
      if (item.auto && (!prefs.autoAudio || (item.kind === 'lexi' && !prefs.lexiVoice))) return Promise.resolve('off');
      if (micBusy && item.auto) return Promise.resolve('busy');
      // TEST-053: the same automatic sound asked again while it loads / plays, or right after it started, is said once —
      // unless the learner tapped in between (the next card can be the same word: then it is said again).
      if (item.auto && current && !current.finished && current.text === item.text && current.lang === item.lang && current.promise && gestureAt < current.at) return current.promise;
      if (item.auto && lastAuto && lastAuto.text === item.text && lastAuto.lang === item.lang && now() - lastAuto.at < 800 && gestureAt < lastAuto.at) return Promise.resolve('duplicate');
      if (item.auto) lastAuto = {text: item.text, lang: item.lang, at: now()};
      stop();
      item.promise = new Promise(resolve => { item.resolve = resolve; start(item) });
      return item.promise;
    }

    // Inside a tap: start the shared element with silence, prime the device voice, then play what was waiting.
    // TEST-053: a sound that is loading / playing is left alone (a second unlock in the same tap used to cut it).
    function unlock() {
      unlocked = true; blocked = false;
      const w = waiting; waiting = null;
      const busy = !!(current && !current.finished && current !== w);
      const a = element();
      if (a && !busy) { try { a.src = quiet(); const p = a.play(); p && p.catch && p.catch(() => {}) } catch (e) {} }
      try { const s = g.speechSynthesis, U = g.SpeechSynthesisUtterance; if (s && U && !s.speaking && !busy && !w) { /* a waiting sound primes the voice itself */ const u = new U(' '); u.volume = 0; s.speak(u) } } catch (e) {}
      try { const C = g.AudioContext || g.webkitAudioContext; if (C && !ctx) ctx = new C(); ctx && ctx.state === 'suspended' && ctx.resume() } catch (e) {}
      if (w && !w.finished) start(w); else if (!busy) emit({status: 'idle'});
      return true;
    }
    // TEST-053: the first real tap / key anywhere unlocks sound once (Safari and iOS only let the shared element play from a
    // timer after it was started inside a tap); a sound that waits for a tap («blocked») plays at the next tap anywhere.
    // The device voice is primed only on Safari / iOS (Chrome's voice queue can stall after a cancelled empty phrase).
    let primed = false;
    function onGesture(e) {
      if (e && e.isTrusted === false) return;
      gestureAt = now(); // a tap means a new card may ask for the same word again: that is a new request, not a duplicate
      // a tap on an «enable sound» button is handled by its own click (unlocking here would remove it under the finger)
      const t = e && e.target; if (t && t.closest && t.closest('.sound-gate,.lp-sound-gate')) return;
      if (blocked && waiting) { unlock(); return }
      if (primed) return; primed = true; unlocked = true;
      const a = element(), busy = !!(current && !current.finished);
      if (a && !busy) { try { a.src = quiet(); const p = a.play(); p && p.catch && p.catch(() => {}) } catch (e2) {} }
      if (webkitOnly() && !busy) { try { const s = g.speechSynthesis, U = g.SpeechSynthesisUtterance; if (s && U && !s.speaking) { const u = new U(' '); u.volume = 0; s.speak(u) } } catch (e2) {} }
    }

    // TEST-053 · «next question» planner shared by every lesson. advance({text, go, valid}) → plan | null (Manual).
    // It moves (calls go once) when all of these hold: the answer was shown for the speed's time (+ more for long text);
    // no sound is loading or playing; the reading time after the last sound has passed; the page is visible; valid() is true.
    // A newer plan, cancelAdvance(), valid() false, or the setting switched to Manual cancel it. One plan at a time, so an
    // old timer can never move a newer card.
    let plan = null;
    function cancelAdvance() { if (plan) { plan.cancelled = true; try { g.clearTimeout && g.clearTimeout(plan.timer) } catch (e) {} plan = null } }
    function advance(o = {}) {
      cancelAdvance();
      if (prefs.advance === 'manual' || typeof g.setTimeout !== 'function') return null;
      const p = {cancelled: false, t0: now(), quietAt: now(), heard: false, wasHidden: false, timer: 0, text: String(o.text || '')};
      const tick = () => {
        if (p.cancelled || plan !== p) return;
        if (prefs.advance === 'manual' || (o.valid && !o.valid())) { cancelAdvance(); return }
        // a sound that has not started after 2.5 s (a stuck device voice, a lost clip) no longer holds the lesson
        const t = now(), st = state.status, busy = st === 'playing' || (st === 'loading' && !(current && t - current.at > 2500));
        const hidden = !!(g.document && g.document.hidden);
        if (busy) { p.heard = true; p.quietAt = t }
        if (hidden) { p.wasHidden = true; p.quietAt = t }
        const minShown = advanceMs(prefs.advance, p.text), after = p.heard || p.wasHidden ? AFTER_SOUND[prefs.advance] : 0;
        if (!busy && !hidden && t - p.t0 >= minShown && t - p.quietAt >= after) { plan = null; try { o.go && o.go() } catch (e) {} return }
        p.timer = g.setTimeout(tick, 150);
      };
      plan = p; p.timer = g.setTimeout(tick, 150);
      return {cancel: () => { if (plan === p) cancelAdvance() }, get active() { return plan === p }};
    }

    // Short right / wrong tones (Web Audio, no files). Quiet, under half a second; only after a tap (unlock).
    function tone(ok) {
      if (!prefs.answerSounds) return false;
      try {
        const C = g.AudioContext || g.webkitAudioContext; if (!C) return false;
        if (!ctx) { if (!activated()) return false; ctx = new C() }
        if (ctx.state === 'suspended') ctx.resume();
        const now = ctx.currentTime, notes = ok ? [[660, 0], [880, 0.09]] : [[330, 0], [262, 0.12]];
        for (const [f, at] of notes) {
          const o = ctx.createOscillator(), v = ctx.createGain();
          o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f;
          v.gain.setValueAtTime(0.0001, now + at); v.gain.exponentialRampToValueAtTime(0.12, now + at + 0.02); v.gain.exponentialRampToValueAtTime(0.0001, now + at + 0.22);
          o.connect(v); v.connect(ctx.destination); o.start(now + at); o.stop(now + at + 0.25);
        }
        return true;
      } catch (e) { return false }
    }

    function set(k, v) {
      if (!(k in DEFAULTS)) return prefs;
      if (k === 'rate') v = RATES.includes(+v) ? +v : 1;
      else if (k === 'advance') { if (!SPEEDS.includes(v)) return Object.assign({}, prefs); prefs.autoAdvance = v !== 'manual'; if (v === 'manual') cancelAdvance() }
      else v = !!v;
      // the old on / off switch: off = Manual, on = Normal unless a speed was chosen
      if (k === 'autoAdvance') { prefs.advance = v ? (prefs.advance === 'manual' ? 'normal' : prefs.advance) : 'manual'; if (!v) cancelAdvance() }
      prefs[k] = v;
      if (k === 'autoAudio') store.set(AUTO_KEY, v);
      const {autoAudio, ...rest} = prefs; store.set(PREFS_KEY, rest);
      if (k === 'autoAudio' && !v && state.status === 'blocked') stop();
      emit(Object.assign({}, state));
      return Object.assign({}, prefs);
    }
    // Another tab or the settings screen changed a setting.
    function reload() { prefs = fixPrefs(Object.assign({}, DEFAULTS, {advance: undefined}, store.get(PREFS_KEY, {}) || {})); prefs.autoAudio = store.get(AUTO_KEY, true) !== false; if (prefs.advance === 'manual') cancelAdvance(); return Object.assign({}, prefs) }

    function mic(on) { micBusy = !!on; if (micBusy) stop('mic') }

    if (g.document && g.addEventListener) {
      g.document.addEventListener && g.document.addEventListener('visibilitychange', () => { if (g.document.visibilityState === 'hidden') stop('hidden') });
      g.addEventListener('pagehide', () => { cancelAdvance(); stop('hidden') });
      for (const t of ['pointerdown', 'keydown', 'touchend']) g.addEventListener(t, onGesture, {capture: true, passive: true});
      g.addEventListener('storage', e => { if (e && (e.key === PREFS_KEY || e.key === AUTO_KEY)) { reload(); emit(Object.assign({}, state)) } });
    }

    return {
      play, stop, unlock, tone, mic, set, reload, advance, cancelAdvance,
      advanceMs: text => advanceMs(prefs.advance, text),
      get micBusy() { return micBusy },
      get prefs() { return Object.assign({}, prefs) },
      get state() { return Object.assign({blocked}, state) },
      get blocked() { return blocked },
      get unlocked() { return unlocked || activated() },
      subscribe(f) { listeners.add(f); return () => listeners.delete(f) },
      source(lang, fn) { if (typeof fn === 'function') sources[lang] = fn; else delete sources[lang] },
      configure(o) { for (const k in o) if (k in host && o[k] != null) host[k] = o[k] },
      RATES: RATES.slice(), SPEEDS: SPEEDS.slice(), ADVANCE: Object.assign({}, ADVANCE)
    };
  }

  const api = {create, RATES, DEFAULTS, ADVANCE, AFTER_SOUND, advanceMs};
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.LerenAudioManager = api;
  if (root.document && !root.LerenAudio) root.LerenAudio = create();
})(typeof globalThis !== 'undefined' ? globalThis : this);
