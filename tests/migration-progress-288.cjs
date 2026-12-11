// Real offline-ready worker upgrades on localhost, synthetic profiles only.
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), http = require('node:http'), cp = require('node:child_process'), assert = require('node:assert/strict');
const repo = path.join(__dirname, '..');
const REF = {279:'1970e5aaea32ba3f3b1ee28e01e736548b28e889',284:'fddbca97743e0e1f910801c7a2a23b9bd419ee7f'};
const skip = why => { console.log('SKIP: ' + why); process.exit(0) };
for (const r of Object.values(REF)) if (cp.spawnSync('git', ['cat-file', '-e', r + '^{commit}'], {cwd: repo}).status !== 0) skip(r + ' not in this checkout (shallow clone?)');
let chromium; try { ({chromium} = require('playwright')) } catch { skip('Playwright is not installed') }
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.woff': 'font/woff', '.m4a': 'audio/mp4'};
// each old tree is unpacked once with git archive (as rollback-279-278 does): a Service Worker install fetches ~1100 files
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lerenbe-migration-')), DIR = {now: repo};
for (const [k, ref] of Object.entries(REF)) { DIR[k] = path.join(tmp, k); fs.mkdirSync(DIR[k]); cp.execSync(`git -C "${repo}" archive ${ref} | tar -x -C "${DIR[k]}"`, {maxBuffer: 1 << 30}) }
// A rollback is the exact production 284 tree with a fresh app URL and worker cache.
DIR.back=path.join(tmp,'back');fs.mkdirSync(DIR.back);
cp.execSync(`git -C "${repo}" archive ${REF[284]} | tar -x -C "${DIR.back}"`);
require('../tools/release-288/rollback.cjs').prepare(DIR.back,291);
const file = (tree, p) => { const root = DIR[tree], f = path.join(root, p); return f.startsWith(root + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile() ? fs.readFileSync(f) : null };
const cacheOf = tree => (String(file(tree, 'sw.js')).match(/const CACHE_NAME = "(leren-be-v\d+)"/) || [])[1];
const CHANGES = /^(leren_release_seen|leren_upd_done|leren_sync_at|leren_sync_base|leren_sync_backup|leren_persist_asked)$/;
const DEVICE_ONLY = ['leren_learner_name', 'leren_today_v1'];
(async () => {
 const C=Object.fromEntries(Object.keys(DIR).map(k=>[k,cacheOf(k)]));
 assert.equal(C[284],'leren-be-v284');assert.equal(C.now,'leren-be-v298'); // release 298 (TEST-053 voice / audio fixes; before it 297 = TEST-052 integration of 294/295/296 candidates; 293 stays reserved for the rollback of 292) (291 stays reserved for the rollback of 290, docs/RELEASE-290.md)
 assert.equal(C.back,'leren-be-v291');
 let tree='279', offline=false;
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
 const BASE = {poly_ui: 'uk', leren_home_v1: 'path', leren_profile_v1: JSON.stringify({v:1,pace:'balanced',namePrompt:'done',source:'existing'}), leren_welcome_seen: 'true', leren_onboarding_language_v1: '1', leren_start_known_v1: 'zero', leren_tour_done: 'true', leren_level_asked: '1'};
 const CHAINS={
  '279→292':{start:'279',moves:['now']},
  '284→292':{start:'284',moves:['now']},
  '279→284→292':{start:'279',moves:['284','now']},
  '292→291 rollback':{start:'now',moves:['back']}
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
    await page.evaluate(()=>LerenGuided.setName(localStorage,"Synthetic Mig"));
    await study(page,here,[xpLog.length,xpLog.length+1]); await page.waitForTimeout(400);
    const before = await snap(page), vb = await visible(page); xpLog.push(here + ' ' + vb.xp);
    await deploy(page, to, navs);
    const after = await snap(page), va = await visible(page);
    const grows = k => { if (k !== 'leren_achievements_v1') return false; try { const a = JSON.parse(before[k]).earned || {}, b = JSON.parse(after[k]).earned || {}; return Object.entries(a).every(([id, d]) => b[id] === d) } catch { return false } };
    const sameXp = k => (k === 'leren_xp_v2' || k === 'poly_score') && ledgerTotal(before) === ledgerTotal(after) && Number(after.poly_score) === ledgerTotal(after);
    const lost = Object.keys(before).filter(k => !CHANGES.test(k) && before[k] !== after[k] && !grows(k) && !sameXp(k));
    assert.deepEqual(lost.map(k => k + ': ' + String(before[k]).slice(0, 90) + ' → ' + String(after[k]).slice(0, 90)), [], `${name} ${here}→${to}: every key kept`);
    assert.deepEqual(va, vb, `${name} ${here}→${to}: XP and finished lessons unchanged`);
    {
     const priv = await page.evaluate(k => { const s = syncSnapshot(); let b = ''; try { b = JSON.stringify(LerenMerge.buildBackup(s)) } catch (e) { b = String(e) } return {sync: k.filter(x => x in s), backup: k.filter(x => b.includes(x))} }, DEVICE_ONLY);
     assert.deepEqual(priv, {sync: [], backup: []}, `${name} on ${to}: name and today plan neither synced nor in a backup`);
    }
    assert.match(after.leren_learner_name || '', /Synthetic Mig/, `${name} on ${to}: the synthetic name is still on the device`);
    here = to;
   }
   const vf=await visible(page), fin=await snap(page);
   assert.equal(ledgerTotal(fin),vf.xp,name+': ledger equals score');
   // today's plan starts after the update, and the offline app opens a lesson
   await page.evaluate(() => { setView('path'); learningPath.home() }); await page.waitForSelector('#learningPath .td-home .td-start', {timeout: 15000});
   offline = true; await ctx.setOffline(true); await page.reload(); await page.waitForFunction(() => typeof setView === 'function', null, {timeout: 30000});
   await page.evaluate(() => { lessonMode = 'quiz'; mode = 'quiz'; setView('lesson'); buildNav(); newRound() }); await page.waitForSelector('#card .opt', {timeout: 15000});
   await ctx.setOffline(false); offline = false;
   assert.deepEqual(errors, [], name + ': no page errors');
   results.push(`${name} (XP ${xpLog.join(' → ')} → ${vf.xp}, lessons ${vf.lessons}, ${Object.keys(fin).length} keys)`);
   await ctx.close();
  }
  console.log('PASS: real worker migrations and rollback, private keys kept local, XP and lessons preserved, offline lesson: '+results.join('; '));
 } finally { await browser.close(); server.close(); fs.rmSync(tmp, {recursive: true, force: true}) }
})().catch(e => { console.error(e); process.exit(1) });
