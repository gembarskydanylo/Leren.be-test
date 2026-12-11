// Release 292 · Conversation Engine 2.0 in the real app (Playwright Chromium, emulated phone — NOT a physical device).
// Lesson → its own conversation → answers (the reported «Hoe heet je? Ik heet Danylo!») → reload restores → summary with the
// learner's own answers; different lessons give different dialogues; a chapter dialogue is not offered again after another
// lesson; no network needed for local checks; 360 px without horizontal scroll; Arabic RTL. Run: node tests/conversation-path-browser.cjs
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
(async () => {
 let chromium; try { ({chromium} = require('playwright')) } catch { console.log('SKIP: Playwright is not installed'); return }
 const types = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.m4a': 'audio/mp4', '.woff': 'font/woff', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json'};
 const server = http.createServer((req, res) => { let f = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.statusCode = 404; return res.end() } res.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(res) });
 await new Promise(r => server.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + server.address().port + '/';
 let browser; try { browser = await chromium.launch() } catch { console.log('SKIP: no Chromium'); server.close(); return }
 const done = ['comm:phrases:0', 'comm:phrases:5', 'comm:phrases:10', 'comm:phrases:15', 'comm:phrases:20', 'comm:questions:0', 'comm:questions:5', 'comm:questions:10', 'comm:alphabet:0', 'people:pronouns:0', 'people:pronouns:5'];
 const SEED = {poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: 'true', leren_start_known_v1: '"zero"', leren_release_seen: '"298"', poly_streak: '2', leren_goal_min: '15',
  leren_profile_v1: JSON.stringify({v: 1, goals: ['belgium'], pace: 'balanced', namePrompt: 'done', source: 'existing'}), leren_path_v1: JSON.stringify({version: 1, started: true, completed: Object.fromEntries(done.map(id => [id, 5]))})};
 const report = [], aiCalls = [];
 async function open({w = 390, h = 844, ui = 'uk'} = {}) {
  const ctx = await browser.newContext({viewport: {width: w, height: h}, serviceWorkers: 'block', hasTouch: true}), page = await ctx.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) errors.push(m.text()) });
  page.on('request', r => { if (/workers\.dev|leren-ai|anthropic/.test(r.url())) aiCalls.push(r.url()) });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await page.addInitScript(s => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v) }, {...SEED, poly_ui: JSON.stringify(ui)});
  await page.goto(base); await page.waitForFunction(() => window.learningPath && window.LerenLessonConversation?.evaluate, null, {timeout: 20000});
  return {ctx, page, errors};
 }
 const screen = p => p.evaluate(() => document.querySelector('#learningPath')?.dataset.screen);
 async function toTalk(page, id, fresh = true) {
  // the same entry as «Поговорити після уроку»: a new conversation, or the unfinished one of this lesson resumed
  if (!fresh) assert.equal(await page.evaluate(() => learningPath.conversation.unfinished()), true, 'an unfinished conversation is kept');
  assert(await page.evaluate(id => learningPath.talk(id), id));
  await page.waitForFunction(() => document.querySelector('#learningPath')?.dataset.screen === 'talk', null, {timeout: 8000});
 }
 const send = async (page, text) => { await page.locator('#learningPath .lc-card textarea').fill(text); await page.locator('#learningPath .lc-card textarea').press('Enter') };
 try {
  // 1. the reported case in the real app + reload restore + summary
  {
   const {ctx, page, errors} = await open();
   await toTalk(page, 'comm:alphabet:0');
   assert.match(await page.locator('#learningPath .lc-bubble').innerText(), /Hoe heet je\?/);
   await send(page, 'Hoe heet je? Ik heet Danylo!'); await page.waitForSelector('#learningPath .lc-feedback');
   const fb = await page.locator('#learningPath .lc-feedback').innerText(); assert.match(fb, /Чудово/, 'accepted: ' + fb); assert.match(fb, /запитання повторювати не потрібно/, 'gentle tip about the repeated question');
   assert.match(await page.locator('#learningPath .lc-msg-me').last().innerText(), /Ik heet Danylo/, 'own answer on the right');
   await page.reload(); await page.waitForFunction(() => window.learningPath); await toTalk(page, 'comm:alphabet:0', false);
   const st = await page.evaluate(() => learningPath.conversation.state); assert.equal(st.stage, 'feedback', 'restored after reload'); assert.equal(st.pending.original, 'Hoe heet je? Ik heet Danylo!');
   await page.evaluate(() => learningPath.conversation.next(learningPath.conversation.token()));
   for (let i = 0; i < 8; i++) { const s = await page.evaluate(() => { const c = learningPath.conversation; return c.state.stage === 'summary' ? null : c.current().sample }); if (s == null) break; await page.evaluate(s => { const c = learningPath.conversation, t = c.token(); c.submit(s, t); c.next(t) }, s) }
   await page.evaluate(() => learningPath.home()); await page.evaluate(() => { learningPath.conversation.resume() });
   const replies = await page.evaluate(() => learningPath.conversation.state.replies.map(r => r.text)); assert.equal(replies[0], 'Hoe heet je? Ik heet Danylo!'); assert(!replies.includes('Ik heet Anna.') || replies.indexOf('Ik heet Anna.') > 0);
   assert.deepEqual(errors, []); report.push('«Hoe heet je? Ik heet Danylo!» accepted in the app (Enter sends), tip shown, restored after reload, own answer kept'); await ctx.close();
  }
  // 2. different lessons → different, lesson-aware dialogues; a chapter dialogue is not offered again
  {
   const {ctx, page, errors} = await open();
   const r = await page.evaluate(() => { const C = LerenLessonConversation, c = LerenLearningPath.catalog(DATA, LerenCurriculum), L = id => c.lessons.find(l => l.id === id);
    const first = ['comm:phrases:20', 'comm:questions:0', 'comm:alphabet:0', 'people:pronouns:0'].map(id => C.dialogFor(L(id)).turns.map(t => t.q).join(' | '));
    const food = c.lessons.filter(l => l.chapter === 'food');
    const m = learningPath.conversation; m.begin(food[0].id); while (m.state.stage !== 'summary') { const t = m.token(); m.submit(m.current().sample, t); m.next(t) }
    return {first, again: learningPath.talkReady(food[1].id), label: C.dialogFor(food[1]).own} });
   assert.equal(new Set(r.first).size, 4, 'four lessons, four different dialogues');
   assert.match(r.first[0], /Wat kan ik voor u doen/); assert.match(r.first[3], /Wie is hij/);
   assert.equal(r.label, false); assert.equal(r.again, false, 'the chapter dialogue is not offered again after another lesson of the chapter');
   assert.deepEqual(errors, []); report.push('comm:phrases:20, comm:questions:0, comm:alphabet:0, people:pronouns:0 → four different dialogues; chapter fallback offered once'); await ctx.close();
  }
  // 3. 360 px phone, keyboard-sized viewport, Arabic RTL, no horizontal scroll, no AI call without consent
  for (const [w, h, ui] of [[360, 780, 'uk'], [360, 420, 'uk'], [390, 844, 'ar']]) {
   const {ctx, page, errors} = await open({w, h, ui});
   await toTalk(page, 'people:pronouns:0');
   await send(page, 'Hij is mijn vriend.'); await page.waitForSelector('#learningPath .lc-feedback');
   await page.locator('#learningPath .lc-actions .lp-primary').first().click(); await page.waitForSelector('#learningPath .lc-card textarea');
   await page.locator('#learningPath .lc-card textarea').focus(); await page.waitForTimeout(500);
   const g = await page.evaluate(() => { const ta = document.querySelector('#learningPath .lc-card textarea').getBoundingClientRect(); return {fits: document.documentElement.scrollWidth <= innerWidth, taVisible: ta.bottom <= innerHeight + 1 && ta.top >= 0, dir: document.documentElement.dir || document.body.dir} });
   assert(g.fits, w + 'px: no horizontal scroll'); assert(g.taVisible, w + '×' + h + ': the input stays visible (keyboard-sized viewport)');
   await send(page, 'Iets heel anders hier.'); await page.waitForSelector('#learningPath .lc-feedback');
   assert(await page.locator('#learningPath .lc-actions .lp-primary').count(), 'an answer the app cannot judge can continue');
   assert.deepEqual(errors, []); await ctx.close();
  }
  assert.deepEqual(aiCalls, [], 'no AI request without consent'); report.push('360×780, 360×420 (keyboard open) and Arabic RTL: input visible, no horizontal scroll, no AI call without consent');
  console.log('PASS conversation-path-browser:\n - ' + report.join('\n - '));
 } catch (e) { console.error('FAIL:', e); process.exitCode = 1 } finally { await browser.close(); server.close() }
})();
