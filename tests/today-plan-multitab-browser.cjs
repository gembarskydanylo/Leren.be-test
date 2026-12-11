// Release 281 · B1 stress (audit 279): today's plan (leren_today_v1) written by several real tabs at the same moments.
//  1 three tabs finish three different steps at once, many rounds: every step stays done, nothing is paid twice
//  2 two tabs finish the SAME step at once: it is paid once and counted once in the day's summary
//  3 a finish that was rolled back (refused commit: app.js progressTx puts the stored plan back, then G.forget) is never
//    brought back by this tab's repair when another tab writes the plan afterwards
//  4 «Continue learning» (extend) in one tab while another finishes a step: both the new steps and the finished one stay
//  5 a new day: yesterday's plan is not today's, a step of yesterday is never repaired into today's plan
// Chromium, localhost, synthetic learner, no network, no Service Worker.
const assert = require('node:assert/strict'), {start} = require('./lib/local-app.cjs');
const ROUNDS = +(process.env.ROUNDS || 20);
const steps = n => Array.from({length: n}, (_, i) => ({id: 's' + i, kind: 'lesson'}));
(async () => {
 const s = await start(), [a, b, c] = [await s.tab(), await s.tab(), await s.tab()];
 const plan = p => p.evaluate(() => LerenGuided.today(localStorage));
 const begin = n => a.evaluate(st => LerenGuided.start(localStorage, {steps: st, course: 'nl'}), steps(n)).then(() => a.waitForTimeout(40));
 const finish = (p, id, gain = 25) => p.evaluate(([id, gain]) => { const G = LerenGuided, st = G.today(localStorage); return G.complete(localStorage, st, id, {correct: 5, total: 5, gain}) }, [id, gain]);
 // 1
 let lost = 0, doubled = 0;
 for (let r = 0; r < ROUNDS; r++) {
  await begin(4);
  await Promise.all([finish(a, 's0'), finish(b, 's1'), finish(c, 's2')]); await a.waitForTimeout(80);
  const st = await plan(c), paid = st.paid;
  if (!['s0', 's1', 's2'].every(id => paid.includes(id) && st.steps.find(x => x.id === id).done)) lost++;
  if (paid.length !== new Set(paid).size) doubled++;
 }
 assert.equal(lost, 0, `three tabs, three steps at once: a step was lost in ${lost} of ${ROUNDS} rounds`);
 assert.equal(doubled, 0, 'no step id is paid twice');
 // 2
 let twice = 0;
 for (let r = 0; r < ROUNDS; r++) {
  await begin(3);
  const res = await Promise.all([finish(a, 's1', 25), finish(b, 's1', 25)]); await a.waitForTimeout(80);
  const sum = await a.evaluate(() => LerenGuided.summary(LerenGuided.today(localStorage))), st = await plan(a);
  if (sum.steps !== 1 || sum.gain !== 25 || st.paid.filter(id => id === 's1').length !== 1) twice++;
  assert.ok(res.some(Boolean), 'at least one tab marks the step');
 }
 assert.equal(twice, 0, `the same step finished in two tabs counted more than once in ${twice} of ${ROUNDS} rounds`);
 // 3 · rollback in A, then B writes: A must not repair the rolled-back step
 await begin(3);
 await a.evaluate(() => { const G = LerenGuided, before = localStorage.getItem(G.TODAY_KEY), st = G.today(localStorage);
  if (!G.complete(localStorage, st, 's0', {correct: 1, total: 5, gain: 0})) throw Error('complete failed');
  localStorage.setItem(G.TODAY_KEY, before); G.forget() }); // what progressTx.restore + finishCommit do after a refused write
 await finish(b, 's1'); await a.waitForTimeout(200);
 const rb = await plan(c);
 assert.ok(!rb.paid.includes('s0') && !rb.steps[0].done, 'a rolled-back step stays open after other tabs write');
 assert.ok(rb.paid.includes('s1'), "B's step is kept");
 // 4 · extend in A while B finishes
 for (let r = 0; r < 5; r++) {
  await begin(2);
  await finish(a, 's0'); await a.waitForTimeout(40);
  await Promise.all([a.evaluate(() => { const G = LerenGuided; G.extend(localStorage, G.today(localStorage), [{kind: 'lesson', min: 6}, {kind: 'practice', min: 2}]) }), finish(b, 's1')]);
  await a.waitForTimeout(120);
  const st = await plan(c);
  assert.ok(st.paid.includes('s0') && st.paid.includes('s1'), 'round ' + r + ': both finished steps kept: ' + st.paid.join(','));
  assert.equal(st.steps.length, 4, 'round ' + r + ': the added steps are kept (' + st.steps.map(x => x.id).join(',') + ')');
 }
 // 5 · a new day
 const day5 = await a.evaluate(() => { const G = LerenGuided, y = new Date(Date.now() - 864e5);
  const old = G.start(localStorage, {steps: [{id: 'y0', kind: 'lesson'}], course: 'nl', now: y}); G.complete(localStorage, old, 'y0', {correct: 5, total: 5, gain: 25});
  const stale = G.today(localStorage); // yesterday's plan is not today's
  const fresh = G.start(localStorage, {steps: [{id: 'y0', kind: 'lesson'}, {id: 't1', kind: 'lesson'}], course: 'nl'});
  localStorage.setItem('poke', String(Date.now())); G.repair(localStorage);
  const t = G.today(localStorage); return {stale, paid: t.paid, date: t.date, today: G.day()} });
 assert.equal(day5.stale, null, "yesterday's plan is not shown as today's");
 assert.deepEqual(day5.paid, [], "a step finished yesterday is not repaired into today's plan");
 assert.equal(day5.date, day5.today);
 await s.close();
 console.log(`PASS: today's plan in 3 tabs — ${ROUNDS} rounds of 3 steps at once (none lost), same step twice = once, rollback stays rolled back, extend + finish keep both, new day clean`);
})().catch(e => { console.error(e.message || e); process.exit(1) });
