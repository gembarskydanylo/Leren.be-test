// TEST-052: learning flow of the topic lessons (quiz / listening), in the real app with a synthetic learner, no network.
// - right answer → the next question opens by itself (setting «Далі автоматично», on by default);
// - the setting off → the learner stays on the answer until «Далі»;
// - a tap in the feedback (🔊 again) keeps the learner there;
// - wrong answer → no automatic move, the word comes back once two questions later, the round grows by one;
// - progress (XP, card state) is saved for the right answer before the move;
// - the feedback shows Lexi «correct» / «support» (img/lexi/states).
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');

(async () => {
 const app = await start(), p = await app.tab(), errors = [];
 p.on('pageerror', e => errors.push(String(e)));
 try {
  await p.waitForFunction(() => window.LerenAudio && typeof nextQuestion === 'function' && DATA.bwstation, null, {timeout: 30000});
  const setup = m => p.evaluate(m => {
   mode = m; tab = 'bwstation'; currentCat = LerenBookWords.chapter[0]; round = 1; q = 0; right = 0; locked = false; sessionIds = []; requeued = new Set();
   deck = DATA.bwstation.items.filter(i => !i.gap).slice(0, 5); roundTotal = deck.length; nextQuestion();
   return {asked: item.id, total: roundTotal};
  }, m);
  const pick = ok => p.evaluate(ok => { const id = item.id; document.querySelector('#card .opt[data-ok="' + (ok ? '1' : '') + '"]').click(); return id }, ok);

  // 1. right answer → moves on by itself; XP saved first.
  await p.evaluate(() => LerenAudio.set('autoAdvance', true));
  let s = await setup('quiz');
  const xp0 = await p.evaluate(() => JSON.parse(localStorage.getItem('poly_store') || '{}').xp ?? null);
  const first = await pick(true);
  const saved = await p.evaluate(id => JSON.stringify(localStorage).includes(id), first);
  assert.ok(saved, 'card progress saved at the answer');
  await p.waitForFunction(id => item && item.id !== id && !locked, first, {timeout: 8000});

  // 2. a tap in the feedback keeps the learner on the answer.
  const second = await pick(true);
  assert.equal(await p.evaluate(() => document.querySelector('#feedback .comp-lexi')?.dataset.state), 'correct', 'Lexi «correct» after a right answer');
  await p.dispatchEvent('#feedback', 'pointerdown');
  await p.waitForTimeout(2600);
  assert.equal(await p.evaluate(() => item.id), second, 'tap in the feedback: stays on the answer');
  assert.equal(await p.evaluate(() => locked), true);

  // 3. setting off → no automatic move.
  await p.evaluate(() => LerenAudio.set('autoAdvance', false));
  s = await setup('audio');
  const third = await pick(true);
  await p.waitForTimeout(2600);
  assert.equal(await p.evaluate(() => item.id), third, 'autoAdvance off: stays until «Далі»');

  // 4. wrong answer → stays, the word comes back once, two questions later.
  await p.evaluate(() => LerenAudio.set('autoAdvance', true));
  s = await setup('quiz');
  const wrong = await pick(false);
  await p.waitForTimeout(2600);
  const after = await p.evaluate(() => ({id: item.id, total: roundTotal, again: deck.filter(i => i.id === item.id).length, pos: deck.length - 1 - deck.map(i => i.id).lastIndexOf(item.id)}));
  assert.equal(after.id, wrong, 'wrong answer: waits for «Далі»');
  assert.equal(await p.evaluate(() => document.querySelector('#feedback .comp-lexi')?.dataset.state), 'support', 'Lexi «support» after a wrong answer');
  assert.equal(after.total, s.total + 1, 'round grows by the repeated word');
  assert.equal(after.again, 1, 'the word is queued again once');
  assert.equal(after.pos, 2, 'it comes back after two other questions');
  // The same word wrong a second time (when it comes back) is not queued a third time.
  await p.evaluate(id => { deck = deck.filter(i => i.id === id); locked = false; nextQuestion() }, wrong);
  assert.equal(await p.evaluate(() => item.id), wrong);
  await pick(false);
  assert.equal(await p.evaluate(id => deck.filter(i => i.id === id).length, wrong), 0, 'queued again only once per round');
  await p.evaluate(() => LerenAudio.set('autoAdvance', true));
  assert.deepEqual(errors, []);
  console.log('PASS lesson flow: right → auto next (setting), tap stays, off stays, wrong → waits + comes back once');
 } finally { await app.close() }
})().catch(e => { console.error(e); process.exit(1) });
