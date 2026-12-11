#!/usr/bin/env node
// B7 (audit 279) · learner names left in account copies (users/{uid}.blob) by the 264 code after the 275 rollback.
// Procedure and decisions: docs/privacy/B7-FIRESTORE-REMEDIATION-PLAN.md. NOTHING here has been run against the real
// project; every run against it needs the owner's separate written consent.
//
//   node tools/privacy/b7-learner-names.cjs inventory            read-only: numbers only
//   node tools/privacy/b7-learner-names.cjs cleanup              dry run (default): what WOULD change, numbers only, no write
//   node tools/privacy/b7-learner-names.cjs cleanup --apply      removes the two device-only keys (see KEYS) from blob
//
// Target:
//   FIRESTORE_EMULATOR_HOST=127.0.0.1:8080   a local emulator (tests: tests/b7-learner-names-tool-emulator.cjs)
//   --prod  + B7_ACCESS_TOKEN                the real project; the token comes from `gcloud auth print-access-token` of an
//                                            account with Firestore access (never a key file in the repo, never printed)
//   --prod cleanup --apply                   also needs --owner-approval=YYYY-MM-DD (today, UTC): the date of the owner's consent
//
// What it never does: print, store or return a value of any key; read anything but users/*; touch any key but KEYS; change
// updated / v; write without a precondition (updateTime of the copy it just read — a write from a device in between makes
// it re-read and try once more, else it skips that copy and counts it as «busy»).
// Output: one JSON object on stdout (counts, a histogram of days, no uid). --verbose adds per-copy lines with a uid hash
// salted by a random value that is never stored (lines of one run can be told apart, nothing can be traced back).
'use strict';
const crypto = require('node:crypto');
const KEYS = ['leren_learner_name', 'leren_today_v1']; // device-only since 278 (app.js SYNC_SKIP)
const ROLLBACK_264 = Date.parse('2026-11-28T21:03:00Z'), HOTFIX_278 = Date.parse('2026-12-01T21:29:00Z');
const args = process.argv.slice(2), flag = f => args.includes(f), opt = (n, d) => { const a = args.find(x => x.startsWith(n + '=')); return a ? a.slice(n.length + 1) : d };
const mode = args.find(a => !a.startsWith('--')) || '', apply = flag('--apply'), prod = flag('--prod'), verbose = flag('--verbose');
const project = opt('--project', 'leren-be'), pageSize = Math.min(300, Math.max(1, Number(opt('--page-size', 200)) || 200)), pauseMs = Math.max(0, Number(opt('--pause-ms', 200)) || 0), limit = Number(opt('--limit', 0)) || Infinity;
const fail = (msg, code = 2) => { process.stderr.write('b7: ' + msg + '\n'); process.exit(code) };
if (!['inventory', 'cleanup'].includes(mode)) fail('usage: inventory | cleanup [--apply]  (see the header of this file)');
if (apply && mode !== 'cleanup') fail('--apply is only for cleanup');
const emulator = process.env.FIRESTORE_EMULATOR_HOST || '';
if (emulator && prod) fail('FIRESTORE_EMULATOR_HOST and --prod together: refusing (which one did you mean?)');
if (!emulator && !prod) fail('no target: set FIRESTORE_EMULATOR_HOST for a local emulator, or pass --prod (owner consent needed)');
if (emulator && !/^(127\.0\.0\.1|localhost|\[::1\]):\d+$/.test(emulator)) fail('FIRESTORE_EMULATOR_HOST must be a local address');
if (prod && apply) { const day = new Date().toISOString().slice(0, 10); if (opt('--owner-approval', '') !== day) fail('--prod cleanup --apply needs --owner-approval=' + day + ' (the date of the owner\'s written consent, today UTC)') }
const token = emulator ? 'owner' : process.env.B7_ACCESS_TOKEN || '';
if (!token) fail('--prod needs B7_ACCESS_TOKEN (gcloud auth print-access-token); it is never printed');
const api = (emulator ? 'http://' + emulator : 'https://firestore.googleapis.com') + '/v1/', base = api + 'projects/' + encodeURIComponent(project) + '/databases/(default)/documents';
const headers = {Authorization: 'Bearer ' + token, 'content-type': 'application/json'};
const salt = crypto.randomBytes(16), tag = uid => crypto.createHmac('sha256', salt).update(uid).digest('hex').slice(0, 12);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const note = line => { if (verbose) process.stderr.write(line + '\n') };
async function call(url, opts = {}, tries = 4) {
 for (let i = 0; ; i++) {
  let r; try { r = await fetch(url, {...opts, headers}) } catch (e) { if (i >= tries) throw Error('network: ' + e.message); await sleep(500 * 2 ** i); continue }
  if ((r.status === 429 || r.status >= 500) && i < tries) { await sleep(500 * 2 ** i); continue }
  return r;
 }
}
const day = t => (t || '').slice(0, 10) || 'unknown';
// Only key names are looked at; the parsed object is dropped right after. Text inside a value is never a key.
function inspect(doc) {
 const text = doc.fields?.blob?.stringValue; let o; try { o = JSON.parse(text) } catch { return {bad: true} }
 if (!o || typeof o !== 'object' || Array.isArray(o)) return {bad: true};
 const has = KEYS.filter(k => Object.prototype.hasOwnProperty.call(o, k)); if (!has.length) return {has};
 for (const k of has) delete o[k];
 return {has, next: JSON.stringify(o), removed: text.length - JSON.stringify(o).length};
}
async function* users() {
 let token = '';
 do {
  const q = new URLSearchParams({pageSize: String(pageSize)}); q.append('mask.fieldPaths', 'blob'); if (token) q.set('pageToken', token);
  const r = await call(base + '/users?' + q); if (!r.ok) fail('list users: HTTP ' + r.status, 3);
  const page = await r.json(); for (const d of page.documents || []) yield d; token = page.nextPageToken || '';
 } while (token);
}
async function readOne(name) { const r = await call(api + name + '?mask.fieldPaths=blob'); return r.ok ? r.json() : null }
async function writeBlob(doc, next) { // documents:commit honours the updateTime precondition (also in the emulator)
 const r = await call(base + ':commit', {method: 'POST', body: JSON.stringify({writes: [{update: {name: doc.name, fields: {blob: {stringValue: next}}}, updateMask: {fieldPaths: ['blob']}, currentDocument: {updateTime: doc.updateTime}}]})}, 2);
 if (r.ok) return 'ok'; const e = await r.json().catch(() => ({})); return e.error?.status === 'FAILED_PRECONDITION' || r.status === 409 ? 'busy' : 'error ' + r.status;
}
(async () => {
 const s = {mode: apply ? 'cleanup-apply' : mode === 'cleanup' ? 'cleanup-dry-run' : 'inventory', target: emulator ? 'emulator' : 'production', project, at: new Date().toISOString(),
  users: 0, unreadable: 0, with: Object.fromEntries(KEYS.map(k => [k, 0])), withAny: 0, writtenAfter278: 0, writtenInRollbackWindow: 0, byDay: {}, bytesToRemove: 0};
 if (mode === 'cleanup') Object.assign(s, {wouldChange: 0, changed: 0, busy: 0, errors: 0, tooLarge: 0});
 for await (const doc of users()) {
  s.users++; const r = inspect(doc), id = doc.name.split('/').pop();
  if (r.bad) { s.unreadable++; continue } if (!r.has.length) continue;
  s.withAny++; r.has.forEach(k => s.with[k]++); s.bytesToRemove += r.removed;
  const t = Date.parse(doc.updateTime); if (t > HOTFIX_278) s.writtenAfter278++; else if (t >= ROLLBACK_264) s.writtenInRollbackWindow++;
  s.byDay[day(doc.updateTime)] = (s.byDay[day(doc.updateTime)] || 0) + 1;
  if (mode !== 'cleanup') continue;
  if (r.next.length >= 900000) { s.tooLarge++; continue }
  s.wouldChange++; if (!apply || s.changed + s.busy + s.errors >= limit) { note(tag(id) + ' would-change ' + r.has.length); continue }
  if (emulator && process.env.B7_TEST_PAUSE_MS && s.changed + s.busy + s.errors === 0) { process.stderr.write('PAUSED\n'); await sleep(Number(process.env.B7_TEST_PAUSE_MS)) } // tests only
  let res = await writeBlob(doc, r.next);
  if (res === 'busy') { const fresh = await readOne(doc.name); const again = fresh && inspect(fresh); res = !fresh ? 'gone' : again.bad || !again.has.length ? 'clean' : await writeBlob(fresh, again.next) }
  if (res === 'ok' || res === 'clean' || res === 'gone') s.changed += res === 'ok' ? 1 : 0; else if (res === 'busy') s.busy++; else s.errors++;
  note(tag(id) + ' ' + res); if ((s.changed + s.busy + s.errors) % 50 === 0) await sleep(pauseMs);
 }
 s.byDay = Object.fromEntries(Object.entries(s.byDay).sort());
 process.stdout.write(JSON.stringify(s, null, 1) + '\n');
 if (s.errors) process.exit(1);
})().catch(e => fail(e.message, 3));
