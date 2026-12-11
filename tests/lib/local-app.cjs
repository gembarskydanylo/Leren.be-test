// Shared by the two-tab and toast browser tests (moved from tests/regressions-280 in release 281): serves the repository tree on localhost, blocks every other host, seeds a synthetic
// learner who already finished onboarding. No Firebase, no AI, no real learner data.
const fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const root = path.resolve(__dirname, '../..');
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json'};
const SEED = {poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"', leren_profile_v1: '{"v":1,"pace":"balanced","namePrompt":"done","source":"existing"}', leren_release_seen: JSON.stringify(fs.readFileSync(path.join(root, 'app.js'), 'utf8').match(/const RELEASE_VERSION="(\d+)"/)[1])}; // the running release: no «what's new» on top
async function start(extraSeed = {}) {
 let chromium; try { ({chromium} = require('playwright')) } catch { console.log('SKIP: Playwright is not installed'); process.exit(0) }
 const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() }
  r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) });
 await new Promise(r => server.listen(0, '127.0.0.1', r));
 const base = 'http://localhost:' + server.address().port + '/', browser = await chromium.launch();
 const ctx = await browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true, serviceWorkers: 'block'});
 await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
 await ctx.addInitScript(s => { if (localStorage.getItem('reg-seeded')) return; for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('reg-seeded', '1') }, {...SEED, ...extraSeed});
 const tab = async () => { const p = await ctx.newPage(); await p.goto(base); await p.waitForFunction(() => typeof addXP === 'function' && window.LerenGuided && window.learningPath, null, {timeout: 30000}); return p };
 return {base, browser, ctx, tab, close: async () => { await browser.close(); server.close() }};
}
module.exports = {start, root};
