// Release 281 · topic cards on a computer screen (seen on production 279 at 1280 px: «Продовжити →» cut off by the card,
// the arrow and «0% завершено» broken onto a second line). On the course map («Обери свою тему»; the route home is the
// «Сьогодні» screen since 279 and shows no topic cards), at phone, tablet and desktop widths, every visible topic card
// keeps its action button and its «% завершено» line inside the card and on one line. Cards clip their content (overflow:hidden), so a button that
// does not fit is silently cut — the viewport-only checks of the screen crawl did not see it.
// Opened as a learner does: «Навчання» in the bottom bar. Chromium, localhost, synthetic learner, no network, no Service Worker.
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');
const WIDTHS = [390, 768, 1024, 1100, 1180, 1280, 1440, 1920];
(async () => {
 const s = await start(), page = await s.tab(), seen = [];
 const measure = sel => page.evaluate(sel => {
  // text lines: boxes that overlap vertically sit on one line (a bigger «0%» next to «завершено» is still one line)
  const lines = e => { const r = document.createRange(); r.selectNodeContents(e); let n = 0, bottom = -1e9;
   for (const q of [...r.getClientRects()].filter(q => q.width > 1).sort((a, b) => a.top - b.top)) if (q.top >= bottom - 2) { n++; bottom = q.bottom } else bottom = Math.max(bottom, q.bottom);
   return n };
  return [...document.querySelectorAll(sel)].filter(c => c.getClientRects().length && getComputedStyle(c).visibility !== 'hidden').map(c => {
   const cs = getComputedStyle(c), b = c.getBoundingClientRect(), inner = {l: b.left + parseFloat(cs.borderLeftWidth), r: b.right - parseFloat(cs.borderRightWidth), t: b.top + parseFloat(cs.borderTopWidth), b: b.bottom - parseFloat(cs.borderBottomWidth)};
   const part = e => { if (!e || !e.getClientRects().length) return null; const q = e.getBoundingClientRect(); return {out: Math.round(Math.max(inner.l - q.left, q.right - inner.r, inner.t - q.top, q.bottom - inner.b)), lines: lines(e)} };
   return {title: c.querySelector('.fh-topic-title')?.textContent, state: [...c.classList].find(x => x.startsWith('is-')), card: Math.round(b.width), cta: part(c.querySelector('.fh-topic-cta')), pct: part(c.querySelector('.fh-pct'))};
  });
 }, sel);
 const check = (where, w, cards) => {
  assert.ok(cards.length >= 2, `${where} @${w}px: topic cards are shown (${cards.length})`);
  for (const c of cards) for (const k of ['cta', 'pct']) {
   if (!c[k]) continue; // phones show a shorter card without these parts
   assert.ok(c[k].out <= 1, `${where} @${w}px «${c.title}» (${c.state}, card ${c.card}px): ${k} sticks ${c[k].out}px out of the card and is cut off`);
   assert.equal(c[k].lines, 1, `${where} @${w}px «${c.title}» (${c.state}, card ${c.card}px): ${k} is broken onto ${c[k].lines} lines`);
  }
  seen.push(`${where}@${w}: ${cards.length} cards ${cards[0].card}px${cards.some(c => c.cta) ? '' : ' (no button)'}`);
 };
 try {
  for (const w of WIDTHS) {
   await page.setViewportSize({width: w, height: 900});
   await page.evaluate(() => setView('path')); await page.click('#modeButtons [data-tab=learn]'); await page.waitForSelector('.fh-topic-grid:not(.fh-preview-grid) .fh-topic', {timeout: 15000}); await page.waitForTimeout(250);
   const map = await measure('.fh-topic-grid:not(.fh-preview-grid) .fh-topic');
   assert.ok(map.some(c => c.state === 'is-current') && map.some(c => c.state === 'is-ahead'), `course map @${w}px: the current topic and topics ahead are both checked`);
   check('course map', w, map);
  }
  console.log('PASS: topic cards keep «% завершено» and the action button whole and on one line — ' + seen.join('; '));
 } finally { await s.close() }
})().catch(e => { console.error(e); process.exit(1) });
