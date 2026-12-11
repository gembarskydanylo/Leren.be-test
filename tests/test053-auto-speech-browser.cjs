// TEST-053 · BUG-001 «automatic pronunciation does not work» (owner's manual test on lerenbe.com), real app, Chromium,
// synthetic learner, no network. Sound is emulated (tests/lib/test053.cjs): we check WHAT the app asks the audio manager to
// play and when — not that a loudspeaker made a sound.
// · classic topic lesson «Вивчення»: the FIRST card is said after the tap that opens it (it was silent until «Далі»), the
//   next one once (no double sound);
// · «Тест»: the question is NOT said before the answer (it would give it away), the right answer is said after it;
// · «Аудіювання» and «Повторення» say the word of the question;
// · a recorded clip first; a card without a recording → the device voice in Dutch (nl-BE); English / French courses in
//   their own voice (en-GB / fr-BE) or their recordings;
// · «Автоматична вимова» off → no automatic sound anywhere (the English / French courses used to ignore it); the 🔊 button
//   still plays;
// · the browser refuses sound → «Увімкнути звук» on the classic lesson too (it existed only in the learning path); a tap
//   plays the waiting word; a tap anywhere also unlocks it;
// · the same automatic word asked twice is said once; closing the English course stops its sound;
// · the learning path: the first card is said, the right answer is said after a right answer.
// Run: node tests/test053-auto-speech-browser.cjs
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');
const {AUDIO} = require('./lib/test053.cjs');

(async () => {
  const app = await start(); await app.ctx.addInitScript(AUDIO);
  const p = await app.tab(), errors = []; p.on('pageerror', e => errors.push(String(e)));
  try {
    await p.waitForFunction(() => audioSets.m.size > 0 && window.LerenAudio, null, {timeout: 20000});
    const clipOf = t => p.evaluate(t => audioHash(t) + '.m4a', t);
    const clips = () => p.evaluate(() => window.__audio.filter(a => !a.denied).map(a => a.src));
    const voice = () => p.evaluate(() => window.__tts.filter(x => x.text.trim()).map(x => x.text + '|' + x.lang));
    const reset = () => p.evaluate(() => { window.__audio = []; window.__tts = []; LerenAudio.stop() });
    const word = () => p.evaluate(() => shown(item));
    const openLesson = () => p.evaluate(() => { switchCourse('a11'); currentCat = CATEGORIES[0].id; tab = CATEGORIES[0].tabs[0]; setView('lesson') });
    const modeTap = async m => { await p.evaluate(() => { mode = 'none' }); await p.locator('#lessonModes [data-mode=' + m + ']').click(); await p.waitForTimeout(700) };
    await p.evaluate(() => LerenAudio.set('autoAudio', true));
    await openLesson(); await reset();

    // 1. «Вивчення»: first card said after the tap, the next card once
    await modeTap('study');
    let w = await word(); assert.deepEqual(await clips(), [await clipOf(w)], 'study: the FIRST card is said after the tap (BUG-001)');
    await reset(); await p.locator('#card .study-row .btn.primary').click(); await p.waitForTimeout(700);
    w = await word(); assert.deepEqual(await clips(), [await clipOf(w)], 'study: the next card is said exactly once');

    // 2. «Тест»: silent question, the right answer said after the answer
    await reset(); await modeTap('quiz');
    assert.deepEqual(await clips(), [], 'quiz: the question is not said (it would give the answer away)');
    w = await word(); await p.locator('#card .opt[data-ok="1"]').click(); await p.waitForTimeout(300);
    assert.deepEqual(await clips(), [await clipOf(w)], 'quiz: the right answer is said after answering');
    await p.evaluate(() => LerenAudio.cancelAdvance());

    // 3. «Аудіювання» says the question word; «Повторення» shows the Dutch word and says it
    await reset(); await modeTap('audio');
    w = await word(); assert.deepEqual(await clips(), [await clipOf(w)], 'listening: the word of the question is said');
    await reset(); await p.evaluate(() => { mode = 'review'; deck = [DATA[tab].items.find(i => !i.gap)]; roundTotal = 1; q = 0; locked = false; nextQuestion() }); await p.waitForTimeout(500);
    w = await word(); assert.deepEqual(await clips(), [await clipOf(w)], 'review: the shown Dutch word is said');

    // 4. no recording → the device voice in Dutch
    await reset(); const noRec = await p.evaluate(() => { const all = Object.values(DATA).flatMap(d => d && Array.isArray(d.items) ? d.items : []); const it = all.find(i => i && i.nl && !i.gap && !audioSets.m.has(audioHash(shown(i))) && !audioSets.f.has(audioHash(shown(i)))); mode = 'study'; deck = [it]; roundTotal = 1; q = 0; locked = false; nextQuestion(); return shown(it) });
    await p.waitForTimeout(600);
    assert.deepEqual(await clips(), [], 'no clip for a word without a recording');
    const v = await voice(); assert.equal(v.length, 1, 'the device voice says it once: ' + v); assert.match(v[0], new RegExp('^' + noRec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\|nl-'), 'in a Dutch voice');

    // 5. the same automatic word asked twice → said once
    await reset(); await p.evaluate(() => { autoSay('goedemorgen'); autoSay('goedemorgen') }); await p.waitForTimeout(300);
    assert.equal((await clips()).length, 1, 'two automatic requests for the same word → one sound');

    // 6. «Автоматична вимова» off → silent study card, 🔊 still plays
    await p.evaluate(() => LerenAudio.set('autoAudio', false)); await reset(); await modeTap('study');
    assert.deepEqual(await clips(), [], 'auto pronunciation off: no automatic sound');
    await p.locator('#card .study-row .listen').click(); await p.waitForTimeout(300);
    assert.deepEqual(await clips(), [await clipOf(await word())], 'the 🔊 button works with automatic pronunciation off');
    await p.evaluate(() => LerenAudio.set('autoAudio', true));

    // 7. the browser refuses sound → «Увімкнути звук» on the classic lesson, a tap plays the waiting word
    await reset(); await p.evaluate(() => { window.__deny = true }); await modeTap('audio');
    assert.equal(await p.locator('#soundGate').count(), 1, '«Увімкнути звук» shown in the classic lesson (BUG-001)');
    assert.match(await p.locator('#soundGate').innerText(), /Увімкнути звук/);
    await p.evaluate(() => { window.__deny = false }); w = await word();
    await p.locator('#soundGate button').click(); await p.waitForTimeout(300);
    assert((await clips()).includes(await clipOf(w)), 'the waiting word plays after the tap');
    assert.equal(await p.locator('#soundGate').count(), 0, 'the bar goes away');
    // a tap anywhere also unlocks a waiting sound
    await reset(); await p.evaluate(() => { window.__deny = true }); await modeTap('audio'); await p.evaluate(() => { window.__deny = false }); w = await word();
    await p.locator('#card .q small').first().click(); await p.waitForTimeout(300);
    assert((await clips()).includes(await clipOf(w)), 'a tap anywhere plays the waiting word');

    // 8. English and French courses: their own voice, «auto pronunciation» respected, closing stops the sound
    for (const [lang, code] of [['en', 'en-'], ['fr', 'fr-']]) {
      await p.evaluate(() => LerenAudio.set('autoAudio', false)); await reset();
      await p.evaluate(l => window.LerenCoursePlayer.open(l, 'uk', {start: true}), lang); await p.waitForSelector('.cp-stage .cp-word'); await p.waitForTimeout(1900);
      assert.equal((await clips()).length + (await voice()).length, 0, lang + ': auto pronunciation off → the course stays silent (it played anyway)');
      await p.locator('.cp-stage .cp-close').click();
      await p.evaluate(() => LerenAudio.set('autoAudio', true)); await reset();
      await p.evaluate(l => window.LerenCoursePlayer.open(l, 'uk', {start: true}), lang); await p.waitForSelector('.cp-stage .cp-word'); await p.waitForTimeout(1900);
      const said = await p.evaluate(() => document.querySelector('.cp-stage .cp-word').textContent);
      const cl = await clips(), vo = await voice();
      assert.equal(cl.length + vo.length, 1, lang + ': the card word is said once: ' + cl + ' ' + vo);
      if (vo.length) assert(vo[0].startsWith(said + '|' + code), lang + ': in its own voice: ' + vo[0]);
      else assert.deepEqual(cl, [await clipOf(said)], lang + ': its recording');
      await p.evaluate(() => { window.__clipMs = 5000; window.__ttsMs = 5000 }); await p.locator('.cp-stage .cp-sound').click(); await p.waitForTimeout(100);
      await p.locator('.cp-stage .cp-close').click(); await p.waitForTimeout(100);
      assert.equal(await p.evaluate(() => LerenAudio.state.status), 'idle', lang + ': closing the course stops its sound');
      await p.evaluate(() => { window.__clipMs = 400; window.__ttsMs = 400 });
    }

    // 9. the learning path: first card said; the right answer said after a right answer
    await reset(); await p.locator('[data-tab=today]').first().click(); await p.locator('.td-start:visible').first().click(); await p.waitForSelector('#learningPath[data-screen="lesson"]'); await p.waitForTimeout(700);
    w = await p.evaluate(() => learningPath.model.current().nl);
    assert.deepEqual(await clips(), [await clipOf(w)], 'learning path: the first card is said');
    // to the questions
    for (let k = 0; k < 20 && (await p.evaluate(() => learningPath.model.state.session.phase)) === 0; k++) { await p.locator('#learningPath button.lp-primary:visible, #learningPath .fl-actions button:visible').first().click(); await p.waitForTimeout(350) }
    await p.waitForTimeout(500); await reset();
    w = await p.evaluate(() => learningPath.model.current()); const right = w.uk;
    await p.locator('#learningPath .lp-options button').filter({hasText: right}).first().click(); await p.waitForTimeout(800);
    assert((await clips()).includes(await clipOf(w.nl)), 'learning path: the right answer is said after a right answer');

    assert.deepEqual(errors, []);
    console.log('PASS test053-auto-speech: study first card said (BUG-001) and the next once, quiz silent until the answer then says it, listening and review say the word, recording first and a Dutch device voice without one, one sound for a double request, auto off respected (also EN / FR courses) with 🔊 still working, «Увімкнути звук» in the classic lesson and a tap anywhere unlocks, EN / FR in their own voice, closing a course stops its sound, learning path says the first card and the right answer — sound emulated');
  } finally { await app.close() }
})().catch(e => { console.error(e); process.exit(1) });
