// LerenBe 285 · fixes from the full site check of 05.12.2026 (lerenbe.com 284):
// 1. a lesson below the pass mark (60 %: 3 of 5 in «Перевір») is not counted: no completed lesson, today's step stays open,
//    an honest «Урок ще не зараховано» screen with «Пройти урок ще раз»; 3 of 5 passes as before;
// 2. «Ще → Вільна практика: усі теми» never reopens the clock, it opens the topic catalog;
// 3. «Вивчено слів» counts a word answered right in «Почуй» and «Перевір» (2 in a row);
// 4. «Мій день»: the rule's example is not the answer of a task; 5. no near-synonym distractors in topic tests
//    («Hoe spel je je naam?»), no «?»?»; 6. the tab bar hides inside a game; 7. lesson distractors of the same kind;
// 8. dictation says «Правильна відповідь:»; one h1; meta description on «ти»; /favicon.ico; points named «бали», not XP.
// Browser: Playwright Chromium, emulated 390×844 — not a physical phone. Run: node tests/full-site-285.cjs
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');

(async () => {
 // ---- static
 const app = read('app.js'), html = read('index.html');
 const ctx = vm.createContext({console}); vm.runInContext(read('modules/learning-path/core.js'), ctx);
 assert.equal(ctx.LerenLearningPath.PASS, .6, 'pass mark 60 %');
 assert(/Om negen uur werk ik\./.test(app) && !/mdRule:"[^"]*Om zeven uur sta ik op/.test(app), '«Мій день»: the rule example is not a task answer');
 assert(/correctIs:"Правильна відповідь:"/.test(app), 'dictation: «Правильна відповідь:»');
 assert((html.match(/<h1\b/g) || []).length === 1 && /<h1 id="appTitle">Lerenbe\.com<span class="sr-only" lang="uk"> — нідерландська для українців у Бельгії<\/span><\/h1>/.test(html), 'one h1 with the key phrase');
 assert(!/вивчайте/.test(html.slice(0, html.indexOf('</head>'))), 'meta texts address the learner as «ти»');
 assert(fs.existsSync(path.join(root, 'favicon.ico')) && fs.readFileSync(path.join(root, 'favicon.ico')).readUInt16LE(2) === 1, '/favicon.ico is an icon file');
 assert(!/' XP'/.test(read('modules/word-builder/game.js') + read('modules/today/ui.js')) && !/xp:'XP'/.test(read('modules/focus-lesson/ui.js')) || /pts\(/.test(read('modules/focus-lesson/ui.js')), 'points are «бали»');
 assert(/data-gplay="game"/.test(read('modules/today/style.css')), 'tab bar hidden inside a game');
 console.log('PASS: 285 static — pass mark, «Мій день» example, dictation label, one h1, «ти», favicon.ico, «бали», game tab bar');

 // ---- topic tests (same assembly as the app)
 {
  const script = require(__dirname + '/lib/app-source.cjs')().match(/<script>([\s\S]*?)<\/script>/)[1];
  const c = vm.createContext({assert, console, shuffle: a => a});
  vm.runInContext(read('modules/test-library/ui.js'), c);
  vm.runInContext(read('modules/sync/merge.js') + '\n' + read('course-curriculum.js') + '\n' + script.slice(0, script.indexOf('function validStored')), c);
  const a = script.indexOf('const DIPH_UI = '), b = script.indexOf('LerenCurriculum.assessments(TOETS,DATA);') + 40;
  vm.runInContext(script.slice(a, b), c);
  const qs = vm.runInContext('TOETS.flatMap(t=>t.questions)', c);
  const spell = qs.find(q => /spel je je naam/.test(q.q?.uk || ''));
  assert(spell, 'the «Hoe spel je je naam?» question exists');
  assert(!spell.opts.some((o, i) => i !== spell.ok && /по літерах/.test(o.uk || o)), 'no second «…по літерах?» answer');
  assert.equal(qs.filter(q => /[?؟]»[?؟]/.test((q.q?.uk || '') + (q.q?.ar || ''))).length, 0, 'no «?»?»');
  const counts = vm.runInContext('TOETS.filter(t=>t.chapter).map(t=>t.questions.length)', c);
  assert(counts.every(n => n >= 7), 'topic tests keep their questions');
  console.log('PASS: 285 topic tests — no near-synonym answers, no «?»?», ' + counts.length + ' topic tests keep their questions');
 }

 // ---- browser
 const {start} = require('./lib/local-app.cjs');
 const env = await start();
 try {
  const page = await env.tab(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // Drives the open lesson through its three steps; `rule(i)` says whether answer i of «Перевір» is right.
  // functions cannot cross into the page: pass the rule as a string and rebuild it there
  const play = async rule => page.evaluate(async rule => {
   const check = new Function('i', 'return (' + rule + ')(i)');
   const W = ms => new Promise(r => setTimeout(r, ms)), m = learningPath.model, root = document.querySelector('#learningPath');
   const opts = () => [...root.querySelectorAll('.lp-options button')].filter(b => b.offsetParent !== null);
   const shapes = [];let checked = 0;
   for (let k = 0; k < 80; k++) {
    await W(80);
    const s = m.state.session;if (!s) break;
    if (root.querySelector('[data-lesson-result]') || /Урок пройдено|Заняття завершено|Крок \d+ з \d+ готово/.test(root.textContent)) break;
    const next = [...root.querySelectorAll('button')].find(b => b.offsetParent !== null && /^(Наступне завдання|Зрозуміло, далі)$|^Наступний крок/.test(b.textContent.trim()));
    if (opts().length && !root.querySelector('.lp-feedback, .fl-feedback, [role=status].lp-correct, .lp-wrong')) {
     const w = m.current(), want = s.phase === 1 ? w.uk : w.nl, o = opts();
     const shape = v => {const x = String(v).trim(), n = x.split(/\s+/).length;return /[.?!]$/.test(x) || n > 3 ? 's' : n > 1 ? 'p' : 'w'};
     shapes.push(o.filter(b => shape(b.textContent.trim()) === shape(want)).length);
     const right = s.phase === 1 ? true : check(checked++);
     (right ? o.find(b => b.textContent.trim() === want) : o.find(b => b.textContent.trim() !== want)).click();continue;
    }
    if (next) {next.click();continue}
   }
   await W(400);
   return {failed: !!root.querySelector('[data-lesson-result="failed"]'), text: root.textContent.replace(/\s+/g, ' '), shapes, completed: {...m.state.completed}, session: m.state.session && {lesson: m.state.session.lesson, phase: m.state.session.phase, index: m.state.session.index}};
  }, rule);
  const first = await page.evaluate(() => {const m = learningPath.model, l = m.recommended();m.begin(l.id);learningPath.open();return l.id});
  await page.evaluate(() => {setView('path');learningPath.home()});
  await page.evaluate(id => {const m = learningPath.model;if (m.state.session?.lesson !== id) m.begin(id)}, first);
  // open the lesson screen itself
  await page.evaluate(() => {const b = [...document.querySelectorAll('#learningPath button')].find(x => /Почати навчання|Продовжити/.test(x.textContent));b && b.click()});
  await page.waitForFunction(() => document.querySelector('#learningPath')?.dataset.screen === 'lesson', null, {timeout: 15000});
  const r1 = await play('i=>i===0'); // 1 of 5 right in «Перевір»
  if (process.env.SHOTS) await page.screenshot({path: path.join(process.env.SHOTS, 'full-site-285-failed.png')});
  assert(r1.failed, '1 of 5: the «not passed» screen (' + r1.text.slice(0, 200) + ')');
  assert(/Урок ще не зараховано/.test(r1.text) && /Пройти урок ще раз/.test(r1.text) && /щонайменше 3 з 5/.test(r1.text), '1 of 5: honest texts');
  assert(!/Урок пройдено|Чудова робота|До наступного уроку/.test(r1.text), '1 of 5: no success wording');
  assert(!Object.hasOwn(r1.completed, first), '1 of 5: the lesson is not completed');
  assert.equal(await page.evaluate(() => learningPath.model.recommended()?.id), first, '1 of 5: the same lesson stays next');
  assert(r1.shapes.every(n => n >= 3), 'lesson distractors: at least 3 of 4 answers look like the right one (' + r1.shapes + ')');
  // «Пройти урок ще раз» → the same lesson from its first step; then 3 of 5 passes
  await page.evaluate(() => [...document.querySelectorAll('#learningPath button')].find(b => b.dataset.action === 'retry-lesson').click());
  await page.waitForFunction(id => learningPath.model.state.session?.lesson === id && learningPath.model.state.session.phase === 0, first, {timeout: 10000});
  if (await page.evaluate(() => document.querySelector('#learningPath')?.dataset.screen !== 'lesson')) await page.evaluate(() => {const b = [...document.querySelectorAll('#learningPath button')].find(x => /Почати|Продовжити|Далі/.test(x.textContent));b && b.click()});
  const r2 = await play('i=>i<3'); // 3 of 5
  assert(!r2.failed && Object.hasOwn(r2.completed, first), '3 of 5: the lesson is passed and completed');
  // «Вивчено слів»: right in «Почуй» and «Перевір» = learned
  const learned = await page.evaluate(() => learnedCount());
  assert(learned >= 3, '«Вивчено слів» counts the words right in both steps (' + learned + ')');
  console.log('PASS: 285 browser — 1/5 not counted («Урок ще не зараховано», same lesson next), retry, 3/5 passes, learned words ' + learned + ', distractors of the same kind');

  // «Вільна практика» after «Годинник» opens the topic catalog, not the clock
  await page.evaluate(() => {learningPath.home();openClock()}); // leave the finished lesson (focus mode) first
  await page.waitForTimeout(400);
  await page.evaluate(() => {openFree(false)});
  await page.waitForTimeout(500);
  const free = await page.evaluate(() => ({tab, sheet: !document.getElementById('topicsSheet').hidden, clock: !!document.querySelector('#card .clock-widget, #card iframe[src*="clock"]')}));
  assert.notEqual(free.tab, 'clock', 'free practice leaves the clock');
  assert(free.sheet, 'free practice opens the topic catalog');
  await page.evaluate(() => closeSheet('topicsSheet'));
  console.log('PASS: 285 browser — «Вільна практика» after «Годинник»: tab ' + free.tab + ', topic catalog open');

  // the tab bar hides inside a game and comes back on the games list
  await page.evaluate(() => setView('games'));await page.waitForTimeout(300);
  const dockOn = () => page.evaluate(() => {const d = document.getElementById('modeButtons');return !!d && getComputedStyle(d).display !== 'none'});
  assert(await dockOn(), 'games list: tab bar visible (' + await page.evaluate(() => document.documentElement.className + '|' + JSON.stringify(document.querySelector('main').dataset)) + ')');
  await page.evaluate(() => {const b = [...document.querySelectorAll('#card button, #card a, #card [role=button]')].find(x => /^Мемо/.test(x.textContent.trim()));b.click()});
  await page.waitForTimeout(400);
  assert(!(await dockOn()), 'inside a game: tab bar hidden');
  await page.evaluate(() => document.querySelector('#card .g-back').click());await page.waitForTimeout(400);
  assert(await dockOn(), 'back on the games list: tab bar visible again');
  console.log('PASS: 285 browser — tab bar hidden inside a game, back on the list');
  assert.deepEqual(errors, [], 'no page errors');
 } finally {await env.close()}
})().catch(e => {console.error(e);process.exit(1)});
