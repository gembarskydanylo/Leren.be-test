// Post-281 QA · the main screens pass every shared page check (tests/lib/ui-checks.cjs, proven by tests/audit-canary-browser.cjs):
// nothing sideways, past the edge, cut by its box, overlapping, too small to tap, unreadable, unnamed, untranslated or
// wrong-direction, and no JS errors. uk / en / fr / ar × phone 360, tablet 768, computer 1280 px, plus the dark theme.
// The learner has 12 345 points, so the header carries its widest score (S-3 was a title cut at 768 px by a wider score).
// Guards the fixes of this QA round:
//   S-2 «Історії» / «Посібники» untranslated in settings · S-3 «Мій навчальний маршрут» cut in the 768 px header ·
//   S-4 a 17 px tap target on the reviews page · D-1 «Увійти» white on the white desktop header (1:1) ·
//   D-2 lesson mode tabs white on white on a computer (1:1) · D-3 the LIFE badge yellow on white (1.5:1) ·
//   D-5 the reviews section label (3.2:1) · D-6 sentence-builder role labels (2.8:1).
// Chromium, localhost, synthetic learner, no network, no Service Worker. Not a real phone.
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs'), {inspect, watch, findings} = require('./lib/ui-checks.cjs');
const SCREENS = {
 today: () => { setView('path'); learningPath.home() },
 map: () => openLearn(),
 'lesson-quiz': () => { lessonMode = 'quiz'; mode = 'quiz'; setView('lesson'); buildNav(); renderLessonModes(); newRound() },
 'lesson-build': () => { lessonMode = 'build'; mode = 'build'; setView('lesson'); buildNav(); renderLessonModes(); newRound() },
 games: () => setView('games'),
 dict: () => setView('dict'),
 progress: () => setView('progress'),
 settings: () => { setView('path'); acctRender(); openSheet('settingsSheet') },
};
const PAGES = ['learn-life.html', 'reviews.html']; // localized static pages (guides are Ukrainian-only; privacy is English with a note, by design)
const RUNS = [];
for (const lang of ['uk', 'en', 'fr', 'ar']) for (const w of [360, 768, 1280]) RUNS.push({lang, w, theme: 'light'});
for (const w of [360, 1280]) RUNS.push({lang: 'uk', w, theme: 'dark'});
(async () => {
 const bad = [], seen = []; let n = 0;
 for (const {lang, w, theme} of RUNS) {
  const s = await start({poly_ui: lang, poly_theme: theme}), tag = `${lang}@${w}${theme === 'dark' ? ' dark' : ''}`;
  try {
   const page = await s.ctx.newPage(), errors = watch(page);
   await page.setViewportSize({width: w, height: w < 700 ? 760 : 900});
   await page.goto(s.base); await page.waitForFunction(() => typeof addXP === 'function' && window.learningPath, null, {timeout: 30000});
   // like the app after a lesson: points, then updateStats() redraws the header (addXP alone leaves it at «0»,
   // and a 0-point header is wide enough to hide S-3 — the self-check caught exactly that)
   const shown = await page.evaluate(() => { addXP(12345, 'ui-checks'); updateStats(); return document.getElementById('score').textContent });
   assert.match(shown.replace(/\D/g, ''), /^12345$/, `${tag}: the header must show the 12 345 points, it shows «${shown}»`);
   // R-7 (290): with that score the route title is shown whole — an ending «…» is not a crop the page checks report,
   // and from 286 on the 768 px header ended «Мій навчальний ма…» from 10 points on (mobile-063 saw it at random).
   const route = await page.evaluate(() => { const b = document.getElementById('headerRoute'), t = b && b.querySelector('strong'); return t && !b.hidden && b.getClientRects().length ? {cut: t.scrollWidth - t.clientWidth, text: t.textContent.trim()} : null });
   if (route && route.cut > 0) bad.push(`${tag}: the header route title «${route.text}» is cut by ${route.cut} px («…»)`);
   for (const [name, go] of Object.entries(SCREENS)) {
    await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
    await page.evaluate(go); await page.waitForTimeout(350);
    const r = await inspect(page, {lang}); n++;
    for (const f of findings(r)) bad.push(`${tag} ${name}: ${f}`);
   }
   if (theme === 'light' && w !== 768) for (const p of PAGES) {
    await page.goto(s.base + p); await page.waitForLoadState('load'); await page.waitForTimeout(500);
    const r = await inspect(page, {lang}); n++;
    for (const f of findings(r)) bad.push(`${tag} ${p}: ${f}`);
   }
   for (const e of errors) bad.push(`${tag}: ${e}`);
   seen.push(tag);
  } finally { await s.close() }
 }
 if (bad.length) { console.log(bad.slice(0, 60).join('\n')); assert.fail(bad.length + ' finding(s) in ' + n + ' screens') }
 console.log(`PASS: ${n} screens pass every page check (overflow, offscreen, clipped, small, overlap, badText, cyr, rtl, names, contrast, JS errors) — ${seen.join(', ')}`);
})().catch(e => { console.error(e); process.exit(1) });
