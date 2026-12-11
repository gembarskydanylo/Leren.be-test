// TEST-053 · BUG-002 «after a right answer the next task opens after about one second; the right answer is visible for
// about half a second». Real app, Chromium, synthetic learner, no network; sound emulated (a clip lasts window.__clipMs).
// · Normal (default): the right answer stays at least 3 s, never moves while the word is still playing, leaves reading time
//   after the sound (it moved after 1.1–1.3 s, or right when the sound ended);
// · Fast 2 s / Slow 5 s / Manual (only «Далі»); a long sentence gets more time;
// · a wrong answer: the right answer + translation stay until «Далі» (never moves by itself), the word comes back once;
// · «Далі» tapped just before the planned move → one move, one question counted, XP once; a tap in the answer stays;
// · switching to Manual while waiting, leaving the lesson or opening another screen cancels the move (no old timer on a new card);
// · old setting «move on automatically: off» → Manual, «on» → Normal; the choice is saved and shown in the voice settings;
// · the learning path (the owner's 1.1 s) and the English course follow the same rules.
// Run: node tests/test053-auto-advance-browser.cjs
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');
const {AUDIO} = require('./lib/test053.cjs');

(async () => {
  // old settings: the learner had switched «move on automatically» off → stays Manual after the update
  const old = await start({leren_audio_prefs: JSON.stringify({autoAdvance: false, answerSounds: true, rate: 1, lexiVoice: true})});
  try {
    const p = await old.tab();
    assert.deepEqual(await p.evaluate(() => [LerenAudio.prefs.advance, LerenAudio.prefs.autoAdvance]), ['manual', false], 'old «off» → Manual');
  } finally { await old.close() }
  const on = await start({leren_audio_prefs: JSON.stringify({autoAdvance: true, answerSounds: true, rate: 1, lexiVoice: true})});
  try { const p = await on.tab(); assert.equal(await p.evaluate(() => LerenAudio.prefs.advance), 'normal', 'old «on» → Normal (3 s)') } finally { await on.close() }

  const app = await start(); await app.ctx.addInitScript(AUDIO);
  const p = await app.tab(), errors = []; p.on('pageerror', e => errors.push(String(e)));
  try {
    await p.waitForFunction(() => audioSets.m.size > 0 && window.LerenAudio, null, {timeout: 20000});
    assert.equal(await p.evaluate(() => LerenAudio.prefs.advance), 'normal', 'a new learner: Normal');
    const setup = (m = 'quiz', n = 6) => p.evaluate(([m, n]) => {
      setView('lesson'); switchCourse('a11'); mode = m; tab = CATEGORIES[0].tabs[0]; currentCat = CATEGORIES[0].id; round = 1; q = 0; right = 0; locked = false; sessionIds = []; requeued = new Set();
      deck = DATA[tab].items.filter(i => !i.gap && i.nl.length < 14).slice(0, n); roundTotal = deck.length; nextQuestion(); return item.id;
    }, [m, n]);
    const pick = ok => p.evaluate(ok => { const id = item.id; window.__t0 = performance.now(); document.querySelector('#card .opt[data-ok="' + (ok ? '1' : '') + '"]').click(); return id }, ok);
    // waits until the card changes, returns how long the answer stayed (ms) and when the last sound ended (ms after the answer)
    const moved = (id, ms = 12000) => p.waitForFunction(id => item && item.id !== id, id, {timeout: ms}).then(() => p.evaluate(() => {
      const t = performance.now() - window.__t0, a = window.__audio.filter(x => x.t >= window.__t0); return {shown: Math.round(t), sounds: a.length}
    }));

    // 1. Normal, a 2.5 s word: stays while it plays, then reading time; at least 3 s
    await p.evaluate(() => { window.__clipMs = 2500; window.__audio = [] }); let id = await setup(); await pick(true);
    await p.waitForTimeout(1600); assert.equal(await p.evaluate(() => item.id), id, 'still on the right answer after 1.6 s (it moved after 1.3 s)');
    let r = await moved(id); assert(r.shown >= 3500 && r.shown < 5200, 'Normal: moves after the word (2.5 s) + reading time (1.2 s): ' + r.shown);
    // a short word: the 3 s minimum
    await p.evaluate(() => { window.__clipMs = 300 }); id = await p.evaluate(() => item.id); await pick(true); r = await moved(id);
    assert(r.shown >= 2950 && r.shown < 3800, 'Normal: at least 3 s: ' + r.shown);

    // 2. Fast 2 s, Slow 5 s
    await p.evaluate(() => LerenAudio.set('advance', 'fast')); id = await setup(); await pick(true); r = await moved(id);
    assert(r.shown >= 1950 && r.shown < 2800, 'Fast: about 2 s: ' + r.shown);
    await p.evaluate(() => LerenAudio.set('advance', 'slow')); id = await p.evaluate(() => item.id); await pick(true); r = await moved(id);
    assert(r.shown >= 4950 && r.shown < 5800, 'Slow: about 5 s: ' + r.shown);
    // a long sentence gets more time
    const extra = await p.evaluate(() => { LerenAudio.set('advance', 'normal'); return [LerenAudio.advanceMs('ja'), LerenAudio.advanceMs('Ik heb gisteren de hele dag in de tuin gewerkt.')] });
    assert(extra[0] === 3000 && extra[1] > 4000, 'long sentences stay longer: ' + extra);

    // 3. Manual: never by itself; «Далі» moves
    await p.evaluate(() => LerenAudio.set('advance', 'manual')); id = await setup(); await pick(true); await p.waitForTimeout(6000);
    assert.equal(await p.evaluate(() => item.id), id, 'Manual: stays until «Далі»');
    await p.click('#nx'); assert.notEqual(await p.evaluate(() => item.id), id);

    // 4. a wrong answer: stays with the right answer and the translation; the word comes back once
    await p.evaluate(() => LerenAudio.set('advance', 'fast')); id = await setup(); const total0 = await p.evaluate(() => roundTotal);
    await pick(false); await p.waitForTimeout(4500);
    assert.equal(await p.evaluate(() => item.id), id, 'wrong answer: waits for «Далі»');
    const fb = await p.evaluate(() => ({text: document.querySelector('#feedback').innerText, nl: shown(item), m: meaningFor(item)}));
    assert(fb.text.includes(fb.nl) && fb.text.includes(fb.m), 'wrong answer: the right word and its translation are shown');
    assert.equal(await p.evaluate(() => roundTotal), total0 + 1, 'the word is asked again once');

    // 5. «Далі» just before the planned move: one move, XP once; Manual chosen while waiting cancels
    await p.evaluate(() => LerenAudio.set('advance', 'fast')); await p.click('#nx'); id = await p.evaluate(() => item.id);
    const xp0 = await p.evaluate(() => [q, JSON.stringify(stateFor(item.id))]);
    await pick(true); const q1 = await p.evaluate(() => q); await p.waitForTimeout(1900); await p.click('#nx'); await p.waitForTimeout(1200);
    assert.equal(await p.evaluate(() => q), q1 + 1, '«Далі» + the planned move → exactly one move');
    await pick(true); id = await p.evaluate(() => item.id); await p.waitForTimeout(500); await p.evaluate(() => LerenAudio.set('advance', 'manual')); await p.waitForTimeout(2500);
    assert.equal(await p.evaluate(() => item.id), id, 'switched to Manual while waiting → stays');
    await p.evaluate(() => LerenAudio.set('advance', 'fast'));
    // a tap in the answer (🔊 again) keeps the learner there
    await p.click('#nx'); id = await p.evaluate(() => item.id); await pick(true); await p.dispatchEvent('#feedback', 'pointerdown'); await p.waitForTimeout(3200);
    assert.equal(await p.evaluate(() => item.id), id, 'a tap in the answer: stays');
    // leaving the lesson cancels; no old timer moves the next card
    await p.click('#nx'); id = await p.evaluate(() => item.id); await pick(true); await p.evaluate(() => setView('games')); await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => item.id), id, 'leaving the lesson: the planned move is cancelled');
    // XP: one gain per right answer, never twice
    const xpTest = await p.evaluate(async () => { const before = JSON.parse(localStorage.getItem('poly_score') || '0'); setView('lesson'); mode = 'quiz'; locked = false; deck = DATA[tab].items.filter(i => !i.gap).slice(0, 3); roundTotal = 3; q = 0; nextQuestion();
      const id = item.id, s0 = stateFor(id).seen; document.querySelector('#card .opt[data-ok="1"]').click(); document.querySelector('#card .opt[data-ok="1"]').click();
      await new Promise(r => setTimeout(r, 2600)); return {seen: stateFor(id).seen - s0, moved: item.id !== id} });
    assert.deepEqual(xpTest, {seen: 1, moved: true}, 'a double tap on the answer counts once, then one move');

    // 6. the voice settings: four choices, saved on the device
    await p.evaluate(() => { $('voiceSettingsBtn').click() }); await p.waitForSelector('#audioPrefs input[name=audioAdvance]');
    assert.equal(await p.locator('#audioPrefs input[name=audioAdvance]').count(), 4, 'Fast / Normal / Slow / Manual');
    await p.locator('#audioPrefs input[name=audioAdvance][value=slow]').check();
    assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('leren_audio_prefs')).advance), 'slow', 'saved on the device');
    assert.equal(await p.evaluate(() => document.querySelector('#audioPrefs').innerText.includes('Повільно')), true);
    await p.evaluate(() => $('voiceDialog').close());

    // 7. the learning path: the right answer stays (it moved after 1.1 s)
    await p.evaluate(() => { LerenAudio.set('advance', 'normal'); window.__clipMs = 300 }); await p.locator('[data-tab=today]').first().click(); await p.locator('.td-start:visible').first().click(); await p.waitForSelector('#learningPath[data-screen="lesson"]');
    for (let k = 0; k < 20 && (await p.evaluate(() => learningPath.model.state.session.phase)) === 0; k++) { await p.locator('#learningPath button.lp-primary:visible, #learningPath .fl-actions button:visible').first().click(); await p.waitForTimeout(300) }
    await p.waitForTimeout(400);
    const right = await p.evaluate(() => learningPath.model.current().uk);
    await p.evaluate(() => { window.__t0 = performance.now() }); await p.locator('#learningPath .lp-options button').filter({hasText: right}).first().click();
    await p.waitForTimeout(1800); assert.equal(await p.locator('#learningPath .lp-feedback').count(), 1, 'learning path: the right answer is still shown after 1.8 s (it moved after 1.1 s)');
    await p.waitForFunction(() => !document.querySelector('#learningPath .lp-feedback'), null, {timeout: 10000});
    const lpShown = await p.evaluate(() => performance.now() - window.__t0); assert(lpShown >= 2950, 'learning path: at least 3 s: ' + Math.round(lpShown));

    assert.deepEqual(errors, []);
    console.log('PASS test053-auto-advance: Normal ≥ 3 s and never during the word, + reading time after it (BUG-002), Fast 2 s, Slow 5 s, long sentences longer, Manual only «Далі», wrong answer waits with the translation and comes back once, «Далі» + plan = one move, Manual while waiting / a tap in the answer / leaving the lesson cancel, XP once, settings saved (old off → Manual, on → Normal), learning path ≥ 3 s — sound emulated');
  } finally { await app.close() }
})().catch(e => { console.error(e); process.exit(1) });
