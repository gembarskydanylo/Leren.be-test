// Release 283 · files that only some screens need load when that screen opens (perf plan P-1 / P-2,
// docs/testing/PERFORMANCE-PLAN-2026-12-03.md). Five stylesheets stand in index.html as <link … data-lazy disabled>
// (course player, mid-lesson call, home showcase, word builder, Kamer), English and French lessons load with
// LerenCourses.load(). This test proves the first screen got lighter without any screen looking or working differently:
//  1. static: exactly these five stylesheets are lazy and disabled; every lazy file (stylesheets, LerenCourses.FILES) is in
//     the Service Worker's APP_FILES (offline), exists, and is neither a <script src> nor a preload of index.html;
//  2. the first screen (Dutch learner, phone) requests none of the lazy files; with a slow stylesheet, no frame shows Kamer
//     or the course player unstyled (they stay invisible until it is there);
//  3. look: on every screen — home (phone, computer, the fuller home with the showcase), the course map with its topic
//     cards (phone, computer), games, Kamer A1 and A2, the word
//     builder, a Dutch lesson, the Dutch exam (its tiles and a writing task), the English and French course player, an
//     English lesson and the English exam — the computed style of every element, as release 283 opens it, is the same
//     as with every stylesheet loaded (which is how release 282 always loaded them);
//  4. a learner of English gets the English home after a reload (not the Dutch route);
//  5. offline after the Service Worker installed: Kamer and the English course open with their stylesheets and lessons.
// Chromium, localhost, synthetic learners, no network. Not a real phone. Run: node tests/lazy-loading-browser.cjs
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), vm = require('node:vm'), assert = require('node:assert/strict');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const html = read('index.html'), sw = read('sw.js');
// every file the worker keeps (APP_FILES grows with push() further down sw.js)
const swc = {self: {addEventListener() {}, location: {origin: 'http://x'}}, console, URL}; vm.createContext(swc); vm.runInContext(sw + ';this.F = APP_FILES', swc); const APP = [...swc.F];
const CACHE = (sw.match(/const CACHE_NAME = "(leren-be-v\d+)"/) || [])[1];
const LAZY = {'course-player': 'modules/course-player/style.css', invitation: 'modules/learning-path/invitation.css', 'home-showcase': 'modules/home-showcase/style.css', 'word-builder': 'modules/word-builder/style.css', kamer: 'modules/kamer/style.css', afval: 'modules/afval/style.css'};

// ---- 1. static
const links = [...html.matchAll(/<link\b[^>]*>/g)].map(m => m[0]).filter(t => /\brel="stylesheet"/.test(t));
const lazyLinks = links.filter(t => /\bdata-lazy=/.test(t)), lazyHref = {};
assert.deepEqual(lazyLinks.map(t => t.match(/data-lazy="([^"]+)"/)[1]).sort(), Object.keys(LAZY).sort(), 'the lazy stylesheets');
for (const t of lazyLinks) {
 const key = t.match(/data-lazy="([^"]+)"/)[1], href = t.match(/href="([^"]+)"/)[1];
 assert(/\sdisabled>$/.test(t), key + ': a lazy stylesheet is disabled, so it is not downloaded with the first screen: ' + t);
 assert.equal(href.split('?')[0], './' + LAZY[key], key + ': file');
 assert(APP.includes(href), key + ': kept offline by the Service Worker: ' + href);
 lazyHref[key] = href;
}
assert(!links.some(t => /\bdisabled\b/.test(t) && !/\bdata-lazy=/.test(t)), 'no other stylesheet is disabled');
// Release 283 moved two rules of the plain home out of the showcase stylesheet. Deleting them would change both sides of the
// style comparison below alike, so their new place (always loaded) is pinned here.
const desktopHome = fs.readFileSync(path.join(root, 'modules/desktop-home/style.css'), 'utf8');
for (const r of ['.learning-path[data-screen="home"]{max-width:1240px}', '.learning-path[data-screen="home"] .fh-hero{scroll-margin-top:105px}']) assert(desktopHome.includes(r), 'home rule kept in the always-loaded desktop-home stylesheet: ' + r);
const box = {localStorage: {getItem: () => null, setItem() {}}};
vm.runInNewContext(read('modules/courses/registry.js'), box);
const FILES = box.LerenCourses.FILES, lazyScripts = [...new Set(Object.values(FILES).flat())].concat(['./modules/afval/art.js?v=297', './modules/afval/game.js?v=297']); // «In welke bak?» (295) loads its scripts when opened
assert.deepEqual(Object.keys(FILES).sort(), ['en', 'fr']);
for (const u of lazyScripts) {
 assert(fs.existsSync(path.join(root, u.split('?')[0])), 'exists: ' + u);
 assert(APP.includes(u), 'kept offline by the Service Worker (same URL): ' + u);
 assert(!html.includes('"' + u.split('?')[0]), 'not loaded by index.html: ' + u);
}
for (const f of fs.readdirSync(path.join(root, 'modules/courses')).filter(f => f !== 'registry.js'))
 assert(lazyScripts.some(u => u.includes('/courses/' + f + '?')), 'every course file loads on demand: ' + f);
const lazyFiles = [...Object.values(lazyHref), ...lazyScripts].map(u => u.replace(/^\.\//, ''));

// ---- browser
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff': 'font/woff', '.woff2': 'font/woff2', '.m4a': 'audio/mp4', '.webmanifest': 'application/manifest+json'};
const SEED = {poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"', leren_profile_v1: '{"v":1,"pace":"balanced","namePrompt":"done","source":"existing"}'};
const READY = () => { const b = document.querySelector('#learningPath .td-start'); return !!(b && b.getClientRects().length && typeof setView === 'function') };
// computed style of every element of the page, in DOM order; finite animations are finished and endless ones held at
// their start, so two snapshots compare
const SNAP = () => {
 const P = ['display', 'position', 'visibility', 'float', 'width', 'height', 'min-height', 'max-width', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'border-top-width', 'border-top-style', 'border-top-color', 'border-bottom-width', 'border-bottom-color', 'border-radius', 'color', 'background-color', 'background-image', 'font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'text-align', 'text-transform', 'gap', 'flex-direction', 'flex-wrap', 'justify-content', 'align-items', 'grid-template-columns', 'opacity', 'transform', 'box-shadow', 'z-index', 'overflow-x', 'overflow-y', 'white-space', 'scroll-margin-top', 'accent-color'];
 for (const a of document.getAnimations()) try { if (isFinite(a.effect.getComputedTiming().endTime)) a.finish(); else { a.pause(); a.currentTime = 0 } } catch (e) {}
 const label = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).join('.') : '');
 // width / height of an element that is not rendered (inside a closed <details>, display:none) are not laid out: not compared
 return [...document.querySelectorAll('body *')].map(e => { const cs = getComputedStyle(e), shown = !e.checkVisibility || e.checkVisibility(); return [label(e), P.map(p => p + ':' + (!shown && (p === 'width' || p === 'height') ? '-' : cs.getPropertyValue(p))).join('|')] });
};
const ALL_ON = async () => { // every lazy stylesheet on (as release 282 loaded them); returns those this page had not switched on
 const off = [...document.querySelectorAll('link[data-lazy]')].filter(l => l.disabled);
 for (const l of off) l.disabled = false;
 await Promise.all([...document.querySelectorAll('link[data-lazy]')].map(l => new Promise(r => { const ok = () => { try { return !!l.sheet && l.sheet.cssRules.length > 0 } catch (e) { return false } }; if (ok()) return r(); const t = setInterval(() => { if (ok()) { clearInterval(t); r() } }, 20) })));
 await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
 return off.map(l => l.dataset.lazy);
};
const ALL_BACK = keys => { for (const k of keys) document.querySelector('link[data-lazy="' + k + '"]').disabled = true };

function serve() {
 const log = {offline: false, urls: []};
 const server = http.createServer((q, r) => {
  if (log.offline) return q.socket.destroy();
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\/+/, ''); if (!p || p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p); log.urls.push(p);
  if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.statusCode = 404; return r.end() }
  r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r);
 });
 return new Promise(res => server.listen(0, '127.0.0.1', () => res({server, log, base: 'http://localhost:' + server.address().port + '/'})));
}

(async () => {
 let chromium; try { ({chromium} = require('playwright')) } catch { console.log('PASS (static only, no Playwright): ' + lazyLinks.length + ' lazy stylesheets, ' + lazyScripts.length + ' lazy scripts'); return }
 const {server, log, base} = await serve(), browser = await chromium.launch(), bad = [], seen = [];
 const context = async (seed, opts = {}) => {
  const ctx = await browser.newContext({viewport: opts.viewport || {width: 390, height: 844}, hasTouch: !opts.viewport, serviceWorkers: opts.sw ? 'allow' : 'block'});
  await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await ctx.addInitScript(s => { if (localStorage.getItem('lazy-seeded')) return; for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('lazy-seeded', '1') }, seed);
  return ctx;
 };
 const pageOf = async (ctx, errors) => { const p = await ctx.newPage(); p.on('pageerror', e => errors.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) errors.push(m.text()) }); return p };
 const opened = async (page, url) => { await page.goto(url); await page.waitForFunction('(' + READY + ')()', null, {timeout: 60000}) };
 // one screen: open it as the app does, wait for its gate, then compare with every stylesheet on
 // The course map with the topic cards (the «Навчання» tab of the route), as a learner opens it.
 const MAP = () => { setView('path'); document.querySelector('#modeButtons [data-tab=learn]').click() };
 const same = async (page, name, open, until) => {
  await page.evaluate(open); await page.waitForFunction(until, null, {timeout: 20000});
  await page.waitForFunction(() => ![...document.querySelectorAll('#card, .cp-stage, .hs-intro, .hs-features, .midcall-shade')].some(e => e.style.visibility === 'hidden'), null, {timeout: 10000});
  await page.waitForTimeout(250);
  // The app may change by itself while the snapshots are taken: a Dutch lesson says its word 250 ms after it opens
  // (.listen.is-speaking, #speechStatus shown), and on the slower CI machine that fell between the two snapshots. So a
  // third snapshot is taken with this page's own stylesheets back: if it differs from the first, the screen was still
  // changing and all three are taken again. The screen passes only when one settled round finds no difference; a
  // difference is reported once two settled rounds find the same one (a stylesheet's difference shows every time).
  const differ = (a, b) => {
   const diff = [];
   if (a.length !== b.length) diff.push(`element count ${a.length} ≠ ${b.length}`);
   else for (let i = 0; i < a.length && diff.length < 4; i++) if (a[i][1] !== b[i][1]) { const x = a[i][1].split('|'), y = b[i][1].split('|'); diff.push(a[i][0] + ' ' + x.filter((v, j) => v !== y[j]).map((v, j) => v + ' → ' + y[x.indexOf(v)]).join(', ')) }
   return diff.join('; ');
  };
  let a, on, settled = false, diff = '', last = null, round = 0;
  for (; round < 6; round++) {
   if (round) await page.waitForTimeout(500);
   a = await page.evaluate(SNAP); on = await page.evaluate(ALL_ON); const b = await page.evaluate(SNAP);
   await page.evaluate(ALL_BACK, on); const c = await page.evaluate(SNAP);
   settled = JSON.stringify(a) === JSON.stringify(c);
   if (!settled) { last = null; continue }
   diff = differ(a, b);
   if (!diff || diff === last) break;
   last = diff;
  }
  if (!settled) bad.push(`${name}: the screen kept changing during ${round} rounds of snapshots, so it could not be compared`);
  else if (diff) bad.push(`${name}: looks different from release 282 (all stylesheets on): ${diff}`);
  seen.push(`${name} ${a.length} el.` + (on.length ? '' : ' (all on)') + (round ? ` (${round + 1} rounds)` : ''));
 };
 try {
  // ---- 2 + 3a. first screen of a Dutch learner (phone): nothing lazy downloaded; then the screens
  {
   const errors = [], ctx = await context(SEED), page = await pageOf(ctx, errors), u0 = log.urls.length;
   await opened(page, base); await page.waitForTimeout(1500);
   const got = log.urls.slice(u0).filter(u => lazyFiles.some(f => f.split('?')[0] === u));
   if (got.length) bad.push('first screen downloaded lazy files: ' + got.join(', '));
   const st = await page.evaluate(() => ({off: [...document.querySelectorAll('link[data-lazy]')].filter(l => l.disabled && !l.sheet).length, courses: Object.keys(globalThis.LerenCourseData || {})}));
   if (st.off !== 6 || st.courses.length) bad.push('first screen: lazy stylesheets / courses already there: ' + JSON.stringify(st));
   await same(page, 'home (phone)', () => 0, () => true);
   await same(page, 'course map (phone)', MAP, () => !!document.querySelector('#learningPath .fh-topic'));
   await same(page, 'games', () => { curLevel = 'a11'; setView('games'); renderGamesHome() }, () => !!document.querySelector('[data-game="kamer1"]'));
   await same(page, 'Kamer A1', () => { curLevel = 'a11'; kamer1Start() }, () => !!document.querySelector('#card .k'));
   await same(page, 'Kamer A2', () => { curLevel = 'a21'; kamerStart() }, () => !!document.querySelector('#card .k-menu'));
   await same(page, 'word builder', () => { curLevel = 'a11'; wbStart() }, () => !!document.querySelector('#card .wb'));
   await same(page, 'In welke bak?', () => { curLevel = 'a11'; afvalStart() }, () => !!document.querySelector('#card .afv-levels'));
   await same(page, 'Dutch lesson', () => { setView('path'); learningPath.home(); document.querySelector('#learningPath .td-start').click() }, () => !document.querySelector('#learningPath .td-start'));
   await same(page, 'Dutch exam A1.2', () => { switchCourse('a12'); setView('toets'); document.querySelector('#examPick').click() }, () => !!document.querySelector('.ex-tile'));
   await same(page, 'Dutch exam writing', () => EXAM12._write(EXAM12.tasks()[0]), () => !!document.querySelector('.ex-text, .ex-model, .ex-ta'));
   const cp = await page.evaluate(() => !!document.querySelector('link[data-lazy="course-player"]').disabled);
   if (!cp) bad.push('the Dutch exam switched on the course player stylesheet (its exam rules must come from learning-path/style.css)');
   await same(page, 'English course player', () => { switchCourse('a11'); setView('path'); LerenCoursePlayer.open('en', 'uk') }, () => !!document.querySelector('.cp-stage .cp-primary'));
   await same(page, 'English exam intro', () => document.querySelector('.cp-stage .cp-exam').click(), () => !!document.querySelector('.cp-stage .ex-intro'));
   await same(page, 'English exam task', () => document.querySelector('.ex-intro ~ .cp-primary').click(), () => !!document.querySelector('.cp-stage .cp-body[data-item]'));
   await same(page, 'English lesson', () => LerenCoursePlayer.open('en', 'uk', {start: true}), () => !!document.querySelector('.cp-stage [data-phase], .cp-stage .cp-word, .cp-stage .cp-q'));
   await same(page, 'French course player', () => LerenCoursePlayer.open('fr', 'uk'), () => !!document.querySelector('.cp-stage[data-lang="fr"] .cp-primary'));
   for (const e of errors) bad.push('phone: ' + e);
   await ctx.close();
  }
  // ---- 2b. no unstyled flash: with the two stylesheets held back 800 ms, no frame shows Kamer or the course player without them
  {
   const errors = [], ctx = await context(SEED), page = await pageOf(ctx, errors);
   await page.route(/\/(kamer|course-player)\/style\.css/, async r => { await new Promise(t => setTimeout(t, 800)); await r.continue() });
   await opened(page, base);
   const watch = sel => page.evaluate(([sel, key]) => new Promise(res => {
    const l = document.querySelector('link[data-lazy="' + key + '"]'), t0 = performance.now(); let flash = 0, frames = 0;
    const on = () => { try { return !l.disabled && !!l.sheet && l.sheet.cssRules.length > 0 } catch (e) { return false } };
    const tick = () => { frames++; const e = document.querySelector(sel); if (e && !on() && e.checkVisibility({visibilityProperty: true})) flash++;
     if (performance.now() - t0 < 2000) requestAnimationFrame(tick); else res({flash, frames, styled: on(), shown: !!e && e.checkVisibility({visibilityProperty: true})}) };
    requestAnimationFrame(tick);
   }), [sel, sel.includes('.k') ? 'kamer' : 'course-player']);
   const k = watch('#card .k'); await page.evaluate(() => { curLevel = 'a11'; setView('games'); kamer1Start() }); const kr = await k;
   const c = watch('.cp-stage'); await page.evaluate(() => LerenCoursePlayer.open('fr', 'uk')); const cr = await c;
   for (const [n, r] of [['Kamer', kr], ['course player', cr]]) if (r.flash || !r.styled || !r.shown) bad.push(`${n}: unstyled frames ${r.flash}/${r.frames}, styled at the end ${r.styled}, shown ${r.shown}`);
   for (const e of errors) bad.push('flash check: ' + e);
   seen.push(`no unstyled frame (Kamer ${kr.frames}, course player ${cr.frames} frames)`);
   await ctx.close();
  }
  // ---- 3b. computer, and the showcase of the route home (drawn only when the guided Today home is off — reached here by
  //          switching the app's target language for a moment — and after three lessons or «show everything»)
  const desk = {width: 1280, height: 860}, showcase = () => { targetLang = 'en'; learningPath.home() }, shown = () => !!document.querySelector('#learningPath .hs-intro');
  for (const [name, seed, viewport, open, until] of [['home (computer)', SEED, desk, () => 0, () => true], ['course map (computer)', SEED, desk, MAP, () => !!document.querySelector('#learningPath .fh-topic')], ['showcase home (phone)', {...SEED, leren_home_all_v1: '1'}, undefined, showcase, shown], ['showcase home (computer)', {...SEED, leren_home_all_v1: '1'}, desk, showcase, shown]]) {
   const errors = [], ctx = await context(seed, {viewport}), page = await pageOf(ctx, errors);
   await opened(page, base);
   if (open === showcase && !(await page.evaluate(() => document.querySelector('link[data-lazy="home-showcase"]').disabled))) bad.push(name + ': the showcase stylesheet loaded before the showcase was shown');
   await same(page, name, open, until);
   await page.evaluate(() => { targetLang = 'nl' });
   for (const e of errors) bad.push(name + ': ' + e);
   await ctx.close();
  }
  // ---- 4. a learner of English: the English home after a reload, not the Dutch route
  {
   const errors = [], ctx = await context({...SEED, leren_learn_lang: 'en'}), page = await pageOf(ctx, errors);
   await page.route(/\/courses\/en\.js/, async r => { await new Promise(t => setTimeout(t, 1500)); await r.continue() }); // English arrives after the first render
   await opened(page, base);
   const home = await page.evaluate(() => ({en: !!globalThis.LerenCourseData?.en, text: document.querySelector('#learningPath').innerText}));
   if (!home.en || !/Англійська/.test(home.text)) bad.push('English learner: the English home is not shown: ' + home.text.slice(0, 120));
   for (const e of errors) bad.push('English learner: ' + e);
   seen.push('English learner home');
   await ctx.close();
  }
  // ---- 5. offline, after the Service Worker installed
  {
   const errors = [], ctx = await context(SEED, {sw: true}), page = await pageOf(ctx, errors);
   await opened(page, base);
   await page.waitForFunction(n => caches.keys().then(k => k.includes(n)) && !!navigator.serviceWorker.controller, CACHE, {timeout: 120000, polling: 500});
   await page.waitForFunction(async ([n, files]) => { const c = await caches.open(n); for (const f of files) if (!(await c.match(f))) return false; return true }, [CACHE, Object.values(lazyHref).concat(lazyScripts)], {timeout: 120000, polling: 500});
   log.offline = true; await ctx.setOffline(true);
   const off = await pageOf(ctx, errors); await opened(off, base);
   await off.evaluate(() => { curLevel = 'a11'; setView('games'); kamer1Start() }); await off.waitForSelector('#card .k', {timeout: 15000});
   const k = await off.evaluate(() => new Promise(r => setTimeout(() => r({display: getComputedStyle(document.querySelector('#card .k')).display, hidden: document.getElementById('card').style.visibility}), 300)));
   if (k.display !== 'flex' || k.hidden) bad.push('offline: Kamer without its stylesheet ' + JSON.stringify(k));
   await off.evaluate(() => LerenCoursePlayer.open('en', 'uk')); await off.waitForSelector('.cp-stage .cp-primary', {timeout: 15000});
   const pos = await off.evaluate(() => getComputedStyle(document.querySelector('.cp-stage')).position);
   if (pos !== 'fixed') bad.push('offline: the course player without its stylesheet');
   for (const e of errors.filter(e => !/ERR_INTERNET_DISCONNECTED|Failed to fetch|NetworkError/.test(e))) bad.push('offline: ' + e);
   seen.push('offline Kamer + English course');
   await ctx.close(); log.offline = false;
  }
 } finally { await browser.close(); server.close() }
 if (bad.length) { console.log(bad.join('\n')); assert.fail(bad.length + ' problem(s) with on-demand files') }
 console.log(`PASS: ${lazyLinks.length} stylesheets and ${lazyScripts.length} course scripts load on demand (kept offline); the first screen downloads none of them; every screen looks as with all stylesheets loaded — ${seen.join('; ')}`);
})().catch(e => { console.error(e); process.exit(1) });
