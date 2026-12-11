// Audit 279 · two open tabs of the same browser write at the same moment (B1 and the keyless-XP finding of Codex).
// Diagnostic: it measures how often a write is lost instead of failing on the first loss. Real Chromium, one profile, two
// tabs (two renderer processes share localStorage). Synthetic learner, local server, no network.
//   X: both tabs call addXP(n) without a key at the same time (games, free practice): is the sum kept?
//   D: both tabs complete a different step of today's plan at the same time: are both steps kept?
//   K: control — keyed grants (finished route lessons) at the same time: must both be kept (progressRepair).
// usage: NODE_PATH=... node tests/diagnostics/audit-279-races.cjs [rounds]
const fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const {chromium} = require('playwright');
const root = path.resolve(__dirname, '../..'), ROUNDS = +(process.argv[2] || 20);
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png'};
const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
 if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() }
 r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) });
(async () => {
 await new Promise(r => server.listen(0, '127.0.0.1', r)); const B = 'http://localhost:' + server.address().port + '/';
 const browser = await chromium.launch(), ctx = await browser.newContext({serviceWorkers: 'block'});
 await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
 await ctx.addInitScript(() => { if (localStorage.getItem('audit-seeded')) return; Object.entries({poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"', leren_profile_v1: '{"v":1,"pace":"balanced","namePrompt":"done","source":"existing"}'}).forEach(([k, v]) => localStorage.setItem(k, v)); localStorage.setItem('audit-seeded', '1') });
 const tab = async () => { const p = await ctx.newPage(); await p.goto(B); await p.waitForFunction(() => typeof addXP === 'function' && window.LerenGuided && window.learningPath, null, {timeout: 30000}); return p };
 const a = await tab(), b = await tab();
 const total = p => p.evaluate(() => LerenMerge.xpTotal(JSON.parse(localStorage.getItem('leren_xp_v2'))));
 const out = {rounds: ROUNDS};
 // X — keyless XP
 { const t0 = await total(a); let lostRounds = 0;
  for (let i = 0; i < ROUNDS; i++) { const before = await total(a);
   await Promise.all([a.evaluate(() => addXP(10)), b.evaluate(() => addXP(15))]); await a.waitForTimeout(60);
   const after = await total(a); if (after - before !== 25) lostRounds++ }
  await a.reload(); await b.reload(); await a.waitForFunction(() => typeof addXP === 'function');
  const t1 = await total(a); out.keylessXP = {expectedGain: ROUNDS * 25, storedGain: t1 - t0, lostPoints: ROUNDS * 25 - (t1 - t0), roundsWithLoss: lostRounds} }
 // K — keyed grants (control)
 { const t0 = await total(a); let lostRounds = 0;
  for (let i = 0; i < ROUNDS; i++) { const before = await total(a);
   await Promise.all([a.evaluate(i => addXP(10, 'audit-a:' + i), i), b.evaluate(i => addXP(15, 'audit-b:' + i), i)]); await a.waitForTimeout(60);
   await a.evaluate(() => progressRepair()); await b.evaluate(() => progressRepair());
   const after = await total(a); if (after - before !== 25) lostRounds++ }
  await a.reload(); await a.waitForFunction(() => typeof addXP === 'function');
  out.keyedXP = {expectedGain: ROUNDS * 25, storedGain: (await total(a)) - t0, roundsWithLossBeforeRepair: lostRounds} }
 // D — two steps of today's plan
 { let lost = 0;
  for (let i = 0; i < ROUNDS; i++) {
   await a.evaluate(() => { const G = LerenGuided; G.start(localStorage, {steps: [{id: 's1', kind: 'lesson'}, {id: 's2', kind: 'lesson'}, {id: 's3', kind: 'lesson'}], course: 'nl'}) });
   await a.waitForTimeout(40);
   await Promise.all([a.evaluate(() => { const G = LerenGuided, st = G.today(localStorage); return G.complete(localStorage, st, 's1', {correct: 5, total: 5, gain: 25}) }),
    b.evaluate(() => { const G = LerenGuided, st = G.today(localStorage); return G.complete(localStorage, st, 's2', {correct: 5, total: 5, gain: 25}) })]);
   await a.waitForTimeout(60);
   const paid = await a.evaluate(() => LerenGuided.today(localStorage)?.paid || []);
   if (!(paid.includes('s1') && paid.includes('s2'))) lost++ }
  out.todaySteps = {rounds: ROUNDS, roundsWithALostStep: lost} }
 await browser.close(); server.close();
 console.log(JSON.stringify(out, null, 1));
})().catch(e => { console.error(e); process.exit(1) });
