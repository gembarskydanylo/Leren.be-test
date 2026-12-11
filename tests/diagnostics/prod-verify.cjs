// Post-deploy check of a LerenBe site against the release tree that should be live.
//   node prod-verify.cjs <base url ending in /> <expected release> <local release tree>
// Synthetic learner only (fresh browser profile, no sign-in, no AI request). The Cloudflare analytics beacon is blocked
// so the check does not count as a visit. Chromium with a 390×844 emulated phone — not a physical device.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const [base, EXP, tree] = process.argv.slice(2);
if (!base || !EXP || !tree) { console.error('usage: prod-verify.cjs <base/> <release> <tree>'); process.exit(2) }
const {chromium} = require('playwright');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const ok = [], bad = [];
const pass = m => { ok.push(m); console.log('OK   ' + m) }, fail = m => { bad.push(m); console.log('FAIL ' + m) };
const bust = u => u + (u.includes('?') ? '&' : '?') + 'pv=' + Date.now();
async function get(u, plain) { const r = await fetch(plain ? u : bust(u), {headers: {'cache-control': 'no-cache'}}); return {r, buf: Buffer.from(await r.arrayBuffer())} }
async function pool(items, n, fn) { const out = []; let i = 0; await Promise.all(Array.from({length: n}, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]) } })); return out }
// Cloudflare «Email Obfuscation» rewrites mailto links in HTML and adds email-decode.min.js. Undo exactly that rewrite
// (and nothing else) before comparing HTML bytes; the result says when it was needed.
const cfDec = h => { const k = parseInt(h.slice(0, 2), 16); let o = ''; for (let i = 2; i < h.length; i += 2) o += String.fromCharCode(parseInt(h.slice(i, i + 2), 16) ^ k); return decodeURIComponent(escape(o)) };
const cfUndo = buf => { const t = buf.toString('utf8'), u = t
  .replace(/<a href="\/cdn-cgi\/l\/email-protection#([0-9a-f]+)"/g, (_, h) => '<a href="mailto:' + cfDec(h) + '"')
  .replace(/<span class="__cf_email__" data-cfemail="([0-9a-f]+)">\[email&#160;protected\]<\/span>/g, (_, h) => cfDec(h))
  .replace(/<script data-cfasync="false" src="\/cdn-cgi\/scripts\/[0-9a-f]+\/cloudflare-static\/email-decode\.min\.js"><\/script>/g, '');
  return {buf: Buffer.from(u, 'utf8'), cf: u !== t} };
const sameAs = (buf, l, f) => { if (!l) return null; if (buf.equals(l)) return true; if (!/\.html(\?|$)/.test(f)) return false; const u = cfUndo(buf); return u.cf && u.buf.equals(l) ? 'cf-email' : false };
const local = p => { const f = path.join(tree, p.split('?')[0].replace(/^\.\//, '')); return fs.existsSync(f) && fs.statSync(f).isFile() ? fs.readFileSync(f) : null };

(async () => {
 // ---- 1. HTTP: version, headers, the exact bytes of the release
 const idx = await get(base);
 const h = k => idx.r.headers.get(k) || '-';
 console.log(`index: ${idx.r.status}, server ${h('server')}, cf-cache-status ${h('cf-cache-status')}, cache-control ${h('cache-control')}, encoding ${h('content-encoding')}`);
 idx.r.status === 200 ? pass('index.html 200') : fail('index.html ' + idx.r.status);
 { const v = sameAs(idx.buf, local('index.html'), 'index.html'); v === true ? pass('index.html = release tree') : v === 'cf-email' ? pass('index.html = release tree after undoing Cloudflare email obfuscation (mailto → /cdn-cgi/l/email-protection)') : fail('index.html differs from the release tree') }
 const sw = await get(base + 'sw.js');
 const cache = (sw.buf.toString().match(/const CACHE_NAME = "(leren-be-v\d+)"/) || [])[1];
 cache === 'leren-be-v' + EXP ? pass('sw.js cache ' + cache) : fail('sw.js cache ' + cache + ', expected leren-be-v' + EXP);
 sw.buf.equals(local('sw.js')) ? pass('sw.js = release tree') : fail('sw.js differs from the release tree');
 const appUrl = (idx.buf.toString().match(/\.\/app\.js\?v=\d+/) || [''])[0];
 const app = await get(base + appUrl.slice(2), true);
 const rv = (app.buf.toString().match(/const RELEASE_VERSION="(\d+)"/) || [])[1];
 rv === EXP ? pass(`${appUrl} RELEASE_VERSION ${rv}`) : fail(`${appUrl} RELEASE_VERSION ${rv}`);
 // every file the worker caches, under its versioned URL, byte for byte
 const files = JSON.parse(local('sw.js').toString().match(/const APP_FILES = (\[[^;]+\]);/)[1]).filter(f => f !== './');
 const res = await pool(files, 8, async f => { try { const {r, buf} = await get(base + f.replace(/^\.\//, ''), true); const l = local(f); return {f, s: r.status, same: sameAs(buf, l, f)} } catch (e) { return {f, s: 'ERR ' + e.message} } });
 const off = res.filter(x => x.s !== 200 || x.same === false);
 off.length ? fail(`worker files: ${off.length} of ${res.length} wrong: ` + off.slice(0, 8).map(x => `${x.f} ${x.s}${x.same === false ? ' other bytes' : ''}`).join('; ')) : pass(`worker files: all ${res.length} served (200) with the release bytes`);
 // every topic illustration (precached or not)
 const art = [];
 const walk = d => { for (const e of fs.readdirSync(path.join(tree, d), {withFileTypes: true})) { const p = d + '/' + e.name; if (e.isDirectory()) walk(p); else if (/\.(webp|svg)$/.test(e.name)) art.push(p) } };
 walk('img/topics');
 const ar = await pool(art, 8, async f => { const {r, buf} = await get(base + f, true); return {f, s: r.status, same: buf.equals(local(f)), type: r.headers.get('content-type')} });
 const arOff = ar.filter(x => x.s !== 200 || !x.same);
 const nW = art.filter(f => f.endsWith('.webp')).length, nS = art.length - nW;
 arOff.length ? fail(`illustrations: ${arOff.length} of ${art.length} wrong: ` + arOff.slice(0, 8).map(x => x.f + ' ' + x.s).join('; ')) : pass(`illustrations: all ${art.length} (${nW} WebP, ${nS} SVG) served with the release bytes`);

 // ---- 2. Browser: a synthetic learner on a phone
 // The beacon is blocked by DNS, not ctx.route: request interception makes Chromium bypass the Service Worker
 // (no controller, no offline page), which is exactly what this check has to see.
 // A persistent profile has the real storage quota (an incognito context may evict a 25 MB offline copy).
 const profile = fs.mkdtempSync(path.join(process.env.TMPDIR || require('node:os').tmpdir(), 'pv-profile-'));
 const ctx = await chromium.launchPersistentContext(profile, {viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true, locale: 'uk-UA', deviceScaleFactor: 2, args: ['--host-resolver-rules=MAP static.cloudflareinsights.com 0.0.0.0']});
 const SEED = {poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"', leren_profile_v1: '{"v":1,"pace":"balanced","namePrompt":"done","source":"existing"}', leren_release_seen: JSON.stringify(EXP)};
 await ctx.addInitScript(s => { if (localStorage.getItem('pv-seeded')) return; for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('pv-seeded', '1') }, SEED);
 const page = await ctx.newPage(), errors = [], failed = [];
 page.on('pageerror', e => errors.push('pageerror: ' + e.message));
 page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()) });
 page.on('requestfailed', q => { const u = q.url(); if (!/cloudflareinsights/.test(u)) failed.push(u + ' ' + (q.failure()?.errorText || '')) });
 page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(base)) failed.push(r.url() + ' ' + r.status()) });
 const ready = () => page.waitForFunction(() => typeof addXP === 'function' && window.learningPath && window.LerenGuided, null, {timeout: 60000});
 await page.goto(base); await ready();
 const v = await page.evaluate(() => RELEASE_VERSION); v === EXP ? pass('the page runs release ' + v) : fail('the page runs release ' + v);
 // Service Worker: installs the complete release cache, then controls the page
 // The install downloads the whole offline copy (≈ 25 MB on 284) before it activates: poll ≤ 10 min, with progress.
 let st = null; const t0 = Date.now();
 while (Date.now() - t0 < 600000) {
  st = await page.evaluate(async n => { const r = await navigator.serviceWorker.getRegistration(); return {active: (r && r.active && r.active.state) || null, installing: !!(r && r.installing), ctl: !!navigator.serviceWorker.controller, cached: (await caches.has(n)) ? (await (await caches.open(n)).keys()).length : 0} }, 'leren-be-v' + EXP);
  if (st.active === 'activated' && !st.installing && st.cached >= files.length) break;
  console.log(`     install: ${JSON.stringify(st)} after ${Math.round((Date.now() - t0) / 1000)} s`); await page.waitForTimeout(10000);
 }
 st && st.cached >= files.length ? pass(`worker cache holds ${st.cached} entries (${files.length} listed), installed in ${Math.round((Date.now() - t0) / 1000)} s`) : fail(`worker not installed after 10 min: ${JSON.stringify(st)}`);
 await page.reload(); await ready();
 const ctl = await page.evaluate(() => !!navigator.serviceWorker.controller);
 ctl ? pass('Service Worker controls the page, cache leren-be-v' + EXP) : fail('no Service Worker controller after reload');
 // topic map: every card of every level shows its WebP scene
 await page.evaluate(() => setView('path')); await page.click('#modeButtons [data-tab=learn]');
 const grid = page.locator('.fh-topic-grid:not(.fh-preview-grid)'), cards = grid.locator('.fh-topic'); await grid.waitFor();
 let imgs = 0;
 for (const [level, count] of [['A1.1', 12], ['A1.2', 16], ['A2', 9]]) {
  await page.getByRole('button', {name: level, exact: true}).and(page.locator('.fh-level')).click();
  const n = await cards.count(); n === count ? pass(`map ${level}: ${n} topic cards`) : fail(`map ${level}: ${n} cards, expected ${count}`);
  for (const img of await cards.locator('.fh-topic-picture img').all()) {
   await img.scrollIntoViewIfNeeded();
   const src = await img.evaluate(async i => { try { await i.decode(); return i.naturalWidth > 0 ? i.currentSrc : 'empty' } catch (e) { return 'decode failed: ' + i.currentSrc } });
   /\/scenes\/.+\.webp$/.test(src) ? imgs++ : fail(`map ${level}: picture ${src}`);
  }
 }
 pass(`map: ${imgs} topic pictures decoded from WebP scenes`);
 // a topic opens its chapter, a chapter opens a lesson
 await page.getByRole('button', {name: 'A1.1', exact: true}).and(page.locator('.fh-level')).click();
 await cards.first().click(); await page.locator('.fh-lesson-row').first().click();
 (await page.locator('.fh-lesson-row').count()) === 0 ? pass('a topic opens, its first lesson opens') : fail('the lesson did not open from the chapter');
 // the recommended lesson, played through: XP and the completed lesson are stored
 const xp0 = await page.evaluate(() => score);
 const first = await page.evaluate(() => { const m = learningPath.model, l = m.recommended(); m.begin(l.id); setView('path'); learningPath.home(); return l.id });
 await page.evaluate(() => { const b = [...document.querySelectorAll('#learningPath button')].find(x => /Почати навчання|Продовжити|Ще одне заняття/.test(x.textContent)); b && b.click() });
 await page.waitForFunction(() => document.querySelector('#learningPath')?.dataset.screen === 'lesson', null, {timeout: 15000});
 const r = await page.evaluate(async () => {
  const W = ms => new Promise(r => setTimeout(r, ms)), m = learningPath.model, root = document.querySelector('#learningPath');
  const opts = () => [...root.querySelectorAll('.lp-options button')].filter(b => b.offsetParent !== null);
  for (let k = 0; k < 80; k++) {
   await W(120); const s = m.state.session; if (!s) break;
   if (root.querySelector('[data-lesson-result]') || /Урок пройдено|Заняття завершено|Крок \d+ з \d+ готово/.test(root.textContent)) break;
   const next = [...root.querySelectorAll('button')].find(b => b.offsetParent !== null && /^(Наступне завдання|Зрозуміло, далі)$|^Наступний крок/.test(b.textContent.trim()));
   if (opts().length && !root.querySelector('.lp-feedback, .fl-feedback, [role=status].lp-correct, .lp-wrong')) { const w = m.current(), want = s.phase === 1 ? w.uk : w.nl; opts().find(b => b.textContent.trim() === want).click(); continue }
   if (next) { next.click(); continue }
  }
  await W(500); return {completed: {...m.state.completed}, failed: !!root.querySelector('[data-lesson-result="failed"]')};
 });
 const xp1 = await page.evaluate(() => score), stored = await page.evaluate(() => localStorage.getItem('poly_score'));
 Object.hasOwn(r.completed, first) && !r.failed ? pass(`lesson ${first} played 5/5: completed`) : fail(`lesson ${first} not completed (${JSON.stringify(r)})`);
 xp1 > xp0 && String(xp1) === stored ? pass(`XP ${xp0} → ${xp1}, stored poly_score ${stored}`) : fail(`XP ${xp0} → ${xp1}, poly_score ${stored}`);
 await page.reload(); await ready();
 const after = await page.evaluate(id => ({xp: score, done: Object.hasOwn(learningPath.model.state.completed, id)}), first);
 after.xp === xp1 && after.done ? pass('after reload: XP and the lesson kept') : fail('after reload: ' + JSON.stringify(after));
 // offline: the app and a lesson open from the worker's cache
 await ctx.setOffline(true); await page.reload(); await ready();
 const offline = await page.evaluate(() => { const m = learningPath.model, l = m.recommended(); m.begin(l.id); setView('path'); learningPath.home(); return {v: RELEASE_VERSION, id: l.id} });
 await page.evaluate(() => { const b = [...document.querySelectorAll('#learningPath button')].find(x => /Почати навчання|Продовжити|Ще одне заняття/.test(x.textContent)); b && b.click() });
 const offLesson = await page.waitForFunction(() => document.querySelector('#learningPath')?.dataset.screen === 'lesson', null, {timeout: 15000}).then(() => true, () => false);
 if (!offLesson) { console.log('     offline screen: ' + JSON.stringify(await page.evaluate(() => ({screen: document.querySelector('#learningPath')?.dataset.screen, view: typeof view !== 'undefined' ? view : null, buttons: [...document.querySelectorAll('#learningPath button')].filter(b => b.offsetParent).map(b => b.textContent.trim().slice(0, 40)).slice(0, 12), dialogs: [...document.querySelectorAll('dialog[open]')].map(d => d.className)})))); await page.screenshot({path: path.join(process.env.TMPDIR || '.', 'pv-offline.png')}) }
 offline.v === EXP && offLesson ? pass(`offline: release ${offline.v} and lesson ${offline.id} open from the cache`) : fail(`offline: ${JSON.stringify(offline)}, lesson screen ${offLesson}`);
 await ctx.setOffline(false);
 // no JavaScript errors (offline network errors are expected only while offline)
 const real = errors.filter(e => !/ERR_INTERNET_DISCONNECTED|Failed to fetch|NetworkError|net::ERR/.test(e));
 real.length ? fail('JavaScript errors: ' + real.slice(0, 6).join(' | ')) : pass(`no JavaScript errors (${errors.length} network messages while offline)`);
 const realFailed = failed.filter(u => !/ERR_INTERNET_DISCONNECTED/.test(u));
 realFailed.length ? fail('failed requests: ' + realFailed.slice(0, 6).join(' | ')) : pass('no failed requests to the site');
 await ctx.close();
 console.log(`\n${bad.length ? 'FAIL' : 'PASS'}: ${ok.length} checks passed, ${bad.length} failed — ${base} release ${EXP}`);
 process.exitCode = bad.length ? 1 : 0;
})().catch(e => { console.error(e); process.exit(1) });
