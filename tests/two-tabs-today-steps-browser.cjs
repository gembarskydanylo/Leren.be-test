// Audit 279 · B1 (confirmed in a real browser). Two open tabs finish two different steps of today's plan at the same
// moment. LerenGuided.complete saves the whole leren_today_v1 object, the last write wins, and one step loses its
// "paid" mark. Both steps must stay done.
// Fails on 279 (≈ 19 of 20 rounds lose a step); passes since release 281 (modules/guided/core.js absorb / repair).
const assert = require('node:assert/strict'), {start} = require('./lib/local-app.cjs');
const ROUNDS = +(process.env.ROUNDS || 20);
(async () => {
 const s = await start(), a = await s.tab(), b = await s.tab(); let lost = 0;
 for (let i = 0; i < ROUNDS; i++) {
  await a.evaluate(() => LerenGuided.start(localStorage, {steps: [{id: 's1', kind: 'lesson'}, {id: 's2', kind: 'lesson'}, {id: 's3', kind: 'lesson'}], course: 'nl'}));
  await a.waitForTimeout(40);
  await Promise.all([a.evaluate(() => { const G = LerenGuided; return G.complete(localStorage, G.today(localStorage), 's1', {correct: 5, total: 5, gain: 25}) }),
   b.evaluate(() => { const G = LerenGuided; return G.complete(localStorage, G.today(localStorage), 's2', {correct: 5, total: 5, gain: 25}) })]);
  await a.waitForTimeout(60);
  const paid = await a.evaluate(() => LerenGuided.today(localStorage)?.paid || []);
  if (!(paid.includes('s1') && paid.includes('s2'))) lost++ }
 await s.close();
 assert.equal(lost, 0, `two tabs finishing different steps at once: a step was lost in ${lost} of ${ROUNDS} rounds`);
 console.log(`PASS: today's plan keeps both steps in ${ROUNDS} of ${ROUNDS} rounds`);
})().catch(e => { console.error(e.message || e); process.exit(1) });
