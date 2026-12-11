// Release 281 · A-11 (audit 279): can an old cached client write the learner's name into the account again?
// Runs the real app code of release 264 (git 1312d866, served from git objects) and of this tree in Chromium under the
// lerenbe.com origin, with the Firestore REST API sent to a LOCAL Firestore emulator that enforces the real rules files.
// Synthetic uids, a synthetic name, no real project, no real learner data, nothing leaves 127.0.0.1.
//  S1 rules of this tree (firestore.rules): a 264 device that holds the name writes it into users/{uid}.blob (the gap,
//     unless firestore.rules already carries the guard)
//  S2 proposed rules (docs/privacy/proposed-rules/firestore.rules): that write is refused, the account copy stays clean
//     and keeps its progress; 264 shows its «denied» sync status
//  S3 proposed rules: a 264 device without the name still syncs progress both ways
//  S4 proposed rules: this release syncs progress; the name stays on the device
//  S5 both rule sets: an account copy that still holds the name (written before 278) is rewritten without it by this
//     release; the name from the account is never written onto the device
//  S6 rules of this tree (before the rules are deployed): 264 writes the name again → this release removes it when it
//     comes back to the screen (syncScrub), without reload or local change, at most every 5 min; 264's next sync then
//     takes that removal and the account copy stays clean
//  S7 proposed rules, unit checks over REST: other uid refused; ~850 KB blob allowed; top-level name key refused
//     (first, middle, with spaces, at the end of an 850 KB blob); the same text inside a stored value allowed (no false
//     positive); leren_today_v1 allowed; ≥ 900,000 characters refused; own delete allowed
// The emulator (1.19.8) ignores updateTime preconditions on PATCH; the test proxy checks them (see device()).
// SKIP (exit 0) without Playwright, Java, the emulator jar (tests/lib/firestore-emulator.cjs) or the 264 commit (shallow CI
// checkout). Run: node tests/firestore-a11-emulator-browser.cjs
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), cp = require('node:child_process'), assert = require('node:assert/strict'), EMULATOR = require('./lib/firestore-emulator.cjs');
const root = path.join(__dirname, '..'), OLD = '1312d866fdc28c22302ca977c2845f79ef128d1f'; // release 264
const skip = why => { console.log('SKIP: ' + why); process.exit(0) };
let chromium; try { ({chromium} = require('playwright')) } catch { skip('Playwright is not installed') }
const found = EMULATOR.find(); if (found.skip) skip(found.skip);
if (cp.spawnSync('git', ['cat-file', '-e', OLD + '^{commit}'], {cwd: root}).status !== 0) skip('release 264 commit not in this checkout');
const RULES_NOW = fs.readFileSync(path.join(root, 'firestore.rules'), 'utf8'), RULES_NEW = fs.readFileSync(path.join(root, 'docs/privacy/proposed-rules/firestore.rules'), 'utf8');
const NOW_GUARDED = /leren_learner_name/.test(RULES_NOW);
const RELEASE = fs.readFileSync(path.join(root, 'app.js'), 'utf8').match(/const RELEASE_VERSION="(\d+)"/)[1];
const NAME = 'Synthetic A11', NAME_REC = JSON.stringify({name: NAME, forAI: false}), PROJECT = 'leren-be';
const log = (...a) => { if (process.env.DEBUG) console.log(...a) };
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json'};
const b64u = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = uid => b64u({alg: 'none', typ: 'JWT'}) + '.' + b64u({sub: uid, user_id: uid, aud: PROJECT, iss: 'https://securetoken.google.com/' + PROJECT, iat: 1, exp: 9999999999, auth_time: 1, firebase: {sign_in_provider: 'password', identities: {}}}) + '.';
// Two static servers: this tree from disk, release 264 straight from git objects (no checkout, no extraction).
function serve(get) {
 const s = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\/+/, ''); if (!p || p.endsWith('/')) p += 'index.html';
  const body = p.includes('..') ? null : get(p); if (!body) { r.statusCode = 404; return r.end() }
  r.setHeader('content-type', T[path.extname(p)] || 'application/octet-stream'); r.end(body) });
 return new Promise(res => s.listen(0, '127.0.0.1', () => res({s, url: 'http://127.0.0.1:' + s.address().port})));
}
const fromDisk = p => { const f = path.join(root, p); return f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile() ? fs.readFileSync(f) : null };
const gitCache = new Map(), fromGit = p => { if (!gitCache.has(p)) { const r = cp.spawnSync('git', ['show', OLD + ':' + p], {cwd: root, maxBuffer: 64e6}); gitCache.set(p, r.status === 0 ? r.stdout : null) } return gitCache.get(p) };
(async () => {
 // ---- the emulator
 const emu = await EMULATOR.start({jar: found.jar, project: PROJECT}), EMU = emu.url, DOCS = emu.docs, admin = emu.admin, setRules = emu.setRules, wipe = emu.wipe;
 const stopAll = []; const cleanup = async () => { for (const f of stopAll.reverse()) await f().catch(() => {}); await emu.stop() };
 try {
  const adminGet = async uid => { const r = await fetch(DOCS + '/users/' + uid, {headers: admin}); if (r.status === 404) return null; const d = await r.json(); return {blob: JSON.parse(d.fields.blob.stringValue), updateTime: d.updateTime} };
  const adminPut = (uid, blob) => fetch(DOCS + '/users/' + uid, {method: 'PATCH', headers: admin, body: JSON.stringify({fields: {blob: {stringValue: JSON.stringify(blob)}, updated: {integerValue: String(Date.now())}, v: {integerValue: '2'}}})});
  const asUser = (uid, target, method, blobText) => fetch(DOCS + '/users/' + target, {method, headers: {Authorization: 'Bearer ' + jwt(uid), 'content-type': 'application/json'}, body: blobText === undefined ? undefined : JSON.stringify({fields: {blob: {stringValue: blobText}, updated: {integerValue: '1'}, v: {integerValue: '2'}}})});
  // ---- the two app versions, as lerenbe.com
  const now = await serve(fromDisk), old = await serve(fromGit); stopAll.push(async () => now.s.close(), async () => old.s.close());
  const browser = await chromium.launch().catch(() => null); if (!browser) { await cleanup(); skip('no Chromium') } stopAll.push(() => browser.close());
  const calls = [];
  async function device(name, tree, seed) {
   const ctx = await browser.newContext({serviceWorkers: 'block', viewport: {width: 390, height: 844}}), page = await ctx.newPage(), d = {name, ctx, page, errors: []};
   page.on('pageerror', e => d.errors.push(e.message)); page.on('dialog', x => x.accept());
   await ctx.route(/.*/, async r => {
    const u = new URL(r.request().url());
    if (u.hostname === 'lerenbe.com') { const x = await fetch(tree.url + u.pathname + u.search); return r.fulfill({status: x.status, headers: {'content-type': x.headers.get('content-type') || 'application/octet-stream'}, body: Buffer.from(await x.arrayBuffer())}) }
    if (u.hostname === 'firestore.googleapis.com') {
     const q = r.request(), m = q.method(), cors = {'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'GET,PATCH,DELETE,OPTIONS'};
     if (m === 'OPTIONS') return r.fulfill({status: 204, headers: cors});
     // Emulator 1.19.8 does not evaluate currentDocument.updateTime (it always answers «required base version (0)»), so
     // this proxy checks that precondition the way Firestore does (400 FAILED_PRECONDITION on a stale copy) and passes the
     // write on without it; the security rules are still evaluated by the emulator, with the user's own token.
     const want = u.searchParams.get('currentDocument.updateTime');
     if (m === 'PATCH' && want !== null) {
      const cur = await fetch(EMU + u.pathname, {headers: admin}), ut = cur.ok ? (await cur.json()).updateTime : null;
      if (ut !== want) { calls.push({who: name, m, status: 400}); log(name, m, 'stale precondition', 400); return r.fulfill({status: 400, headers: {...cors, 'content-type': 'application/json'}, body: '{"error":{"code":400,"status":"FAILED_PRECONDITION"}}'}) }
      u.searchParams.delete('currentDocument.updateTime');
     }
     const x = await fetch(EMU + u.pathname + u.search, {method: m, headers: {Authorization: q.headers()['authorization'] || '', 'content-type': 'application/json'}, body: m === 'GET' || m === 'DELETE' ? undefined : q.postData()});
     const body = await x.text(); calls.push({who: name, m, status: x.status}); log(name, m, u.search, x.status, x.status >= 400 ? body.slice(0, 300) : "");
     return r.fulfill({status: x.status, headers: {...cors, 'content-type': 'application/json'}, body});
    }
    return r.abort(); // everything else (Firebase SDK, fonts, AI, analytics): no network at all
   });
   await page.addInitScript(s => { if (sessionStorage.getItem('a11-seeded')) return; localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); sessionStorage.setItem('a11-seeded', '1') }, seed);
   await page.goto('https://lerenbe.com/index.html'); await ready(d); return d;
  }
  const ready = d => d.page.waitForFunction(() => typeof syncPull === 'function' && typeof acct === 'object' && document.readyState === 'complete', null, {timeout: 30000});
  const login = (d, uid) => d.page.evaluate(([u, t]) => { acct.user = {uid: u, email: u + '@example.invalid', getIdToken: async () => t}; acct.mod = {signOut: async () => {}}; try { acctRender() } catch (e) {} }, [uid, jwt(uid)]);
  // One sync as the app runs it; a merge that changed local data reloads the page, as in the app.
  async function sync(d, uid, how = 'pull') {
   let nav = false; const h = f => { if (f === d.page.mainFrame()) nav = true }; d.page.on('framenavigated', h);
   await login(d, uid); const err = await d.page.evaluate(h => (h === 'push' ? syncPush() : syncPull()).then(() => acct.err || ''), how).catch(() => 'reloaded');
   await d.page.waitForTimeout(400); d.page.off('framenavigated', h); if (nav) { await d.page.waitForLoadState('load'); await ready(d) } return {nav, err};
  }
  const local = (d, k) => d.page.evaluate(k => localStorage.getItem(k), k);
  const close = d => d.ctx.close();
  const SEED_NEW = {poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"', leren_profile_v1: '{"v":1,"pace":"balanced","namePrompt":"done","source":"existing"}', leren_release_seen: JSON.stringify(RELEASE)};
  const SEED_OLD = {poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_release_seen: '"264"'};
  const hasName = blob => !!blob && Object.keys(blob).some(k => k === 'leren_learner_name') || JSON.stringify(blob || {}).includes(NAME);
  const out = [];

  // S1 · rules of this tree: the gap
  await setRules(RULES_NOW); await wipe();
  let d264 = await device('264', old, {...SEED_OLD, leren_learner_name: NAME_REC, poly_score: '40', leren_a11_marker: 's1'});
  let s = await sync(d264, 'u1'); let doc = await adminGet('u1');
  if (NOW_GUARDED) { assert.equal(doc, null, 'S1: firestore.rules already refuses the name'); out.push('S1 firestore.rules already guarded') }
  else { assert.ok(doc && hasName(doc.blob) && doc.blob.leren_a11_marker === 's1', 'S1: with the current rules a 264 device writes the name into the account (the A-11 gap)'); out.push('S1 gap reproduced (264 wrote the name, current rules allow it)') }
  await close(d264);

  // S2 · proposed rules: 264 with the name is refused, the clean copy and its progress stay
  await setRules(RULES_NEW); await wipe();
  let d281 = await device('281', now, {...SEED_NEW, poly_score: '25', leren_a11_marker: 's2-281'});
  s = await sync(d281, 'u2'); doc = await adminGet('u2');
  assert.ok(doc && !hasName(doc.blob) && doc.blob.leren_a11_marker === 's2-281', 'S2: this release creates the account copy under the proposed rules (' + s.err + ')');
  const clean = doc.updateTime;
  d264 = await device('264', old, {...SEED_OLD, leren_learner_name: NAME_REC, poly_score: '40', leren_a11_marker: 's2-264'});
  s = await sync(d264, 'u2'); doc = await adminGet('u2');
  assert.ok(doc && !hasName(doc.blob), 'S2: the 264 write with the name is refused; the account copy holds no name');
  assert.equal(doc.updateTime, clean, 'S2: the account copy is unchanged');
  assert.equal(doc.blob.leren_a11_marker, 's2-281', 'S2: the progress already in the account stays');
  // The first attempt merged the account's progress into 264 and reloaded it (as 264 does); its next sync (the app retries
  // every minute) meets the same refusal and shows it.
  for (let i = 0; i < 3 && (s.nav || s.err === 'reloaded'); i++) s = await sync(d264, 'u2');
  assert.equal(s.err, 'denied', 'S2: 264 shows its sync error «denied»');
  doc = await adminGet('u2'); assert.equal(doc.updateTime, clean, 'S2: still unchanged after the retry');
  assert.ok(calls.some(c => c.who === '264' && c.m === 'PATCH' && c.status === 403), 'S2: the emulator answered 403 to 264');
  assert.equal(await local(d264, 'leren_learner_name'), NAME_REC, 'S2: the name is not taken from that device (it stays local)');
  out.push('S2 proposed rules refuse 264 + name (403, «denied»), account copy unchanged');
  await close(d264);

  // S3 · proposed rules: 264 without the name syncs both ways
  d264 = await device('264', old, {...SEED_OLD, poly_score: '40', leren_a11_marker: 's3-264'});
  s = await sync(d264, 'u2'); doc = await adminGet('u2');
  assert.equal(s.err, '', 'S3: 264 without the name syncs without error');
  assert.equal(doc.blob.leren_a11_marker, 's3-264', 'S3: its change reached the account (three-way merge: both changed → this device)');
  assert.ok(Number(doc.blob.poly_score) >= 40, 'S3: points reached the account (' + doc.blob.poly_score + ')');
  await d264.page.evaluate(() => localStorage.setItem('leren_a11_extra', 'from-264')); s = await sync(d264, 'u2', 'push'); doc = await adminGet('u2');
  assert.equal(doc.blob.leren_a11_extra, 'from-264', 'S3: a later change of 264 is pushed too');
  out.push('S3 264 without the name keeps syncing (pull + push)');
  await close(d264);

  // S4 · proposed rules: this release with a name on the device syncs progress, the name stays on the device
  await d281.page.evaluate(n => localStorage.setItem('leren_learner_name', n), NAME_REC);
  s = await sync(d281, 'u2');
  doc = await adminGet('u2');
  assert.equal(s.err, '', 'S4: this release syncs without error under the proposed rules');
  assert.ok(!hasName(doc.blob), 'S4: the account copy holds no name');
  assert.equal(await local(d281, 'leren_a11_extra'), 'from-264', "S4: 264's progress arrived on this device");
  assert.equal(await local(d281, 'leren_learner_name'), NAME_REC, 'S4: the name stays on this device');
  await d281.page.evaluate(() => addXP(15)); s = await sync(d281, 'u2', 'push'); doc = await adminGet('u2');
  assert.ok(Number(doc.blob.poly_score) >= 55 && !hasName(doc.blob), 'S4: new points pushed, still no name (' + doc.blob.poly_score + ')');
  out.push('S4 this release syncs progress both ways, name stays local');
  await close(d281);

  // S5 · both rule sets: a copy written before 278 still holds the name → this release rewrites it without
  for (const [label, rules] of [['current', RULES_NOW], ['proposed', RULES_NEW]]) {
   await setRules(rules); await wipe();
   assert.ok((await adminPut('u5', {poly_score: '70', leren_a11_marker: 'old', leren_learner_name: NAME_REC, leren_today_v1: '{"v":1}'})).ok);
   d281 = await device('281', now, {...SEED_NEW});
   s = await sync(d281, 'u5'); doc = await adminGet('u5');
   assert.ok(!hasName(doc.blob), `S5 ${label}: the account copy is rewritten without the name`);
   assert.ok(!('leren_today_v1' in doc.blob), `S5 ${label}: the per-device today plan is dropped from the account too`);
   assert.equal(doc.blob.leren_a11_marker, 'old', `S5 ${label}: the progress in that copy is kept`);
   assert.equal(await local(d281, 'leren_learner_name'), null, `S5 ${label}: the name from the account is not written onto the device`);
   await close(d281);
  }
  out.push('S5 old account copy with the name is rewritten clean by this release (current and proposed rules)');

  // S6 · rules of this tree (no deploy yet): 264 writes the name again → this release scrubs it when shown again
  await setRules(RULES_NOW); await wipe();
  d281 = await device('281', now, {...SEED_NEW, poly_score: '10', leren_a11_marker: 's6-281'});
  await sync(d281, 'u6'); await login(d281, 'u6');
  d264 = await device('264', old, {...SEED_OLD, leren_learner_name: NAME_REC, leren_a11_marker: 's6-281'});
  s = await sync(d264, 'u6'); doc = await adminGet('u6');
  if (!NOW_GUARDED) {
   assert.ok(hasName(doc.blob), 'S6: precondition — 264 wrote the name again under the current rules');
   const before = await d281.page.evaluate(() => JSON.stringify(Object.fromEntries(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)]))));
   let nav = false; d281.page.on('framenavigated', f => { if (f === d281.page.mainFrame()) nav = true });
   const gets = () => calls.filter(c => c.who === '281' && c.m === 'GET').length, g0 = gets();
   await d281.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await d281.page.evaluate(async () => { await acct.syncing }); await d281.page.waitForTimeout(300);
   doc = await adminGet('u6');
   assert.ok(!hasName(doc.blob), 'S6: back on screen, this release removed the name from the account copy');
   assert.equal(doc.blob.leren_a11_marker, 's6-281', 'S6: the rest of the copy is unchanged');
   const after = await d281.page.evaluate(() => JSON.stringify(Object.fromEntries(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)]))));
   assert.equal(after, before, 'S6: nothing changed on this device'); assert.equal(nav, false, 'S6: no reload');
   assert.equal(gets() - g0, 1, 'S6: one read');
   await d281.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await d281.page.waitForTimeout(500);
   assert.equal(gets() - g0, 1, 'S6: no second read within 5 minutes');
   // 264 changes something and syncs: its write meets a newer copy (precondition), it merges and takes the removal
   await d264.page.evaluate(() => localStorage.setItem('leren_a11_extra', 'later-264'));
   s = await sync(d264, 'u6', 'push'); if (s.nav) s = await sync(d264, 'u6', 'push');
   doc = await adminGet('u6');
   assert.ok(!hasName(doc.blob), "S6: after 264's next sync the account copy is still clean");
   assert.equal(doc.blob.leren_a11_extra, 'later-264', "S6: 264's new progress arrived");
   out.push('S6 client scrub: name removed on return to screen (1 read, no reload, no local change); 264 then merged the removal (its own copy of the name ' + (await local(d264, 'leren_learner_name') === null ? 'removed' : 'kept') + ')');
  } else out.push('S6 skipped: firestore.rules already guarded');
  await close(d264); await close(d281);

  // S7 · proposed rules, unit checks
  await setRules(RULES_NEW); await wipe();
  const big = n => { const o = {poly_score: '1'}; let i = 0; while (JSON.stringify(o).length < n) o['leren_pad_' + i++] = 'x'.repeat(1000); return o };
  const t0 = Date.now(); let r = await asUser('u7', 'u7', 'PATCH', JSON.stringify(big(850000))); const bigMs = Date.now() - t0;
  assert.equal(r.status, 200, 'S7: ~850 KB blob without the name is allowed');
  const deny = [['other uid', () => asUser('u7', 'u8', 'PATCH', '{"poly_score":"1"}')],
   ['name first', () => asUser('u7', 'u7', 'PATCH', JSON.stringify({leren_learner_name: NAME_REC, poly_score: '1'}))],
   ['name in the middle', () => asUser('u7', 'u7', 'PATCH', JSON.stringify({poly_score: '1', leren_learner_name: NAME_REC, poly_x: '2'}))],
   ['name with spaces', () => asUser('u7', 'u7', 'PATCH', '{ "poly_score":"1",  "leren_learner_name" : "x"}')],
   ['name at the end of 850 KB', () => asUser('u7', 'u7', 'PATCH', JSON.stringify({...big(850000), leren_learner_name: NAME_REC}))],
   ['900,000 characters', () => asUser('u7', 'u7', 'PATCH', JSON.stringify(big(900001)))]];
  for (const [label, f] of deny) { r = await f(); assert.equal(r.status, 403, 'S7: refused — ' + label + ' (' + r.status + ')') }
  r = await asUser('u7', 'u7', 'PATCH', JSON.stringify({poly_notes: JSON.stringify({leren_learner_name: 'text in a value'}), poly_score: '1'}));
  assert.equal(r.status, 200, 'S7: the same text inside a stored value is not a false positive');
  r = await asUser('u7', 'u7', 'PATCH', JSON.stringify({leren_today_v1: '{"v":1}', poly_score: '1'}));
  assert.equal(r.status, 200, 'S7: leren_today_v1 is still allowed (264 devices that once ran 275 keep syncing)');
  r = await asUser('u7', 'u7', 'DELETE'); assert.equal(r.status, 200, 'S7: own delete allowed');
  out.push(`S7 rule units: 850 KB allowed (${bigMs} ms in the emulator), ${deny.length} refusals, no false positive in a value, today plan allowed, delete allowed`);
  console.log('PASS: A-11 in the Firestore emulator —\n  ' + out.join('\n  '));
 } finally { await cleanup() }
})().catch(e => { console.error(e.stack || e.message || e); process.exit(1) });
