// TEST-051 · the playable demo lesson (proto/test-051) end to end in Chromium, phone 390×844 and desktop 1280×800, with the
// strict autoplay policy of phones (no sound before a tap). Checks: «Почати урок» unlocks sound; each new word is said by
// itself; a listening task starts with the sound; a wrong answer → the right one is said, no automatic move; a right answer
// → moves on by itself; writing accepts case / spaces; conversation with Lexi; summary; no picture in a question (no answer
// hint); the real progress keys are never written; Arabic is right-to-left; no JavaScript errors. Synthetic, local only.
// Run: node tests/test051-prototype-browser.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), http = require('node:http');
let chromium; try { ({chromium} = require('playwright')) } catch { console.log('SKIP: Playwright is not installed'); process.exit(0) }
const root = path.resolve(__dirname, '..');
const T = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.m4a': 'audio/mp4', '.woff': 'font/woff'};
const HOOK = () => { window.__audio = []; const P = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__audio.push((this.src || '').split('/').pop().slice(0, 30)); return P.apply(this, arguments) } };
(async () => {
  const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
    if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/proto/test-051/';
  const browser = await chromium.launch({args: ['--autoplay-policy=document-user-activation-required']}), report = [];
  const clip = w => { let h = 0x811c9dc5; for (const c of w) { h ^= c.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0 } return h.toString(16).padStart(8, '0') + '.m4a' };
  for (const [name, vp, q] of [['phone', {width: 390, height: 844}, ''], ['desktop', {width: 1280, height: 800}, ''], ['phone ar dark', {width: 390, height: 844}, '?ui=ar&theme=dark']]) {
    const ctx = await browser.newContext({viewport: vp, hasTouch: vp.width < 600}); const p = await ctx.newPage(), errors = [];
    p.on('pageerror', e => errors.push(e.message)); p.on('console', m => { if (m.type() === 'error') errors.push(m.text()) });
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort()); await p.addInitScript(HOOK);
    await p.goto(base + q); await p.waitForSelector('[data-primary]');
    const prim = () => p.locator('#bottom [data-primary]'), i = () => p.evaluate(() => window.__lesson.S.i), audio = () => p.evaluate(() => window.__audio);
    if (q.includes('ar')) { assert.equal(await p.evaluate(() => document.documentElement.dir), 'rtl'); assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'dark') }
    assert.equal((await audio()).length, 0, 'no sound before the first tap');
    await prim().click(); await p.waitForTimeout(900);
    assert((await audio()).includes(clip('hallo')), 'the first new word is said by itself after «Почати урок»');
    assert.equal(await p.locator('.photo img').count(), 1, 'a big picture for the new word');
    for (let k = 0; k < 5; k++) { await prim().click(); await p.waitForTimeout(450) }
    // listening: sound by itself, no picture of the word (it would give the answer away)
    assert.equal(await p.evaluate(() => window.__lesson.STEPS[window.__lesson.S.i].k), 'listen');
    await p.waitForTimeout(700); assert.equal((await audio()).filter(a => a === clip('goedenacht')).length, 2, 'the listening task starts with the sound');
    assert.equal(await p.locator('.task .photo').count(), 0, 'no picture in a question');
    // wrong answer: the right answer is said, the learner decides when to go on
    const at = await i(); await p.locator('.opt').nth(1).click(); await p.waitForTimeout(1000);
    assert.equal((await audio()).filter(a => a === clip('goedenacht')).length, 3, 'the right answer is said after a mistake');
    assert.equal(await p.locator('.feedback.wrong').count(), 1); await p.waitForTimeout(2200); assert.equal(await i(), at, 'no automatic move after a mistake');
    await prim().click(); await p.waitForTimeout(700);
    // right answer: moves on by itself
    const at2 = await i(); await p.locator('.opt').nth(1).click(); await p.waitForTimeout(2400); assert.equal(await i(), at2 + 1, 'moves on after a right answer');
    await p.keyboard.press('3'); await p.waitForTimeout(2400); // keyboard answer (goedenavond)
    await p.locator('.write input').fill('  Goede MIDDAG '); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
    assert.equal(await p.locator('.feedback.right').count(), 1, 'writing ignores case and spaces'); await p.waitForTimeout(2200);
    await p.locator('.opt').first().click(); await p.waitForTimeout(2400);
    assert.equal(await p.evaluate(() => window.__lesson.STEPS[window.__lesson.S.i].k), 'talk');
    for (const re of [/goed, dank je/, /Ik heet Anna/, /^.?goedenacht$/]) { await p.locator('.opt').filter({hasText: re}).first().click(); await p.waitForTimeout(3500) }
    assert.equal(await p.locator('.msg.me').count(), 3, 'three replies in the conversation');
    await prim().click(); await p.waitForTimeout(600);
    const s = await p.evaluate(() => ({S: window.__lesson.S, keys: Object.keys(localStorage), over: document.documentElement.scrollWidth > innerWidth}));
    assert.equal(s.S.score + '/' + s.S.total, '7/8'); assert.equal(await p.locator('.learned li').count(), 5);
    assert(!s.keys.some(k => /xp|progress|lesson|learning|daily|streak/i.test(k)), 'the demo never writes real progress: ' + s.keys.join(','));
    assert.equal(s.over, false, 'no horizontal scroll'); assert.deepEqual(errors, []);
    report.push(name); await ctx.close();
  }
  await browser.close(); server.close();
  console.log('PASS test051-prototype: ' + report.join(', ') + ' — sound only after «Почати урок», new words and listening tasks speak by themselves, right answer said after a mistake (no auto move), right answer moves on, no picture in questions, writing tolerant, Lexi conversation, summary 7/8, real progress untouched, RTL + dark, no horizontal scroll, no errors');
})().catch(e => { console.error(e); process.exit(1) });
