// Release 281 · A-01 stress (audit 279). Four real tabs of one browser grant points at the same moments, many times:
// unkeyed gains (games, free practice) and keyed grants (route lessons, weekly bonus). The same result in several tabs
// (one grant only) is checked one level up, where the app decides to grant: Codex test 11 and multitab-browser. Checks: no point lost, no grant counted twice, the total survives a reload of every tab, a refused write
// grants nothing and later gains still count, a closed tab's part is reused (the ledger does not grow per page load),
// and the ledger with tab parts merges to the same total with the merge code of 264 and 279 (other devices, old apps).
// Chromium, localhost, synthetic learner, no network, no Service Worker.
const assert = require('node:assert/strict'), path = require('node:path'), vm = require('node:vm'), {execSync} = require('node:child_process');
const {start, root} = require('./lib/local-app.cjs');
const ROUNDS = +(process.env.ROUNDS || 25);
(async () => {
 const s = await start(), tabs = [];
 for (let i = 0; i < 4; i++) tabs.push(await s.tab());
 await tabs[0].waitForTimeout(300); // Web Lock claims
 const ledger = p => p.evaluate(() => JSON.parse(localStorage.getItem('leren_xp_v2')));
 const total = p => p.evaluate(() => LerenMerge.xpTotal(JSON.parse(localStorage.getItem('leren_xp_v2'))));
 const parts = await Promise.all(tabs.map(p => p.evaluate(() => xpPart)));
 assert.equal(new Set(parts).size, 4, 'four open tabs hold four different ledger parts: ' + parts.join(', '));
 const t0 = await total(tabs[0]); let expected = 0;
 // 1 · unkeyed + keyed grants, all tabs at once
 for (let r = 0; r < ROUNDS; r++) {
  const res = await Promise.all(tabs.map((p, i) => p.evaluate(([r, i]) => [addXP(3 + i), addXP(10, 'stress:' + r + ':' + i)], [r, i])));
  for (const [i, [free, keyed]] of res.entries()) { assert.ok(free && keyed, 'every write accepted'); expected += 3 + i + 10 }
 }
 await tabs[0].waitForTimeout(300);
 for (const p of tabs) assert.equal(await total(p), t0 + expected, 'every tab sees every point once (ledger base ' + (await ledger(p)).base + ')');
 // 2 · reload every tab: nothing lost, nothing added
 for (const p of tabs) { await p.reload(); await p.waitForFunction(() => typeof addXP === 'function') }
 await tabs[0].waitForTimeout(300);
 assert.equal(await total(tabs[0]), t0 + expected, 'after reloading all tabs');
 assert.equal(await tabs[2].evaluate(() => score), t0 + expected, 'the score on screen equals the ledger');
 // 3 · a refused write in one tab while the others keep earning: the refused gain is not counted, later gains are
 const refused = await tabs[1].evaluate(() => { const set = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === 'leren_xp_v2') { Storage.prototype.setItem = set; throw new DOMException('full', 'QuotaExceededError') } return set.call(this, k, v) }; return addXP(50) });
 assert.equal(refused, false, 'a refused write reports failure');
 const after = await Promise.all(tabs.map(p => p.evaluate(() => addXP(2))));
 assert.deepEqual(after, [true, true, true, true]); expected += 8;
 await tabs[0].waitForTimeout(300);
 assert.equal(await total(tabs[3]), t0 + expected, 'the refused 50 points are not counted, the next gains are');
 // 4 · close two tabs, open two new ones: their parts are reused, the ledger does not grow per page load
 const before = Object.keys((await ledger(tabs[0])).d).length;
 await tabs[2].close(); await tabs[3].close(); tabs.length = 2;
 tabs.push(await s.tab(), await s.tab()); await tabs[0].waitForTimeout(300);
 await Promise.all(tabs.map((p, i) => p.evaluate(i => addXP(1 + i), i))); expected += 1 + 2 + 3 + 4;
 await tabs[0].waitForTimeout(300);
 const L = await ledger(tabs[0]);
 assert.ok(Object.keys(L.d).length <= Math.max(before, 4), 'no new ledger parts for reopened tabs: ' + Object.keys(L.d).join(', '));
 assert.equal(await total(tabs[0]), t0 + expected, 'after closing and reopening tabs');
 await s.close();
 // 5 · old apps and other devices: the ledger with tab parts merged with another device's ledger by the merge code of
 // 264 and 279 (git history) and of this tree gives the same total, and merging again changes nothing.
 const other = {v: 2, base: 0, g: {'stress:0:0': 10, 'other:1': 40}, d: {dother: {'2026-12-01': 15}}};
 const want = t0 + expected + 40 + 15, checked = [];
 for (const [label, rev] of [['264', '1312d866'], ['279', '1970e5aa'], ['281', null]]) {
  let src; try { src = rev ? execSync(`git -C "${root}" show ${rev}:modules/sync/merge.js`, {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']}) : require('node:fs').readFileSync(path.join(root, 'modules/sync/merge.js'), 'utf8') } catch { continue }
  const c = {globalThis: {}}; c.globalThis = c; vm.createContext(c); vm.runInContext(src, c); const M = c.LerenMerge;
  const m = M.xpMerge(L, other);
  assert.equal(M.xpTotal(m), want, label + ': merged total'); assert.equal(M.xpTotal(M.xpMerge(m, L)), want, label + ': merging again is idempotent');
  checked.push(label);
 }
 console.log(`PASS: XP in 4 tabs — ${ROUNDS} rounds of unkeyed + keyed grants at once: ${expected} XP, none lost or doubled; reload, refused write, reused parts (${Object.keys(L.d).length} parts); merge with ${checked.join('/')} code`);
})().catch(e => { console.error(e.message || e); process.exit(1) });
