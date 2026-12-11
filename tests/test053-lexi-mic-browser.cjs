// TEST-053 · BUG-003 «Lexi does not recognise Ukrainian» (owner: Nederlands course, Ukrainian explanations, A1.1, Free
// conversation; Dutch said into the microphone works, Ukrainian leaves the field empty with no explanation).
// Cause: the microphone always listened in the studied language (nl-BE) in conversations; a Dutch recogniser returns
// nothing for Ukrainian speech, and «no-speech» was swallowed silently.
// Real app, Chromium, synthetic learner, mock AI on localhost (no real AI request), CONTROLLED SpeechRecognition events
// (tests/lib/test053.cjs): this proves what the app does with the recogniser, NOT that a real microphone recognises speech.
// · a compact switch next to the microphone: «Nederlands | Українська»; the chosen language goes to recognition.lang
//   (nl-BE / uk-UA) and is shown while listening; it does not change the course, the level or the interface language;
// · recognised text goes into the field (added to what was already typed), is never sent by itself;
// · every failure is explained: nothing heard, microphone refused, no microphone, network, language not supported
//   (nl-BE → nl-NL tried by itself first); no endless restarts;
// · Lexi's automatic voice never plays while the microphone listens; the microphone stops a playing sound; closing Lexi
//   stops the recognition;
// · the choice is remembered; questions (grammar / lesson help) start in the explanation language;
// · a Ukrainian question is not marked as a wrong Dutch answer (the Worker's asks_about_language, mocked here);
// · Arabic interface: the switch shows العربية, right-to-left, no horizontal overflow at 320 px.
// Run: node tests/test053-lexi-mic-browser.cjs
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');
const {AUDIO, SR} = require('./lib/test053.cjs');

const ASKED = {reply: 'Ik heb vandaag gewerkt.', translation: 'Я сьогодні працював.', correction: null, asks_about_language: true, reply_type: 'translation', explain: 'Нідерландською: «Ik heb vandaag gewerkt.» — я сьогодні працював.'};
(async () => {
  const app = await start({leren_ai_consent18: 'true'});
  const seen = [];
  await app.ctx.route(/\/mock-ai\//, async r => { const req = r.request(); if (req.method() !== 'POST') return r.fulfill({status: 204, body: ''}); const j = JSON.parse(req.postData() || '{}'); seen.push(j);
    r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify(j.mode === 'memo' ? {memory: ''} : ASKED)}) });
  await app.ctx.addInitScript(AUDIO); await app.ctx.addInitScript(SR);
  const p = await app.tab(), errors = []; p.on('pageerror', e => errors.push(String(e)));
  // the mock AI lives on the page's own origin (the app's CSP allows no other local port)
  await p.evaluate(b => localStorage.setItem('leren_ai_endpoint', JSON.stringify(b + 'mock-ai/')), app.base); await p.reload();
  await p.waitForFunction(() => typeof lexiOpen === 'function' && window.LerenLexi && window.LerenAudio, null, {timeout: 30000});
  const S = '.lexi-host >> ';
  const shadow = f => p.evaluate(f => { const r = document.querySelector('.lexi-host')?.shadowRoot; return r ? new Function('r', 'return (' + f + ')(r)')(r) : null }, String(f));
  const draft = () => shadow(r => r.querySelector('input[name=draft]').value);
  const notice = () => shadow(r => r.querySelector('.notice').textContent);
  const lastStart = () => p.evaluate(() => (window.__sr.filter(x => x.event === 'start').at(-1) || {}).lang);
  const mic = async () => { await p.click(S + '[data-action=mic]') };
  const idle = () => p.waitForFunction(() => { const r = document.querySelector('.lexi-host').shadowRoot; return !r.querySelector('.live-state') }, null, {timeout: 15000});
  try {
    const before = await p.evaluate(() => [targetLang, curLevel, uiLang]);
    await p.evaluate(() => lexiOpen('free')); await p.waitForSelector(S + '.ai-chat-card', {timeout: 15000});

    // 1. the switch: «🎙️ Nederlands | Українська», studied language first
    const sw = await shadow(r => [...r.querySelectorAll('.mic-lang button')].map(b => b.textContent + ':' + b.getAttribute('aria-pressed')));
    assert.deepEqual(sw, ['Nederlands:true', 'Українська:false'], 'switch next to the microphone, Nederlands chosen in a conversation');

    // 2. the owner's case on the OLD behaviour: Ukrainian said while the microphone listens in Dutch → now explained
    await p.evaluate(() => { window.__heard = {lang: 'uk', text: 'Як мені сказати нідерландською, що я сьогодні працював?'} });
    await mic(); await idle();
    assert.equal(await lastStart(), 'nl-BE', 'Nederlands → nl-BE');
    assert.equal(await draft(), '', 'a Dutch recogniser hears nothing in Ukrainian');
    assert.match(await notice(), /нічого не почув.*Nederlands/i, 'no silent failure: «nothing heard (Nederlands)» is explained (BUG-003)');

    // 3. switch to Українська → uk-UA, the text arrives in the field, nothing is sent by itself
    await p.click(S + '.mic-lang [data-v=explain]');
    assert.deepEqual(await shadow(r => [...r.querySelectorAll('.mic-lang button')].map(b => b.getAttribute('aria-pressed'))), ['false', 'true']);
    const n0 = seen.length; await mic();
    assert.match(await shadow(r => r.querySelector('.live-state')?.textContent || ''), /Слухаю: Українська/, 'the chosen language is shown while listening');
    await idle();
    assert.equal(await lastStart(), 'uk-UA', 'Українська → uk-UA');
    assert.equal(await draft(), 'Як мені сказати нідерландською, що я сьогодні працював?', 'Ukrainian text in the field (BUG-003)');
    assert.equal(seen.length, n0, 'recognised text is never sent by itself');
    assert.deepEqual(await p.evaluate(() => [targetLang, curLevel, uiLang]), before, 'the microphone language changes neither the course, the level nor the interface');
    assert.deepEqual(await shadow(r => [r.querySelector('select[name=target]')?.value, r.querySelector('select[name=ui]')?.value]), ['nl', 'uk'], 'Lexi still teaches Dutch with Ukrainian explanations');

    // 4. Dutch again: added to what is already typed, not replacing it
    await p.fill(S + 'input[name=draft]', 'Hallo,'); await p.click(S + '.mic-lang [data-v=target]');
    await p.evaluate(() => { window.__heard = {lang: 'nl', text: 'ik heb vandaag gewerkt'} }); await mic(); await idle();
    assert.equal(await draft(), 'Hallo, ik heb vandaag gewerkt', 'recognised text is added to the typed text');

    // 5. the Ukrainian question goes to Lexi as typed; the reply answers it in Ukrainian with the Dutch sentence, no «wrong» mark
    await p.click(S + '.mic-lang [data-v=explain]'); await p.fill(S + 'input[name=draft]', '');
    await p.evaluate(() => { window.__heard = {lang: 'uk', text: 'Як мені сказати нідерландською, що я сьогодні працював?'} }); await mic(); await idle();
    await p.click(S + 'button.send'); await p.waitForSelector(S + '.g-bub.them');
    const sent = seen.filter(j => j.mode === 'chat' || j.mode === 'ask').at(-1);
    assert.equal(sent.messages.at(-1).content, 'Як мені сказати нідерландською, що я сьогодні працював?');
    assert.equal(sent.target, 'nl'); assert.equal(sent.lang, 'uk');
    const reply = await shadow(r => ({text: r.querySelector('.chat-log').textContent, fix: !!r.querySelector('.ai-fix'), state: r.querySelector('.success') ? 'correct' : ''}));
    assert(reply.text.includes('Ik heb vandaag gewerkt.'), 'Lexi gives the Dutch sentence'); assert(reply.text.includes('Я сьогодні працював.'), 'with the Ukrainian translation');
    assert.equal(reply.fix, false, 'the Ukrainian question is not marked as a wrong Dutch answer');

    // 6. every failure explained; nl-BE not supported → nl-NL by itself
    const errs = {'not-allowed': /мікрофона заборонено/i, 'audio-capture': /Мікрофон не знайдено/i, 'network': /інтернет/i};
    for (const [code, re] of Object.entries(errs)) { await p.evaluate(c => { window.__srError = c }, code); await mic(); await idle(); assert.match(await notice(), re, code + ' explained') }
    await p.evaluate(() => { window.__srError = ''; window.__srUnsupported = ['uk-UA'] }); await mic(); await idle();
    assert.match(await notice(), /не розпізнає мову «Українська».*Напиши/i, 'Ukrainian not supported by this browser → told, typing offered');
    await p.click(S + '.mic-lang [data-v=target]'); await p.evaluate(() => { window.__srUnsupported = ['nl-BE']; window.__heard = {lang: 'nl', text: 'dank je'}; window.__sr = [] });
    await p.fill(S + 'input[name=draft]', ''); await mic(); await idle();
    assert.deepEqual(await p.evaluate(() => window.__sr.filter(x => x.event === 'start').map(x => x.lang).slice(0, 2)), ['nl-BE', 'nl-NL'], 'nl-BE refused → nl-NL');
    assert.equal(await draft(), 'dank je');
    // no endless restarts: nothing heard for 10 s → a bounded number of tries, then a message
    await p.evaluate(() => { window.__srUnsupported = []; window.__heard = null; window.__sr = [] }); await mic();
    await p.waitForTimeout(10000); await idle();
    const tries = await p.evaluate(() => window.__sr.filter(x => x.event === 'start').length);
    assert(tries >= 1 && tries <= 30, 'restarts are bounded (≤ 30 sessions): ' + tries); assert.match(await notice(), /нічого не почув/i);
    await p.waitForTimeout(1500); assert.equal(await p.evaluate(() => window.__sr.filter(x => x.event === 'start').length), tries, 'no new start after the end');

    // 7. tap the microphone again = stop
    await p.evaluate(() => { window.__heard = null }); await mic(); await p.waitForTimeout(100); await mic(); await idle();
    assert(await p.evaluate(() => window.__sr.some(x => x.event === 'stop')), 'a second tap stops listening');

    // 8. sound and microphone: the microphone stops a playing sound; Lexi's automatic voice waits while it listens
    await p.evaluate(() => { window.__clipMs = 5000; window.__ttsMs = 5000; LerenAudio.play('goedemorgen', {lang: 'nl'}) }); await p.waitForTimeout(100);
    assert.equal(await p.evaluate(() => LerenAudio.state.status), 'playing');
    await p.evaluate(() => { window.__heard = null }); await mic(); await p.waitForTimeout(100);
    assert.equal(await p.evaluate(() => LerenAudio.state.status), 'idle', 'the microphone stops the sound (it would hear it)');
    await p.evaluate(() => { window.__tts = []; window.__audio = []; lexiView.chat && 0 });
    const autoWhileMic = await p.evaluate(() => new Promise(res => { const v = lexiView; const end = () => res('ended'); /* the host bridge as chat.js calls it for an automatic reading */
      const r = document.querySelector('.lexi-host'); res(gRec ? 'listening' : 'idle') }));
    assert.equal(autoWhileMic, 'listening');
    const played = await p.evaluate(async () => { const before = window.__audio.length + window.__tts.length; LerenAudio.mic(true); const how = await LerenAudio.play('Hallo! Waar woon je?', {lang: 'nl', auto: true, kind: 'lexi'}); return [how, window.__audio.length + window.__tts.length - before] });
    assert.deepEqual(played, ['busy', 0], 'an automatic reading is refused while the microphone listens');
    await p.evaluate(() => LerenAudio.mic(false)); await mic(); await idle();

    // 9. closing Lexi while listening: recognition aborted, nothing left running
    await mic(); await p.waitForTimeout(80); await p.evaluate(() => lexiClose(false)); await p.waitForTimeout(300);
    assert.deepEqual(await p.evaluate(() => [!!document.querySelector('.lexi-host'), gRec, LerenAudio.micBusy]), [false, null, false], 'closed: no recognition, no microphone lock');
    assert(await p.evaluate(() => window.__sr.some(x => x.event === 'abort')), 'the recognition was aborted');

    // 10. the choice is remembered; grammar questions start in the explanation language
    assert.deepEqual(await p.evaluate(() => JSON.parse(localStorage.getItem('leren_lexi_mic_v1'))), {chat: 'target', ask: 'explain'});
    await p.evaluate(() => lexiOpen('grammar')); await p.waitForSelector(S + '.ai-chat-card');
    assert.deepEqual(await shadow(r => [...r.querySelectorAll('.mic-lang button')].map(b => b.getAttribute('aria-pressed'))), ['false', 'true'], 'grammar: Українська first');
    await p.evaluate(() => { window.__heard = {lang: 'uk', text: 'що таке de'} }); await mic(); await idle(); assert.equal(await lastStart(), 'uk-UA');
    await p.evaluate(() => lexiClose(false)); await p.evaluate(() => lexiOpen('speaking')); await p.waitForSelector(S + '.ai-chat-card');
    await p.click(S + '.mic-lang [data-v=explain]'); await p.evaluate(() => lexiClose(false)); await p.evaluate(() => lexiOpen('roleplay')); await p.waitForSelector(S + '.ai-chat-card');
    assert.equal(await shadow(r => r.querySelector('.mic-lang [aria-pressed=true]').textContent), 'Українська', 'remembered for conversations (roleplay too)');
    await p.evaluate(() => lexiClose(false));

    // 11. Arabic interface at 320 px: العربية, RTL, no horizontal overflow, the field / microphone / send not covered
    await p.setViewportSize({width: 320, height: 640}); await p.evaluate(() => { uiLang = 'ar'; lsSet('poly_ui', 'ar') }); await p.evaluate(() => lexiOpen('free')); await p.waitForSelector(S + '.ai-chat-card');
    const ar = await shadow(r => { const host = r.host; const app = r.querySelector('.lexi-app'); const t = r.querySelector('.mic-lang'); const boxes = ['input[name=draft]', '.g-mic-btn', 'button.send', '.mic-lang'].map(s => r.querySelector(s).getBoundingClientRect());
      const overlap = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
      return {names: [...t.querySelectorAll('button')].map(b => b.textContent), dir: getComputedStyle(t).direction, wide: app.scrollWidth > host.clientWidth + 1, covered: overlap(boxes[3], boxes[0]) || overlap(boxes[3], boxes[1]) || overlap(boxes[3], boxes[2])} });
    assert.deepEqual(ar, {names: ['Nederlands', 'العربية'], dir: 'rtl', wide: false, covered: false}, 'Arabic: RTL switch, no overflow, nothing covered');
    await p.evaluate(() => lexiClose(false));

    assert.deepEqual(errors, []);
    console.log('PASS test053-lexi-mic: «🎙️ Nederlands | Українська» next to the microphone → recognition nl-BE / uk-UA (BUG-003), shown while listening, course / level / interface unchanged, text added to the field and never sent by itself, Ukrainian question answered without a «wrong» mark (mocked Worker reply), nothing heard / refused / no microphone / network / language not supported explained, nl-BE → nl-NL, bounded restarts, second tap stops, microphone stops sound and blocks Lexi\'s automatic voice, closing aborts recognition, choice remembered, grammar starts in Ukrainian, Arabic RTL at 320 px — recognition EMULATED, not a real microphone');
  } finally { await app.close() }
})().catch(e => { console.error(e); process.exit(1) });
