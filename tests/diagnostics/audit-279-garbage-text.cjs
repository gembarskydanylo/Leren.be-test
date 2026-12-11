// Audit 279 · B9: engine-stress-043 once saw "NaN / undefined / [object Object]" on screen after an answer with every
// stored key set to {"__proto__":{"x":1}}. This diagnostic repeats that scenario many times, samples the screen text
// right after the answer and for 1.5 s after it, and prints WHICH element showed the bad text. Synthetic storage only.
// usage: NODE_PATH=... node tests/diagnostics/audit-279-garbage-text.cjs [rounds] [garbage]
const fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const {chromium} = require('playwright');
const root = path.resolve(__dirname, '../..'), ROUNDS = +(process.argv[2] || 10), G = process.argv[3] || '{"__proto__":{"x":1}}';
const T = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json'};
const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
 if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() }
 r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) });
const SEED = {poly_ui: 'uk', leren_welcome_seen: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: 'zero', leren_char: '"peter"', leren_tour_done: 'true', leren_xp_v2: JSON.stringify({v: 2, base: 500, g: {}, d: {}})};
const keys = [...new Set([...fs.readFileSync(path.join(root, 'app.js'), 'utf8').matchAll(/["'](leren_[a-z0-9_]+|poly_[A-Za-z0-9_]+)["']/g)].map(m => m[1]), 'leren_voice_nl', 'leren_voice_en', 'leren_voice_fr')];
const probe = () => { const bad = /\bNaN\b|\bundefined\b|\[object Object\]/, hits = [];
 const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 for (let n; (n = tw.nextNode());) { const p = n.parentElement; if (!p || !p.getClientRects().length || getComputedStyle(p).visibility === 'hidden') continue;
  if (bad.test(n.nodeValue)) hits.push((p.id ? '#' + p.id : p.tagName.toLowerCase() + '.' + [...p.classList].join('.')) + ' ← ' + (p.closest('[id]')?.id || '') + ': ' + n.nodeValue.trim().slice(0, 80)) }
 return hits };
(async () => {
 await new Promise(r => server.listen(0, '127.0.0.1', r)); const B = 'http://localhost:' + server.address().port + '/';
 const browser = await chromium.launch(), ctx = await browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true, serviceWorkers: 'block'});
 await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
 const seen = {}; let roundsWithBad = 0;
 for (let i = 0; i < ROUNDS; i++) {
  const page = await ctx.newPage();
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v) } }, {...SEED, ...Object.fromEntries(keys.filter(k => !(k in SEED)).map(k => [k, G]))});
  await page.goto(B); await page.waitForFunction(() => typeof score === 'number' && typeof DATA === 'object', null, {timeout: 20000}); await page.waitForTimeout(300);
  const before = await page.evaluate(probe);
  await page.evaluate(() => { lessonMode = 'quiz'; mode = 'quiz'; setView('lesson'); buildNav(); newRound() }); await page.waitForSelector('#card .opt');
  await page.locator('#card .opt[data-ok="1"]').first().click();
  let bad = [...before.map(h => 'before answer: ' + h)];
  for (let t = 0; t < 8; t++) { bad.push(...(await page.evaluate(probe))); await page.waitForTimeout(200) }
  bad = [...new Set(bad)]; if (bad.length) roundsWithBad++; for (const b of bad) seen[b] = (seen[b] || 0) + 1;
  await page.close();
 }
 await browser.close(); server.close();
 console.log(JSON.stringify({garbage: G, rounds: ROUNDS, roundsWithBadText: roundsWithBad, where: seen}, null, 1));
})().catch(e => { console.error(e); process.exit(1) });
