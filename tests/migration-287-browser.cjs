// Release 287 (numbered 283 until 284 shipped first; was migration-281, -282, -283) · migrations with a real Service Worker, each move = the update bar + one tap (as a learner sees it):
//  A  264 → 278 → 279 → 284 → 285 → 286 → 287   a learner of the old production through the privacy hotfix, the public
//                                                beta, Codex's topic cards 284, the reliability release 285 (was 281), the
//                                                post-audit release 286 (was 282) and this release
//  B  275 → 264 → 279 → 284 → 285 → 286 → 287   a learner who entered a name in 275, lived through the 275 → 264 rollback, then 279, 284, 285, 286 and this release
// On every move: no key the learner had is lost or rewritten (release bookkeeping excepted; the XP ledger may be
// normalised but keeps its total; badges may only grow), XP and finished lessons are unchanged, exactly one cache is left.
// On 279, 284, 285, 286 and 287: the name and today's plan are neither in the sync snapshot nor in a backup file; the name stays on the device.
// On 287 at the end: XP earned with and without a key in two tabs at once is all kept (A-01), the ledger total = score =
// poly_score, today's plan starts, the offline app opens a lesson and the English course (its lessons load on demand since
// 287 (was 283), from the worker's cache).
// Old trees are unpacked from git objects into a temp dir (no checkout of this worktree). Chromium on localhost, emulated phone, no network, no Firebase, no AI.
// 285 (9a1708d2) and 286 (7554fe23) come from the PR base branch (CI fetches it) or from main once they are merged; 284 is main.
// SKIP without Playwright or the old commits (shallow CI checkout). Run: node tests/migration-287-browser.cjs
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), http = require('node:http'), cp = require('node:child_process'), assert = require('node:assert/strict');
const repo = path.join(__dirname, '..');
const REF = {264: '1312d866fdc28c22302ca977c2845f79ef128d1f', 275: '800cf79a', 278: '2505097b', 279: '1970e5aaea32ba3f3b1ee28e01e736548b28e889', 284: 'fddbca97743e0e1f910801c7a2a23b9bd419ee7f', 285: '9a1708d29757a122616c7f78f597e90a52b6e64d', 286: '7554fe23141dc23e15769df813a18ea74f083a65'};
const skip = why => { console.log('SKIP: ' + why); process.exit(0) };
for (const r of Object.values(REF)) if (cp.spawnSync('git', ['cat-file', '-e', r + '^{commit}'], {cwd: repo}).status !== 0) skip(r + ' not in this checkout (shallow clone?)');
let chromium; try { ({chromium} = require('playwright')) } catch { skip('Playwright is not installed') }
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.woff': 'font/woff', '.m4a': 'audio/mp4'};
// each old tree is unpacked once with git archive (as rollback-279-278 does): a Service Worker install fetches ~1100 files
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lerenbe-migration-')), DIR = {now: repo};
for (const [k, ref] of Object.entries(REF)) { DIR[k] = path.join(tmp, k); fs.mkdirSync(DIR[k]); cp.execSync(`git -C "${repo}" archive ${ref} | tar -x -C "${DIR[k]}"`, {maxBuffer: 1 << 30}) }
const file = (tree, p) => { const root = DIR[tree], f = path.join(root, p); return f.startsWith(root + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile() ? fs.readFileSync(f) : null };
const cacheOf = tree => (String(file(tree, 'sw.js')).match(/const CACHE_NAME = "(leren-be-v\d+)"/) || [])[1];
const CHANGES = /^(leren_release_seen|leren_upd_done|leren_sync_at|leren_sync_base|leren_sync_backup|leren_persist_asked)$/;
const DEVICE_ONLY = ['leren_learner_name', 'leren_today_v1'];
(async () => {
 const C = {264: cacheOf(264), 275: cacheOf(275), 278: cacheOf(278), 279: cacheOf(279), 284: cacheOf(284), 285: cacheOf(285), 286: cacheOf(286), now: cacheOf('now')};
 assert.deepEqual([C[264], C[275], C[278], C[279], C[284], C[285], C[286]], ['leren-be-v264', 'leren-be-v275', 'leren-be-v278', 'leren-be-v279', 'leren-be-v284', 'leren-be-v285', 'leren-be-v286']); assert(+C.now.replace(/\D/g, '') > 286, 'this tree is above 286: ' + C.now);
 let tree = '264', offline = false;
 const server = http.createServer((q, r) => { if (offline) { q.socket.destroy(); return }
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\/+/, ''); if (!p || p.endsWith('/')) p += 'index.html';
  const body = p.includes('..') ? null : file(tree, p); if (!body) { r.statusCode = 404; return r.end() }
  r.setHeader('content-type', T[path.extname(p)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-cache'); r.end(body) });
 await new Promise(r => server.listen(0, '127.0.0.1', r)); const B = 'http://localhost:' + server.address().port + '/';
 let browser; try { browser = await chromium.launch() } catch { server.close(); fs.rmSync(tmp, {recursive: true, force: true}); skip('no Chromium') }
 const snap = page => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^(leren_|poly_)/.test(k)) o[k] = localStorage.getItem(k) } return o });
 const visible = page => page.evaluate(() => ({xp: typeof score === 'number' ? score : null, lessons: (() => { try { return Object.keys(JSON.parse(localStorage.getItem('leren_path_v1') || '{}')?.completed || {}).length } catch { return 'invalid' } })()}));
 const ready = page => page.waitForFunction(() => typeof score === 'number' && typeof setView === 'function', null, {timeout: 30000});
 const ledgerTotal = s => { try { const x = JSON.parse(s.leren_xp_v2); return (x.base | 0) + Object.values(x.g || {}).reduce((a, b) => a + b, 0) + Object.values(x.d || {}).reduce((a, d) => a + Object.values(d).reduce((p, q) => p + q, 0), 0) } catch { return null } };
 async function deploy(page, to, navs) {
  tree = to; const n0 = navs.length;
  await page.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update()));
  await page.waitForFunction(n => caches.keys().then(k => k.includes(n)), C[to], {timeout: 180000});
  await page.waitForSelector('#updBar', {timeout: 60000}); assert.equal(navs.length, n0, to + ': no automatic reload');
  await page.click('#updBar .btn.primary'); await page.waitForLoadState('load');
  await page.waitForFunction(v => typeof RELEASE_VERSION === 'string' && RELEASE_VERSION === v, C[to].replace(/\D/g, ''), {timeout: 30000});
  await ready(page); await page.waitForTimeout(800);
  await page.waitForFunction(n => caches.keys().then(k => k.length === 1 && k[0] === n), C[to], {timeout: 30000});
 }
 // the same learner actions work on every version: keyed and keyless XP, finished lessons on the route
 const study = (page, tag, lessons) => page.evaluate(([tag, lessons]) => { for (let i = 0; i < 3; i++) addXP(10, tag + ':' + i); addXP(7); addXP(5);
  setView('path'); learningPath.open(); const m = learningPath.model; m.start(); const ls = LerenLearningPath.catalog(DATA, LerenCurriculum).lessons;
  for (const l of ls.slice(lessons[0], lessons[1])) m.state.completed[l.id] = l.ids.length; m.save(); return score }, [tag, lessons]);
 const BASE = {poly_ui: 'uk', leren_home_v1: 'path', leren_welcome_seen: 'true', leren_onboarding_language_v1: '1', leren_start_known_v1: 'zero', leren_tour_done: 'true', leren_level_asked: '1'};
 const CHAINS = {
  'A 264→278→279→284→285→286→287': {start: '264', moves: ['278', '279', '284', '285', '286', 'now'], before: {264: p => study(p, 'a264', [0, 2]), 278: p => study(p, 'a278', [2, 3]), 279: p => study(p, 'a279', [3, 4]), 284: p => study(p, 'a284', [4, 5]), 285: p => study(p, 'a285', [5, 6]), 286: p => study(p, 'a286', [6, 7])}},
  'B 275→264→279→284→285→286→287': {start: '275', moves: ['264', '279', '284', '285', '286', 'now'], before: {
   275: async p => { await p.evaluate(() => LerenGuided.setName(localStorage, 'Synthetic Mig')); await study(p, 'b275', [0, 2]);
    await p.evaluate(() => LerenGuided.start(localStorage, {steps: [{id: 's0', kind: 'lesson'}, {id: 's1', kind: 'practice'}], course: 'nl'})) },
   264: p => study(p, 'b264', [2, 3]), 279: p => study(p, 'b279', [3, 4]), 284: p => study(p, 'b284', [4, 5]), 285: p => study(p, 'b285', [5, 6]), 286: p => study(p, 'b286', [6, 7])}},
 };
 const results = [], notes = [];
 try {
  for (const [name, P] of Object.entries(CHAINS)) {
   tree = P.start; offline = false;
   const ctx = await browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true}), page = await ctx.newPage(), errors = [], navs = [];
   page.on('pageerror', e => errors.push(tree + ': ' + e.message)); page.on('framenavigated', f => { if (f === page.mainFrame()) navs.push(Date.now()) }); page.on('dialog', d => d.dismiss());
   await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
   await page.addInitScript(s => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v) }, BASE);
   await page.goto(B); await page.waitForFunction(() => navigator.serviceWorker.controller, null, {timeout: 60000}).catch(async () => { await page.reload(); await page.waitForFunction(() => navigator.serviceWorker.controller, null, {timeout: 60000}) });
   await page.waitForFunction(n => caches.keys().then(k => k.includes(n)), C[P.start], {timeout: 180000}); await page.reload(); await ready(page);
   let here = P.start, xpLog = [];
   for (const to of P.moves) {
    if (P.before[here]) await P.before[here](page); await page.waitForTimeout(400);
    const before = await snap(page), vb = await visible(page); xpLog.push(here + ' ' + vb.xp);
    await deploy(page, to, navs);
    const after = await snap(page), va = await visible(page);
    const grows = k => { if (k !== 'leren_achievements_v1') return false; try { const a = JSON.parse(before[k]).earned || {}, b = JSON.parse(after[k]).earned || {}; return Object.entries(a).every(([id, d]) => b[id] === d) } catch { return false } };
    const sameXp = k => (k === 'leren_xp_v2' || k === 'poly_score') && ledgerTotal(before) === ledgerTotal(after) && Number(after.poly_score) === ledgerTotal(after);
    const lost = Object.keys(before).filter(k => !CHANGES.test(k) && before[k] !== after[k] && !grows(k) && !sameXp(k));
    assert.deepEqual(lost.map(k => k + ': ' + String(before[k]).slice(0, 90) + ' → ' + String(after[k]).slice(0, 90)), [], `${name} ${here}→${to}: every key kept`);
    assert.deepEqual(va, vb, `${name} ${here}→${to}: XP and finished lessons unchanged`);
    if (to === '279' || to === '284' || to === '285' || to === '286' || to === 'now') {
     const priv = await page.evaluate(k => { const s = syncSnapshot(); let b = ''; try { b = JSON.stringify(LerenMerge.buildBackup(s)) } catch (e) { b = String(e) } return {sync: k.filter(x => x in s), backup: k.filter(x => b.includes(x))} }, DEVICE_ONLY);
     assert.deepEqual(priv, {sync: [], backup: []}, `${name} on ${to}: name and today plan neither synced nor in a backup`);
    }
    if (name.startsWith('B') && to !== '264') assert.match(after.leren_learner_name || '', /Synthetic Mig/, `${name} on ${to}: the name entered in 275 is still on the device`);
    here = to;
   }
   // on 287: two tabs earn XP at once, keyed and keyless (A-01 of release 285, then numbered 281), ledger = score = poly_score
   const s0 = await visible(page); const page2 = await ctx.newPage(); await page2.goto(B); await ready(page2);
   await Promise.all([page.evaluate(() => { for (let i = 0; i < 10; i++) addXP(3) }), page2.evaluate(() => { for (let i = 0; i < 10; i++) addXP(4); addXP(20, 'm281:x') })]);
   await page.waitForTimeout(400); await page.reload(); await ready(page);
   const fin = await snap(page), vf = await visible(page);
   assert.equal(vf.xp, s0.xp + 30 + 40 + 20, `${name} on 287: XP from two tabs at once all kept (${s0.xp} → ${vf.xp})`);
   assert.equal(ledgerTotal(fin), vf.xp, name + ': ledger total = score'); assert.equal(Number(fin.poly_score), vf.xp, name + ': poly_score = score');
   await page2.close();
   // today's plan starts on 287, and the offline app opens a lesson and the English course (on demand, from the worker's cache)
   await page.evaluate(() => { setView('path'); learningPath.home() }); await page.waitForSelector('#learningPath .td-home .td-start', {timeout: 15000});
   offline = true; await ctx.setOffline(true); await page.reload(); await page.waitForFunction(() => typeof setView === 'function', null, {timeout: 30000});
   await page.evaluate(() => { lessonMode = 'quiz'; mode = 'quiz'; setView('lesson'); buildNav(); newRound() }); await page.waitForSelector('#card .opt', {timeout: 15000});
   await page.evaluate(() => LerenCoursePlayer.open('en', 'uk')); await page.waitForSelector('.cp-stage .cp-primary', {timeout: 15000});
   await ctx.setOffline(false); offline = false;
   assert.deepEqual(errors, [], name + ': no page errors');
   results.push(`${name} (XP ${xpLog.join(' → ')} → ${vf.xp}, lessons ${vf.lessons}, ${Object.keys(fin).length} keys)`);
   await ctx.close();
  }
  console.log('PASS: migrations with a real worker, update bar + one tap each move — every key kept, XP / lessons unchanged, name and today plan off sync and backups from 279 (279, 284, 285, 286, 287), the 275 name kept on the device, two-tab XP kept on 287, offline lesson and English course — ' + results.join('; '));
  for (const n of notes) console.log(' - ' + n);
 } finally { await browser.close(); server.close(); fs.rmSync(tmp, {recursive: true, force: true}) }
})().catch(e => { console.error(e); process.exit(1) });
