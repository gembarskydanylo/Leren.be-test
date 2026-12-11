// Release 281 · B7: tools/privacy/b7-learner-names.cjs against a LOCAL Firestore emulator with synthetic accounts only.
//  - guards: no target → refused; --prod without a token → refused; --prod cleanup --apply without today's owner approval →
//    refused before any request; a non-local FIRESTORE_EMULATOR_HOST → refused
//  - inventory: exact counts over several pages (name, today plan, both, a name-like text inside a value is NOT a key, an
//    unreadable blob), nothing written, and neither the synthetic name nor any uid appears in stdout/stderr
//  - cleanup (dry run): the same numbers as «would change», no copy touched (updateTime unchanged)
//  - cleanup --apply: only the two keys removed; other keys, `updated` and `v` unchanged; a device writing the copy between
//    the tool's read and write (precondition) is not overwritten: the tool re-reads and keeps that device's new key
//  - inventory afterwards: 0
// SKIP without Java or the emulator jar (CI). Run: node tests/b7-learner-names-tool-emulator.cjs
const path = require('node:path'), cp = require('node:child_process'), assert = require('node:assert/strict'), EMULATOR = require('./lib/firestore-emulator.cjs');
const TOOL = path.join(__dirname, '..', 'tools/privacy/b7-learner-names.cjs');
const found = EMULATOR.find(); if (found.skip) { console.log('SKIP: ' + found.skip); process.exit(0) }
const NAME = 'Synthetic B7 Name', NAME_REC = JSON.stringify({name: NAME, forAI: false}), TODAY = '{"v":1,"date":"2026-11-29","steps":[]}';
const run = (args, env = {}) => new Promise(res => { const p = cp.spawn(process.execPath, [TOOL, ...args], {env: {PATH: process.env.PATH, ...env}}); let out = '', err = '';
 p.stdout.on('data', d => out += d); p.stderr.on('data', d => { err += d; if (env.onErr) env.onErr(String(d)) }); p.on('close', code => res({code, out, err})) });
const runAsync = (args, env, onPaused) => new Promise(res => { const p = cp.spawn(process.execPath, [TOOL, ...args], {env: {PATH: process.env.PATH, ...env}}); let out = '', err = '', fired = false;
 p.stdout.on('data', d => out += d); p.stderr.on('data', async d => { err += d; if (!fired && err.includes('PAUSED')) { fired = true; await onPaused() } }); p.on('close', code => res({code, out, err})) });
(async () => {
 // guards (no emulator needed, no network possible: each exits before its first request)
 let r = await run(['inventory']); assert.equal(r.code, 2); assert.match(r.err, /no target/);
 r = await run(['inventory', '--prod']); assert.equal(r.code, 2); assert.match(r.err, /B7_ACCESS_TOKEN/);
 r = await run(['cleanup', '--apply', '--prod']); assert.equal(r.code, 2); assert.match(r.err, /owner-approval=\d{4}-\d{2}-\d{2}/);
 r = await run(['cleanup', '--apply', '--prod', '--owner-approval=2020-01-01'], {B7_ACCESS_TOKEN: 'x'}); assert.equal(r.code, 2, 'an old approval date is not today'); assert.match(r.err, /owner-approval/);
 r = await run(['inventory'], {FIRESTORE_EMULATOR_HOST: 'firestore.googleapis.com:443'}); assert.equal(r.code, 2); assert.match(r.err, /local address/);
 r = await run(['inventory', '--prod'], {FIRESTORE_EMULATOR_HOST: '127.0.0.1:1'}); assert.equal(r.code, 2); assert.match(r.err, /together/);

 const emu = await EMULATOR.start({jar: found.jar});
 try {
  const blob = o => ({blob: {stringValue: typeof o === 'string' ? o : JSON.stringify(o)}, updated: {integerValue: '1764000000000'}, v: {integerValue: '2'}});
  const seed = {
   'u-clean': {poly_score: '5'},
   'u-name': {poly_score: '7', leren_learner_name: NAME_REC, leren_a: 'x'},
   'u-today': {poly_score: '1', leren_today_v1: TODAY},
   'u-both': {leren_learner_name: NAME_REC, leren_today_v1: TODAY, leren_b: 'y'},
   'u-text': {poly_notes: JSON.stringify({leren_learner_name: 'text in a value, not a key'}), poly_score: '2'},
   'u-bad': 'not json'};
  for (let i = 0; i < 23; i++) seed['u-many-' + i] = i % 3 ? {poly_score: String(i)} : {poly_score: String(i), leren_learner_name: NAME_REC};
  for (const [uid, o] of Object.entries(seed)) await emu.adminPatch('users/' + uid, blob(o));
  const env = {FIRESTORE_EMULATOR_HOST: emu.host}, many = Object.keys(seed).filter(k => k.startsWith('u-many-') && +k.split('-')[2] % 3 === 0).length;
  const times = async () => Object.fromEntries(await Promise.all(Object.keys(seed).map(async u => [u, (await emu.adminGet('users/' + u)).updateTime])));
  const clean = (res, label) => { for (const bad of [NAME, 'Synthetic', 'u-name', 'u-both', 'u-many', 'u-clean']) assert.ok(!(res.out + res.err).includes(bad), label + ': output holds «' + bad + '»') };
  // inventory over pages of 5
  const t0 = await times();
  r = await run(['inventory', '--page-size=5'], env); assert.equal(r.code, 0, r.err); clean(r, 'inventory');
  let s = JSON.parse(r.out);
  assert.equal(s.users, Object.keys(seed).length); assert.equal(s.unreadable, 1);
  assert.equal(s.with.leren_learner_name, 2 + many, 'name count (a text in a value is not a key)'); assert.equal(s.with.leren_today_v1, 2); assert.equal(s.withAny, 3 + many);
  assert.equal(s.target, 'emulator'); assert.deepEqual(await times(), t0, 'inventory wrote nothing');
  // dry run
  r = await run(['cleanup'], env); assert.equal(r.code, 0, r.err); clean(r, 'dry run'); s = JSON.parse(r.out);
  assert.equal(s.mode, 'cleanup-dry-run'); assert.equal(s.wouldChange, 3 + many); assert.equal(s.changed, 0); assert.deepEqual(await times(), t0, 'dry run wrote nothing');
  // apply, with a device writing u-name... between the tool's read and its first write
  const firstAffected = Object.keys(seed).sort().find(u => typeof seed[u] === 'object' && ('leren_learner_name' in seed[u] || 'leren_today_v1' in seed[u]));
  r = await runAsync(['cleanup', '--apply', '--verbose'], {...env, B7_TEST_PAUSE_MS: '1500'}, async () => {
   // the device's write lands before the tool writes the copy it read; the device (264) still holds the name
   await emu.adminPatch('users/' + firstAffected, blob({...seed[firstAffected], leren_from_device: 'new'}));
  });
  assert.equal(r.code, 0, r.err); clean(r, 'apply'); s = JSON.parse(r.out);
  assert.equal(s.mode, 'cleanup-apply'); assert.equal(s.changed, 3 + many); assert.equal(s.busy, 0); assert.equal(s.errors, 0);
  assert.match(r.err, / busy\b| ok\b/); assert.ok(r.err.split('\n').filter(l => / ok$/.test(l)).length === 3 + many, 'one ok line per copy');
  for (const [uid, o] of Object.entries(seed)) {
   const d = await emu.adminGet('users/' + uid), text = d.fields.blob.stringValue;
   assert.equal(d.fields.updated.integerValue, '1764000000000', uid + ': updated unchanged'); assert.equal(d.fields.v.integerValue, '2', uid + ': v unchanged');
   if (typeof o !== 'object') { assert.equal(text, o, uid + ': unreadable blob untouched'); continue }
   const now = JSON.parse(text), want = {...o}; delete want.leren_learner_name; delete want.leren_today_v1; if (uid === firstAffected) want.leren_from_device = 'new';
   assert.deepEqual(now, want, uid + ': only the two keys removed' + (uid === firstAffected ? ", the device's write in between kept" : ''));
  }
  assert.ok(JSON.parse((await emu.adminGet('users/u-text')).fields.blob.stringValue).poly_notes.includes('leren_learner_name'), 'u-text: text in a value untouched');
  r = await run(['inventory'], env); s = JSON.parse(r.out); assert.equal(s.withAny, 0, 'inventory afterwards: 0');
  console.log(`PASS: B7 tool in the Firestore emulator — 6 guards refuse before any request; inventory ${Object.keys(seed).length} copies over pages (name ${2 + many}, today plan 2, value text not counted, 1 unreadable), no name or uid in the output; dry run writes nothing; apply removes only the two keys (${3 + many} copies), keeps updated/v and a device's write between read and write; afterwards 0`);
 } finally { await emu.stop() }
})().catch(e => { console.error(e.stack || e.message || e); process.exit(1) });
