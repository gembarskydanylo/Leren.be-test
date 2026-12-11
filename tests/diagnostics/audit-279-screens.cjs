// Audit 279 · every screen × interface language × phone/tablet width. Diagnostic (not part of tests/*.cjs): it reports what
// it finds as JSON instead of failing on the first problem, so a human can triage. Synthetic learner, local server,
// every other host blocked (no Firebase, no AI). Chromium with phone emulation — not a real Samsung.
// 281: the page check is now actually called (before, page.evaluate got a function source and returned undefined).
// `clipped` = text or a control partly visible but cut by an ancestor with overflow hidden/clip (the topic card
// button on production 279 at 1280 px was inside the window, so `offscreen` missed it); widths 1024 and 1440 added.
// Post-281: the page checks are the shared tests/lib/ui-checks.cjs (proven on planted defects by tests/audit-canary-browser.cjs):
// overflow, offscreen, clipped, small (< 24 px, WCAG 2.5.8; links in running text exempt), overlap, badText, cyr, rtl, names,
// contrast. A screen whose checks did not run, or an action that failed unexpectedly, makes the crawl exit 2 — it is never
// counted as a clean screen. Expected action errors: `game-kamer` (the A2 room game is not offered at A1).
// usage: NODE_PATH=... node tests/diagnostics/audit-279-screens.cjs [outdir]
const fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const {chromium} = require('playwright');
const root = path.resolve(__dirname, '../..'), out = process.argv[2] || path.join(require('node:os').tmpdir(), 'audit-279-screens');
fs.mkdirSync(out, {recursive: true});
const LANGS = (process.env.LANGS || 'uk,en,fr,ar').split(','), WIDTHS = (process.env.WIDTHS || '320,360,390,412,768,1024,1280,1440').split(',').map(Number);
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.m4a': 'audio/mp4', '.woff': 'font/woff'};
const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
 if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() }
 r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) });
const {inspect, watch, LISTS} = require('../lib/ui-checks.cjs');
const EXPECTED_ACTION_ERRORS = /^game-kamer$/; // A2-only game, not offered to an A1 learner
(async () => {
 await new Promise(r => server.listen(0, '127.0.0.1', r)); const B = 'http://localhost:' + server.address().port + '/';
 const browser = await chromium.launch(), report = [];
 for (const lang of LANGS) for (const w of WIDTHS) {
  const ctx = await browser.newContext({viewport: {width: w, height: w < 700 ? 760 : 900}, isMobile: w < 700, hasTouch: w < 700, serviceWorkers: 'block'});
  await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  const page = await ctx.newPage(), errs = watch(page);
  await page.addInitScript(l => { if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', '1'); Object.entries({poly_ui: l, leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"', leren_profile_v1: '{"v":1,"pace":"balanced","namePrompt":"done","source":"existing"}', leren_release_seen: '"279"'}).forEach(([k, v]) => localStorage.setItem(k, v)) }, lang);
  await page.goto(B); await page.waitForFunction(() => typeof setView === 'function' && typeof score === 'number', null, {timeout: 30000});
  await page.evaluate(() => { for (let i = 0; i < 6; i++) addXP(10, 'audit:' + i) });
  const check = async (name, act) => { const e0 = errs.length; let fail = null;
   try { await act(); await page.waitForTimeout(450) } catch (e) { fail = String(e.message || e).split('\n')[0].slice(0, 160) }
   let r; try { const x = await inspect(page, {lang}); r = {seen: x.seen, overflowX: x.overflow > 1 ? Math.round(x.overflow) : 0, contrastUnknown: x.contrastUnknown}; for (const k of LISTS) r[k] = x[k] } catch (e) { r = {inspectError: String(e.message || e).slice(0, 160)} }
   const row = {lang, w, screen: name, ...(fail ? {actionError: fail} : {}), errors: errs.slice(e0), ...r};
   for (const k of [...LISTS, 'errors']) if (!row[k]?.length) delete row[k]; if (!row.overflowX) delete row.overflowX;
   report.push(row) };
  const ev = fn => () => page.evaluate(fn);
  await check('today', ev(() => { setView('path'); learningPath.home() }));
  await check('map', ev(() => openLearn()));
  await check('chapter', async () => { await page.locator('#learningPath .fh-topic').first().click({timeout: 4000}) });
  for (const m of ['study', 'quiz', 'audio', 'build', 'review']) await check('lesson-' + m, () => page.evaluate(mm => { lessonMode = mm; mode = mm; setView('lesson'); buildNav(); renderLessonModes(); newRound() }, m));
  await check('quiz-answer', async () => { await page.evaluate(() => { lessonMode = 'quiz'; mode = 'quiz'; setView('lesson'); newRound() }); await page.locator('#card .opt').first().click({timeout: 4000}) });
  await check('toets', ev(() => setView('toets')));
  await check('games', ev(() => setView('games')));
  for (const g of ['story', 'dlg', 'rp', 'sp', 'bl', 'mm', 'dc', 'md', 'om', 'ks', 'wb', 'kamer', 'kamer1']) await check('game-' + g, () => page.evaluate(id => { setView('games'); const b = document.querySelector('[data-game="' + id + '"]'); if (!b) throw Error('no card ' + id); b.click() }, g));
  await check('dict', ev(() => setView('dict')));
  await check('progress', ev(() => setView('progress')));
  await check('settings', ev(() => { setView('path'); acctRender(); openSheet('settingsSheet') }));
  await check('topics', ev(() => { closeSheet('settingsSheet'); openSheet('topicsSheet') }));
  await check('profile', ev(() => { closeSheet('topicsSheet'); openProfile() }));
  for (const c of ['en', 'fr', 'nl']) await check('course-' + c, () => page.evaluate(cc => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); switchCourse(cc); setView('path'); learningPath.home() }, c));
  await check('lexi', ev(() => { setView('path'); if (typeof lexiOpen !== 'function') throw Error('lexiOpen is missing'); lexiOpen({scenario: 'free'}) }));
  for (const p of ['learn-life.html', 'learn-life-story.html?s=first-day', 'guides/', 'guides/nt2-dlia-pochatkivtsiv.html', 'privacy.html', 'reviews.html']) await check('page-' + p, async () => { await page.goto(B + p); await page.waitForLoadState('load'); await page.waitForTimeout(600) });
  await ctx.close();
  process.stdout.write(lang + '@' + w + ' ');
 }
 await browser.close(); server.close();
 fs.writeFileSync(path.join(out, 'screens.json'), JSON.stringify(report, null, 1));
 const n = k => report.filter(r => r[k] && (!Array.isArray(r[k]) || r[k].length)).length;
 console.log(`\nscreens ${report.length}; JS errors ${n('errors')}, action errors ${n('actionError')}, checks not run ${n('inspectError')}, sideways scroll ${n('overflowX')}, ` +
  LISTS.map(k => k + ' ' + n(k)).join(', ') + ' → ' + path.join(out, 'screens.json'));
 const notRun = report.filter(r => r.inspectError), unexpected = report.filter(r => r.actionError && !EXPECTED_ACTION_ERRORS.test(r.screen));
 for (const r of [...notRun, ...unexpected].slice(0, 20)) console.log('NOT CHECKED ' + r.lang + '@' + r.w + ' ' + r.screen + ': ' + (r.inspectError || r.actionError));
 if (notRun.length || unexpected.length) { console.log(`FAIL: ${notRun.length} screens whose checks did not run, ${unexpected.length} unexpected action errors — these screens are not «clean»`); process.exitCode = 2 }
})().catch(e => { console.error(e); process.exit(1) });
