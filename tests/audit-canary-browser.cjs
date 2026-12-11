// Post-281 QA · the screen-audit checks can see what they claim to check. The crawl of audits 279 and 281 passed a function
// source to page.evaluate and reported «no defects» for every layout check that never ran. tests/lib/ui-checks.cjs is the
// shared replacement; this test proves each of its checks on deliberate defects and on a clean control page:
//   1. tests/fixtures/ui-canary/defects.html — every check reports its planted defect (by element id), and JS errors are caught;
//   2. tests/fixtures/ui-canary/clean.html — every check reports nothing (scrolling chip rows, cropped pictures, tall line
//      boxes, collapsed panels, links in running text, lang="uk" text, screen-reader-only text inside a narrow box, large grey headings and content under a fixed bar are
//      not defects);
//   3. a check that did not run (function source instead of a call, blank page, wrong scope, closed page, missing list,
//      NaN) is an error, never «0 defects».
// Chromium, 360 × 740 phone emulation, local files only (no network).
const assert = require('node:assert/strict'), path = require('node:path');
let chromium; try { ({chromium} = require('playwright')) } catch { console.log('SKIP: Playwright is not installed'); process.exit(0) }
const {uiChecks, inspect, validate, watch, findings, LISTS} = require('./lib/ui-checks.cjs');
const page_ = f => 'file://' + path.join(__dirname, 'fixtures', 'ui-canary', f);
(async () => {
 let browser; try { browser = await chromium.launch() } catch (e) { console.log('SKIP: no Chromium (' + e.message.split('\n')[0] + ')'); return }
 const proven = [];
 try {
  const ctx = await browser.newContext({viewport: {width: 360, height: 740}, isMobile: true, hasTouch: true, serviceWorkers: 'block'});
  await ctx.route(/^https?:/, r => r.abort());

  // 1 · deliberate defects: each check must name its planted element
  const bad = await ctx.newPage(), errors = watch(bad);
  await bad.goto(page_('defects.html')); await bad.waitForTimeout(150);
  const r = await inspect(bad, {lang: 'en'});
  const has = (k, ...ids) => { for (const id of ids) assert.ok(r[k].some(f => f.includes('#' + id)), `check «${k}» missed its planted defect #${id}; it reported: ${JSON.stringify(r[k])}`); proven.push(k) };
  assert.ok(r.overflow > 100, 'check «overflow» missed a 640 px row on a 360 px screen (' + r.overflow + ' px)'); proven.push('overflow');
  has('offscreen', 'canary-offscreen');
  has('clipped', 'canary-clipped', 'canary-clipped-sr', 'canary-clipped-own', 'canary-clipped-1px');
  has('small', 'canary-small');
  has('overlap', 'canary-overlap-a', 'canary-overlap-b');
  has('badText', 'canary-badtext', 'canary-object', 'canary-template', 'canary-badlabel');
  has('cyr', 'canary-cyr');
  has('names', 'canary-names', 'canary-alt');
  has('contrast', 'canary-contrast');
  // precise, not noisy: apart from the wide row itself, every finding points at a planted defect
  const stray = LISTS.flatMap(k => r[k].filter(f => !/#canary-/.test(f)).map(f => k + ': ' + f));
  assert.deepEqual(stray, [], 'findings on the defects page that are not planted defects');
  await bad.evaluate(() => { document.documentElement.dir = 'rtl' }); // an English page marked right-to-left
  const rtl = await inspect(bad, {lang: 'en'});
  assert.ok(rtl.rtl.some(f => /en interface but dir=rtl/.test(f)), 'check «rtl» missed an English page marked right-to-left: ' + JSON.stringify(rtl.rtl)); proven.push('rtl');
  assert.ok(errors.some(e => /canary uncaught error/.test(e)) && errors.some(e => /canary console error/.test(e)), 'JS errors were not caught: ' + JSON.stringify(errors)); proven.push('errors');

  // 2 · clean control page: nothing to report, in English and (with the Ukrainian line marked lang="uk") in French
  const good = await ctx.newPage(), quiet = watch(good);
  await good.goto(page_('clean.html')); await good.waitForTimeout(150);
  for (const lang of ['en', 'fr']) { await good.evaluate(l => { document.documentElement.lang = l }, lang); const c = await inspect(good, {lang}); assert.deepEqual(findings(c), [], `clean page (${lang}): the checks report defects that are not there`); assert.ok(c.seen >= 30, 'clean page: only ' + c.seen + ' elements looked at') }
  assert.deepEqual(quiet, [], 'clean page: JS errors');
  // the same clean page read as an Arabic interface is wrong: it is left-to-right and marked English
  await good.evaluate(() => { document.documentElement.lang = 'en' });
  const ar = await inspect(good, {lang: 'ar'});
  assert.ok(ar.rtl.some(f => /Arabic interface but dir=ltr/.test(f)) && ar.rtl.some(f => /lang=en/.test(f)), 'check «rtl» missed a left-to-right page in an Arabic interface: ' + JSON.stringify(ar.rtl));

  // 3 · a check that did not run is an error, not «0 defects»
  const fails = async (what, fn, re) => { await assert.rejects(async () => fn(), re, what + ' must be an error'); proven.push('not-run: ' + what) };
  await fails('function source instead of a call (the 279 crawl bug)', async () => validate(await good.evaluate('(' + uiChecks.toString() + ')')), /function instead of a result|did not run/);
  await fails('a bare function source', async () => validate(await good.evaluate(uiChecks.toString())), /did not run/);
  await fails('wrong scope', () => inspect(good, {scope: '#no-such-screen'}), /not found/);
  const blank = await ctx.newPage(); await blank.setContent('<!doctype html><body></body>');
  await fails('blank screen', () => inspect(blank), /0 visible elements/);
  await fails('missing list', async () => validate({version: 1, seen: 9, overflow: 0}), /not a list/);
  await fails('NaN result', async () => validate({...r, overflow: NaN}), /overflow is NaN/);
  await fails('old result version', async () => validate({...r, version: 0}), /version 0/);
  await blank.close(); await fails('closed page', () => inspect(blank), /did not run/);
  console.log('PASS: every screen-audit check catches its planted defect and stays quiet on the clean page — ' + proven.join(', '));
 } finally { await browser.close() }
})().catch(e => { console.error(e); process.exit(1) });
