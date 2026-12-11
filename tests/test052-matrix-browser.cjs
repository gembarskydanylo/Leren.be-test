// TEST-052: the screens changed tonight at 10 widths × 4 interface languages × light / dark (synthetic learner, no network).
// Screens: home, a topic-lesson question whose wrong picture is hidden (de conducteur), its answer with Lexi, a question
// with a verified picture, the learning path. Checks: no sideways scroll, the answer buttons fit the screen, Arabic is
// right-to-left, the theme is applied, no page errors. Optional: SHOTS=<dir> saves screenshots (390 / 1440 px).
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const {start} = require('./lib/local-app.cjs');
const WIDTHS = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920, 2560], LANGS = ['uk', 'en', 'fr', 'ar'], THEMES = ['light', 'dark'];
const SHOTS = process.env.SHOTS; if (SHOTS) fs.mkdirSync(SHOTS, {recursive: true});

(async () => {
 let checks = 0;
 for (const lang of LANGS) for (const theme of THEMES) {
  const app = await start({poly_ui: lang, poly_theme: theme}), p = await app.tab(), errors = [];
  p.on('pageerror', e => errors.push(String(e)));
  try {
   await p.waitForFunction(() => window.LerenPictureCheck && DATA.bwstation, null, {timeout: 30000});
   assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), theme);
   if (lang === 'ar') assert.equal(await p.evaluate(() => document.documentElement.dir), 'rtl', 'Arabic is right-to-left');
   const overflow = () => p.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - document.documentElement.clientWidth);
   const shot = async (name, w) => { if (SHOTS && (w === 390 || w === 1440) && theme === 'light' || SHOTS && w === 390 && lang === 'uk') await p.screenshot({path: path.join(SHOTS, `${name}-${lang}-${theme}-${w}.png`)}) };
   for (const w of WIDTHS) {
    await p.setViewportSize({width: w, height: w < 700 ? 844 : 900});
    await p.evaluate(() => setView('home')); await p.waitForTimeout(150);
    assert.ok(await overflow() <= 1, `home ${lang}/${theme}/${w}: sideways scroll ${await overflow()} px`); await shot('home', w);
    // A topic-lesson question whose picture was wrong (now hidden), then its answer.
    await p.evaluate(() => { setView('lesson'); mode = 'quiz'; tab = 'bwstation'; currentCat = LerenBookWords.chapter[0]; LerenAudio.set('autoAdvance', false);
     const it = DATA.bwstation.items; deck = [it.find(i => i.picture === 'ok') || it[0], it.find(i => i.id === 'bw_conducteur')]; roundTotal = 2; q = 0; locked = false; nextQuestion() });
    await p.waitForTimeout(120);
    const q1 = await p.evaluate(() => ({pic: !!document.querySelector('#card .q .question-picture'), opts: [...document.querySelectorAll('#card .opt')].map(b => { const r = b.getBoundingClientRect(); return [r.left, r.right] })}));
    assert.equal(q1.pic, false, 'hidden card shows no picture'); assert.equal(q1.opts.length, 4);
    for (const [l, r] of q1.opts) assert.ok(l >= -1 && r <= w + 1, `answer button off screen at ${w}px (${lang}/${theme})`);
    assert.ok(await overflow() <= 1, `quiz ${lang}/${theme}/${w}: sideways scroll`); await shot('quiz-hidden', w);
    await p.evaluate(() => document.querySelector('#card .opt[data-ok="1"]').click()); await p.waitForTimeout(150);
    assert.ok(await p.evaluate(() => !!document.querySelector('#feedback .comp-lexi')), 'Lexi in the feedback');
    assert.ok(await overflow() <= 1, `answer ${lang}/${theme}/${w}: sideways scroll`); await shot('quiz-answer', w);
    await p.evaluate(() => $('nx').click()); await p.waitForTimeout(150);
    assert.ok(await overflow() <= 1, `quiz 2 ${lang}/${theme}/${w}: sideways scroll`); await shot('quiz-picture', w);
    await p.evaluate(() => setView('path')); await p.waitForTimeout(150);
    assert.ok(await overflow() <= 1, `path ${lang}/${theme}/${w}: sideways scroll`); await shot('path', w);
    checks += 5;
   }
   await p.evaluate(() => LerenAudio.set('autoAdvance', true));
   assert.deepEqual(errors, [], lang + '/' + theme + ': page errors');
  } finally { await app.close() }
 }
 console.log(`PASS TEST-052 matrix: ${WIDTHS.length} widths × ${LANGS.length} languages × ${THEMES.length} themes, ${checks} screens without sideways scroll, hidden pictures stay hidden, Lexi feedback, RTL`);
})().catch(e => { console.error(e); process.exit(1) });
