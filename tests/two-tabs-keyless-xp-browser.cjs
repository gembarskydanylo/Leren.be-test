// Audit 279 · A-01 (Codex keyless-XP finding, confirmed in a real browser). Two open tabs of one browser call addXP(n)
// without a key at the same moment (games, free practice). Both add to the same device-day bucket of leren_xp_v2 and
// the merge keeps the larger bucket, so one gain is lost. Every point earned must be kept.
// Fails on 279 (≈ 8 of 20 rounds lose points); passes since release 281 (per-tab XP parts, app.js claimXpPart / xpMine).
const assert = require('node:assert/strict'), {start} = require('./lib/local-app.cjs');
const ROUNDS = +(process.env.ROUNDS || 20);
(async () => {
 const s = await start(), a = await s.tab(), b = await s.tab();
 const total = p => p.evaluate(() => LerenMerge.xpTotal(JSON.parse(localStorage.getItem('leren_xp_v2'))));
 const t0 = await total(a); let lostRounds = 0;
 for (let i = 0; i < ROUNDS; i++) { const before = await total(a);
  await Promise.all([a.evaluate(() => addXP(10)), b.evaluate(() => addXP(15))]); await a.waitForTimeout(60);
  if ((await total(a)) - before !== 25) lostRounds++ }
 await a.reload(); await a.waitForFunction(() => typeof addXP === 'function');
 const gain = (await total(a)) - t0, shown = await a.evaluate(() => score);
 await s.close();
 assert.equal(gain, ROUNDS * 25, `two tabs, ${ROUNDS} rounds of +10/+15 without a key: stored ${gain} of ${ROUNDS * 25} XP, ${lostRounds} rounds lost points`);
 console.log(`PASS: two tabs keep every keyless gain — ${gain} XP over ${ROUNDS} rounds, score ${shown}`);
})().catch(e => { console.error(e.message || e); process.exit(1) });
