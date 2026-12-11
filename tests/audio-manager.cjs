// TEST-051 · the unified audio manager (modules/audio-manager/audio.js) without a browser: mocked Audio, speechSynthesis,
// userActivation and storage. Checks: one sound at a time, recorded first then device voice, autoplay blocked → waits →
// plays after unlock() (on the same reused element), speeds, automatic sounds follow the settings, the microphone wins,
// stop, the Chrome "voice never starts" retry, settings saved on the device.
// Run: node tests/audio-manager.cjs
const assert = require('node:assert/strict');
const {create} = require('../modules/audio-manager/audio.js');
const tick = () => new Promise(r => setImmediate(r));

function world({active = true, allow = true} = {}) {
  const log = [], timers = [];
  const mem = new Map();
  class Audio {
    constructor() { this.src = ''; this.paused = true; this.playbackRate = 1; Audio.made++; Audio.last = this }
    play() { log.push(['play', this.src, this.playbackRate]);
      if (!w.allow && !this.src.startsWith('data:')) { const e = new Error('blocked'); e.name = 'NotAllowedError'; return Promise.reject(e) }
      this.paused = false; Promise.resolve().then(() => this.onplaying && this.onplaying()); return Promise.resolve() }
    pause() { this.paused = true; log.push(['pause']) }
    end() { this.paused = true; this.onended && this.onended() }
  }
  Audio.made = 0;
  const synth = {speaking: false, pending: false, queue: [],
    speak(u) { log.push(['tts', u.text, u.rate, u.lang]); this.queue.push(u); if (w.ttsStarts) { this.speaking = true; u.onstart && u.onstart() } },
    cancel() { log.push(['cancel']); this.speaking = false; const q = this.queue; this.queue = []; q.forEach(u => u.onerror && u.onerror({error: 'canceled'})) },
    resume() {}, finish() { const u = this.queue.shift(); this.speaking = false; u && u.onend && u.onend() }};
  function Utter(text) { this.text = text }
  const g = {Audio, speechSynthesis: synth, SpeechSynthesisUtterance: Utter, navigator: {userActivation: {hasBeenActive: active}},
    setTimeout: (f, ms) => { timers.push({f, ms}); return timers.length }};
  const storage = {get: (k, d) => mem.has(k) ? JSON.parse(mem.get(k)) : d, set: (k, v) => mem.set(k, JSON.stringify(v))};
  const w = {g, log, timers, mem, synth, Audio, allow, ttsStarts: true, storage};
  return w;
}
const CLIPS = {hallo: 'audio/nl/f9473f67.m4a', dag: 'audio/nl/aa.m4a'};

(async () => {
  // 1. recorded first, then device voice; one element reused for every clip; the speed multiplies the teaching speed
  let w = world(), A = create({global: w.g, storage: w.storage, recorded: t => CLIPS[t] || null});
  const states = []; A.subscribe(s => states.push(s.status));
  const btn = {cls: new Set(), classList: {toggle(c, on) { on ? btn.cls.add(c) : btn.cls.delete(c) }, remove(c) { btn.cls.delete(c) }}, setAttribute() {}};
  let p = A.play('hallo', {button: btn}); await tick(); await tick();
  assert.deepEqual(w.log[0], ['play', CLIPS.hallo, 0.85]); assert(btn.cls.has('is-speaking'), 'the playing button is marked');
  assert.equal(A.state.status, 'playing');
  // the second sound stops the first (no overlap) and uses the same element
  const p2 = A.play('dag'); assert.equal(await p, 'stopped', 'the first sound is stopped by the second');
  assert.equal(w.Audio.made, 1, 'one reused <audio> element (Safari / iOS unlock)');
  assert(!btn.cls.has('is-speaking'), 'indicator cleared on the stopped button');
  // device voice for a text without a clip, at 0.7
  A.set('rate', 0.7); const p3 = A.play('Goedemorgen, hoe gaat het?', {lang: 'nl'}); assert.equal(await p2, 'stopped');
  const t = w.log.find(x => x[0] === 'tts'); assert.equal(t[1], 'Goedemorgen, hoe gaat het?'); assert.equal(+t[2].toFixed(3), +(0.75 * 0.7).toFixed(3)); assert.equal(t[3], 'nl-BE');
  w.synth.finish(); assert.equal(await p3, 'ended'); assert.equal(A.state.status, 'idle');
  assert.deepEqual(w.storage.get('leren_audio_prefs').rate, 0.7, 'speed saved on the device');
  A.set('rate', 0.5); assert.equal(A.prefs.rate, 1, 'only 0.7 / 0.85 / 1');

  // 2. autoplay blocked (no tap yet): the sound waits, «blocked» is reported, unlock() inside the tap plays it
  w = world({active: false, allow: false}); A = create({global: w.g, storage: w.storage, recorded: t => CLIPS[t] || null});
  let seen = []; A.subscribe(s => seen.push(s.status));
  let done = null; p = A.play('hallo', {auto: true, onDone: how => done = how}); await tick(); await tick();
  assert.equal(A.blocked, true); assert(seen.includes('blocked'), 'the page is told to show «enable sound»');
  w.allow = true; A.unlock(); await tick(); await tick();
  const plays = w.log.filter(x => x[0] === 'play').map(x => x[1]);
  assert(plays[1].startsWith('data:audio/wav'), 'unlock starts the shared element with silence inside the tap');
  assert.equal(plays[2], CLIPS.hallo, 'the waiting word plays after the tap'); assert.equal(A.blocked, false);
  assert.equal(w.Audio.made, 1);
  // device voice before any tap → blocked too (Chrome / Samsung refuse speechSynthesis before user activation)
  w = world({active: false}); A = create({global: w.g, storage: w.storage});
  p = A.play('Hoe heet je?', {auto: true}); await tick(); assert.equal(A.blocked, true); assert.equal(w.log.filter(x => x[0] === 'tts').length, 0);
  A.unlock(); assert.equal(w.log.filter(x => x[0] === 'tts' && x[1] === 'Hoe heet je?').length, 1, 'TTS after unlock');
  // TTS error «not-allowed» → blocked as well
  w = world(); w.ttsStarts = false; A = create({global: w.g, storage: w.storage});
  A.play('Dag!'); w.synth.queue[0].onerror({error: 'not-allowed'}); assert.equal(A.blocked, true);

  // 3. settings: automatic sounds respect «auto audio» and «Lexi voice»; manual taps always play
  w = world(); A = create({global: w.g, storage: w.storage, recorded: t => CLIPS[t] || null});
  A.set('autoAudio', false); assert.equal(await A.play('hallo', {auto: true}), 'off'); assert.equal(w.storage.get('leren_auto_speech'), false, 'the old auto-voice key stays the source of truth');
  A.play('hallo'); await tick(); assert.equal(w.log.filter(x => x[0] === 'play').length, 1, 'a tap plays even with auto audio off');
  A.set('autoAudio', true); A.set('lexiVoice', false); assert.equal(await A.play('Goed zo!', {auto: true, kind: 'lexi'}), 'off');
  // settings persist and are read back by a new manager (another tab / reload)
  const B = create({global: w.g, storage: w.storage}); assert.equal(B.prefs.lexiVoice, false); assert.equal(B.prefs.autoAudio, true);
  for (const k of ['autoAdvance', 'answerSounds']) { A.set(k, false); assert.equal(create({global: w.g, storage: w.storage}).prefs[k], false, k + ' saved') }
  // an old install with only leren_auto_speech=false keeps auto voice off
  w = world(); w.mem.set('leren_auto_speech', 'false'); assert.equal(create({global: w.g, storage: w.storage}).prefs.autoAudio, false);

  // 4. the microphone wins: listening stops the sound and refuses automatic ones; a tap still plays
  w = world(); A = create({global: w.g, storage: w.storage, recorded: t => CLIPS[t] || null});
  p = A.play('hallo'); await tick(); A.mic(true); assert.equal(await p, 'stopped'); assert.equal(await A.play('dag', {auto: true}), 'busy');
  A.mic(false); A.play('dag', {auto: true}); await tick(); assert.equal(w.log.filter(x => x[0] === 'play').pop()[1], CLIPS.dag);

  // 5. stop() (leaving a lesson) silences clip and voice
  A.stop(); assert.equal(A.state.status, 'idle'); assert(w.log.some(x => x[0] === 'pause'));

  // 6. Chrome hang: the voice never starts → cancel and speak once more; still silent → «voice stuck» note
  w = world(); w.ttsStarts = false; let stuck = null; A = create({global: w.g, storage: w.storage, noVoice: s => stuck = s});
  p = A.play('Tot ziens'); assert.equal(w.timers[0].ms, 2500); w.timers[0].f();
  assert.equal(w.log.filter(x => x[0] === 'tts').length, 2, 'spoken once more'); w.timers[1].f(); assert.equal(stuck, true); assert.equal(await p, 'failed');

  // 7. a missing clip falls back to the device voice and the host forgets it
  w = world(); let forgot = null; A = create({global: w.g, storage: w.storage, recorded: () => 'audio/nl/missing.m4a', clipFailed: u => forgot = u});
  p = A.play('kat'); await tick(); w.Audio.last.onerror();
  assert.equal(forgot, 'audio/nl/missing.m4a'); assert.equal(w.log.filter(x => x[0] === 'tts' && x[1] === 'kat').length, 1, 'device voice instead');
  w.synth.finish(); assert.equal(await p, 'ended');
  // a clip that ends normally resolves 'ended' and calls onDone once
  w = world(); A = create({global: w.g, storage: w.storage, recorded: t => CLIPS[t] || null}); let n = 0;
  p = A.play('hallo', {onDone: () => n++}); await tick(); w.Audio.last.end(); assert.equal(await p, 'ended'); assert.equal(n, 1);
  console.log('PASS audio-manager: one sound at a time, recorded then device voice, one reused element, speeds 0.7/0.85/1, autoplay blocked → waits → plays after a tap, auto audio / Lexi voice / auto-advance / tones saved, microphone wins, stop, Chrome voice retry');
})().catch(e => { console.error(e); process.exit(1) });
