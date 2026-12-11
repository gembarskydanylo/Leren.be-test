// Release 281 · A-05 (audit 279). «✓ Застосунок оновлено до версії [object Object]»: 279 read leren_upd_done with lsGet
// (JSON) and glued any value into the toast. A damaged value must never reach the screen as [object Object] / NaN / null /
// true; what the «Update» button writes ("1" or a version number) shows the toast with the version that is running now
// (after the reload that is the truth; the stored number was only the version the old page expected).
// This was also why tests/v3/suite/engine-stress-043 failed once under load (B9): on a slow machine the toast was still
// visible when that test read the screen. Fails on 279; Chromium, localhost, synthetic learner.
const assert = require('node:assert/strict'), {start} = require('./lib/local-app.cjs');
const BAD = /\[object Object\]|\bNaN\b|\bnull\b|\bundefined\b|\btrue\b/;
(async () => {
 const results = [];
 for (const [label, stored, toastExpected] of [['object', '{"__proto__":{"x":1}}', false], ['array', '[1,2]', false], ['NaN', 'NaN', false], ['true', 'true', false], ['number', '7', false],
  ['button "1"', '"1"', true], ['button "280"', '"280"', true]]) {
  const s = await start({leren_upd_done: stored}), p = await s.tab(), running = await p.evaluate(() => RELEASE_VERSION);
  const text = await p.waitForFunction(() => { const t = document.getElementById('toast'); return t && t.textContent.trim() ? t.textContent : null }, null, {timeout: 2500}).then(h => h.jsonValue()).catch(() => '');
  const left = await p.evaluate(() => localStorage.getItem('leren_upd_done'));
  await s.close();
  results.push(`${label}: "${text || '(no toast)'}"`);
  assert.ok(!BAD.test(text), `${label}: toast shows "${text}"`);
  if (toastExpected) assert.ok(text.includes(running), `${label}: the toast names the running version ${running}: "${text}"`);
  else assert.ok(!/версі/.test(text), `${label}: a damaged value shows no update toast: "${text}"`);
  assert.ok(left === '""' || left === null, `${label}: the key is cleared (${left})`);
 }
 console.log('PASS: update toast — ' + results.join(' | '));
})().catch(e => { console.error(e.message || e); process.exit(1) });
