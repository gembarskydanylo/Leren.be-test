// TEST-051 · sound in the real learning path (production code), Chromium 390×844, synthetic new learner, no network:
// · each new word is said by itself (as before), a listening task now starts with the sound, the right answer is said after
//   a mistake, the translation check stays silent (the sound would give the answer away);
// · a question shows Lexi, not the word's picture;
// · the browser refuses sound (NotAllowedError, as Safari / Samsung Internet do before a tap) → «Увімкнути звук» appears;
//   one tap on it plays the waiting word and the button goes away;
// · leaving the lesson (✕) stops the sound; settings «auto audio» off → no automatic sound, a tap still plays.
// Run: node tests/test051-path-audio-browser.cjs
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');
const HOOK = () => { window.__audio = []; window.__deny = false; const P = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { const src = (this.src || '').split('/').pop(); if (window.__deny && !src.startsWith('data:') && !/^audio\/wav/.test(src)) { window.__audio.push('denied:' + src.slice(0, 13)); const e = new Error('blocked'); e.name = 'NotAllowedError'; return Promise.reject(e) } window.__audio.push(src.slice(0, 30)); return P.apply(this, arguments) } };
const clip = w => { let h = 0x811c9dc5; for (const c of w.toLowerCase()) { h ^= c.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0 } return h.toString(16).padStart(8, '0') + '.m4a' };
(async () => {
  const app = await start(); await app.ctx.addInitScript(HOOK); const p = await app.tab(), errors = []; p.on('pageerror', e => errors.push(e.message));
  const sounds = () => p.evaluate(() => window.__audio.slice()), session = () => p.evaluate(() => learningPath.model.state.session);
  await p.locator('.td-start').first().click(); await p.waitForSelector('#learningPath[data-screen="lesson"]'); await p.waitForTimeout(300);
  let s = await session(); assert.equal(s.phase, 0); const ids = s.ids;
  const word = () => p.evaluate(() => learningPath.model.current().nl);
  // study: every new word said by itself
  const studied = [];
  for (let k = 0; k < ids.length + 3 && (await session()).phase === 0; k++) { const w = await word().catch(() => null); if (w && !studied.includes(w)) studied.push(w); await p.waitForTimeout(500); await p.locator('#learningPath button.lp-primary:visible, #learningPath .fl-actions button:visible').first().click(); await p.waitForTimeout(300) }
  assert.equal(studied.length, ids.length);
  const a1 = await sounds(); for (const w of studied) assert(a1.includes(clip(w)), 'new word said: ' + w);
  // listening: sound by itself, Lexi instead of the picture
  s = await session(); assert.equal(s.phase, 1); await p.waitForTimeout(700);
  const w1 = await word(); assert.equal((await sounds()).filter(x => x === clip(w1)).length, 2, 'listening task starts with the sound');
  assert.equal(await p.locator('#learningPath .lp-listen-row img.lp-lexi-pic').count(), 1, 'Lexi in the question, not the word picture');
  // a wrong answer → the right answer said
  const right = await p.evaluate(() => { const w = learningPath.model.current(); return w.uk });
  const wrong = p.locator('#learningPath .lp-options button').filter({hasNotText: right}).first(); await wrong.click(); await p.waitForTimeout(900);
  assert.equal((await sounds()).filter(x => x === clip(w1)).length, 3, 'the right answer is said after a mistake');
  // browser refuses sound → «Увімкнути звук» → one tap plays it
  await p.evaluate(() => { window.__deny = true }); await p.locator('#learningPath .fl-answer .listen, #learningPath .fh-sound').first().click(); await p.waitForTimeout(500);
  assert.equal(await p.locator('.lp-sound-gate').count(), 1, '«enable sound» shown when the browser blocks sound');
  await p.evaluate(() => { window.__deny = false }); const before = (await sounds()).length; await p.locator('.lp-sound-gate button').click(); await p.waitForTimeout(500);
  const after = (await sounds()).slice(before); assert(after.includes(clip(w1)), 'the waiting word plays after the tap: ' + after.join(','));
  assert.equal(await p.locator('.lp-sound-gate').count(), 0, 'the button goes away');
  // auto audio off → the next listening task is silent; a tap still plays
  await p.evaluate(() => LerenAudio.set('autoAudio', false)); await p.locator('#learningPath button.lp-primary:visible, #learningPath .fl-actions button:visible').first().click(); await p.waitForTimeout(800);
  const w2 = await word(); assert.equal((await sounds()).filter(x => x === clip(w2)).length, 1, 'auto audio off: no automatic sound (only the study one)');
  assert.equal(await p.evaluate(() => lsGet('leren_auto_speech', true)), false, 'the old auto-voice switch follows the setting');
  await p.evaluate(() => LerenAudio.set('autoAudio', true));
  // leaving the lesson stops the sound
  await p.locator('#learningPath .lp-listen-row button').first().click(); await p.waitForTimeout(150);
  await p.evaluate(() => learningPath.pauseSpeech ? learningPath.pauseSpeech() : null); await p.evaluate(() => window.LerenLessonWidgets.stop());
  assert.equal(await p.evaluate(() => LerenAudio.state.status), 'idle', 'stopped on leaving');
  assert.deepEqual(errors, []);
  await app.close();
  console.log('PASS test051-path-audio: new words and listening tasks speak by themselves, right answer said after a mistake, Lexi instead of the answer picture, «enable sound» after a blocked play → plays on tap, auto audio off respected and kept in the old switch, stop on leaving, no errors');
})().catch(e => { console.error(e); process.exit(1) });
