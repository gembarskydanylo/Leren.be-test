// P0 privacy (2026-12-01): the learner's name (leren_learner_name) and today's plan (leren_today_v1), written by release 275,
// stay on the device. Reverting 275 to the 264 code sent them to the account (Firestore users/{uid}.blob), into exported
// backup files, and wrote a name from the account or from a backup file back onto devices. This test runs this tree as
// https://lerenbe.com (so the production-only sync code runs) with a fake Firestore inside Playwright; every other host is
// blocked and the learner is synthetic. Paths: export, first push, cloud restore + rewrite of the account copy, backup
// import, a device keeping its own name. Run: node tests/learner-name-local-browser.cjs
const assert = require('node:assert/strict');
let chromium; try { ({chromium} = require('playwright')) } catch { console.log('SKIP: Playwright is not installed'); process.exit(0) }
process.argv[2] = require('node:path').join(__dirname, '..');
const fs = require('node:fs'), path = require('node:path');
const tree = path.resolve(process.argv[2]);
const NAME = 'Synthetic Testname Ω', CLOUD_NAME = 'Cloud Testname Ж';
const T = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png'};
(async () => {
 const browser = await chromium.launch();
 const out = {tree: path.basename(tree)};
 const fresh = async (cloudBlob) => {
  const ctx = await browser.newContext({serviceWorkers: 'block'}), page = await ctx.newPage(), writes = [], other = [];
  await ctx.route('**/*', async r => {
   const u = new URL(r.request().url());
   if (u.hostname === 'lerenbe.com') { let f = path.join(tree, decodeURIComponent(u.pathname)); if (f.endsWith('/')) f += 'index.html';
    if (!f.startsWith(tree) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({status: 404, body: ''});
    return r.fulfill({status: 200, contentType: T[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f)}) }
   if (u.hostname === 'firestore.googleapis.com') { const m = r.request().method();
    if (m === 'PATCH') { const b = JSON.parse(r.request().postData()); writes.push(b.fields.blob.stringValue); return r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify({updateTime: 't' + writes.length})}) }
    if (!cloudBlob) return r.fulfill({status: 404, contentType: 'application/json', body: '{}'});
    return r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify({updateTime: 't0', fields: {blob: {stringValue: JSON.stringify(cloudBlob)}}})}) }
   other.push(u.hostname + u.pathname.slice(0, 40)); return r.abort();
  });
  await page.addInitScript(() => { if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', '1'); Object.entries({poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: 'true', leren_onboarding_language_v1: '1'}).forEach(([k, v]) => localStorage.setItem(k, v)) });
  await page.goto('https://lerenbe.com/'); await page.waitForFunction(() => typeof syncSnapshot === 'function' && typeof prodServices === 'function', null, {timeout: 30000});
  return {ctx, page, writes, other};
 };
 const signIn = p => p.evaluate(() => { acct.user = {uid: 'synthetic-uid-0001', getIdToken: async () => 'synthetic-token'} });
 const nameRec = JSON.stringify({name: NAME, forAI: false}), todayRec = JSON.stringify({v: 1, date: '2026-11-28', course: 'nl', steps: []});
 // A — export: is the name in the backup file?
 {const {ctx, page} = await fresh();
  out.prodServices = await page.evaluate(() => prodServices());
  out.export = await page.evaluate(async ([n, t]) => { localStorage.setItem('leren_learner_name', n); localStorage.setItem('leren_today_v1', t); const b = await backupData(); return Object.keys(b.keys).filter(k => /learner_name|today_v1/.test(k)) }, [nameRec, todayRec]);
  await ctx.close()}
 // B — push: first sign-in on a device that has a name, empty account → what does Firestore receive?
 {const {ctx, page, writes, other} = await fresh(null);
  await page.evaluate(([n, t]) => { localStorage.setItem('leren_learner_name', n); localStorage.setItem('leren_today_v1', t); addXP(10, 'syn') }, [nameRec, todayRec]);
  await signIn(page); await page.evaluate(() => syncPullNow()).catch(() => {}); await page.waitForTimeout(6500);
  out.push = {writes: writes.length, nameInFirestore: writes.some(w => w.includes(NAME)), todayInFirestore: writes.some(w => w.includes('leren_today_v1'))};
  out.otherHostsBlocked = [...new Set(other)].slice(0, 5); await ctx.close()}
 // C — restore: the account already holds a name (synced by 264 after the rollback); a device without a name signs in
 {const cloud = {poly_score: '30', leren_learner_name: JSON.stringify({name: CLOUD_NAME, forAI: false}), leren_today_v1: todayRec};
  const {ctx, page, writes} = await fresh(cloud);
  await signIn(page); await page.evaluate(() => syncPullNow()).catch(() => {}); await page.waitForTimeout(6500);
  await page.waitForFunction(() => typeof syncSnapshot === 'function', null, {timeout: 30000}).catch(() => {});
  const ls = await page.evaluate(() => ({name: localStorage.getItem('leren_learner_name'), today: localStorage.getItem('leren_today_v1'), score: localStorage.getItem('poly_score')}));
  out.restore = {cloudNameWrittenToDevice: (ls.name || '').includes(CLOUD_NAME), todayWrittenToDevice: !!ls.today, progressKept: ls.score,
   cloudRewritten: writes.length > 0, nameStillInRewrite: writes.some(w => w.includes(CLOUD_NAME))};
  await ctx.close()}
 // D — import: an exported backup file that contains a name (as 264 writes it) is imported on a device
 {const {ctx, page} = await fresh();
  out.import = await page.evaluate(async c => { const txt = JSON.stringify({app: 'leren.be', v: 3, keys: {poly_score: '40', leren_learner_name: JSON.stringify({name: c, forAI: false})}}); const r = await backupRestore(txt);
   return {ok: r.ok, nameRestored: (localStorage.getItem('leren_learner_name') || '').includes(c)} }, CLOUD_NAME);
  await ctx.close()}
 // E — a device that keeps its own name: after sync with an account that holds another name, which one is on the device?
 {const cloud = {poly_score: '30', leren_learner_name: JSON.stringify({name: CLOUD_NAME, forAI: false})};
  const {ctx, page, writes} = await fresh(cloud);
  await page.evaluate(n => localStorage.setItem('leren_learner_name', n), nameRec);
  await signIn(page); await page.evaluate(() => syncPullNow()).catch(() => {}); await page.waitForTimeout(6500);
  const n = await page.evaluate(() => localStorage.getItem('leren_learner_name'));
  out.localNameKept = {deviceName: n && JSON.parse(n).name === NAME ? 'own name kept' : 'changed: ' + n, nameInRewrite: writes.some(w => w.includes(NAME) || w.includes(CLOUD_NAME))};
  await ctx.close()}
 await browser.close();
 check(out);
})().catch(e => { console.error(e); process.exit(1) });
function check(o) {
 assert.equal(o.prodServices, true, 'the sync code runs as on lerenbe.com');
 assert.deepEqual(o.export, [], 'a backup file holds neither the name nor today\'s plan');
 assert.ok(o.push.writes >= 1, 'the account copy was written'); assert.equal(o.push.nameInFirestore, false, 'the name never reaches Firestore'); assert.equal(o.push.todayInFirestore, false, 'today\'s plan never reaches Firestore');
 assert.equal(o.restore.cloudNameWrittenToDevice, false, 'a name already in the account is not restored onto a device'); assert.equal(o.restore.todayWrittenToDevice, false, 'nor today\'s plan');
 assert.equal(o.restore.progressKept, '30', 'progress from the account is restored as before');
 assert.equal(o.restore.cloudRewritten, true, 'an account copy that holds a name is rewritten'); assert.equal(o.restore.nameStillInRewrite, false, '… without the name');
 assert.deepEqual(o.import, {ok: true, nameRestored: false}, 'a backup file with a name restores progress but not the name');
 assert.deepEqual(o.localNameKept, {deviceName: 'own name kept', nameInRewrite: false}, 'the device keeps its own name; neither name is written to the account');
 assert.deepEqual(o.otherHostsBlocked.filter(h => !/cloudflareinsights|gstatic\.com\/firebasejs/.test(h)), [], 'no other network request');
 console.log('PASS: learner name and today plan stay on the device — export, push, cloud restore + rewrite, backup import, own name kept (synthetic learner, fake Firestore)');
}
