// TEST-026 · Performance budget of the app/ first screen (static, deterministic — no timing, no browser).
// Baseline measured on main 8607321 (2026-11-13): 47 render-blocking scripts = 680 KB gzip, 13 stylesheets = 36 KB gzip,
// index.html = 27 KB gzip → 743 KB gzip before the first screen can be drawn. Measured in Chromium (emulated, local server
// without compression): start button after 0.46 s without throttling, 21.3 s on slow 4G (1.6 Mbit/s, 150 ms RTT, CPU ×4).
// The budget below only stops the redesign from making the first load heavier (≈2 % headroom). Raising it is a deliberate
// decision recorded in docs/LERENBE-3-UI-CONTRACTS.md («Бюджети продуктивності»), not a way to make this test pass.
const fs = require('node:fs'), path = require('node:path'), zlib = require('node:zlib'), assert = require('node:assert/strict');
const app = path.join(__dirname, '..', 'app'), html = fs.readFileSync(path.join(app, 'index.html'), 'utf8');
const BUDGET = {blockingKB: 760, stylesKB: 45, blockingScripts: 50, htmlKB: 30};
const gz = f => zlib.gzipSync(fs.readFileSync(path.join(app, f.split('?')[0])), {level: 9}).length / 1024;
// Post-281: attributes are read in any order and with any quotes. Before, a script written with single quotes and a stylesheet
// whose href came before rel were not counted at all (the Cloudflare beacon below was invisible to the «no external script» check).
const attrs = tag => { const o = {}; for (const m of tag.matchAll(/([\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) o[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? ''; return o };
const scripts = [...html.matchAll(/<script\b([^>]*)>/gi)].map(m => attrs(m[1])).filter(a => 'src' in a);
const later = a => 'defer' in a || 'async' in a || a.type === 'module';
// The only external script allowed: Cloudflare Web Analytics, added to index.html on 2026-11-05 (257ea19b), and only while it
// does not block the first screen. Any other external script, or this one made blocking, fails.
const ALLOWED_EXTERNAL = [/^https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js$/];
const external = scripts.filter(a => /^(https?:)?\/\//.test(a.src));
assert(!external.some(a => !ALLOWED_EXTERNAL.some(r => r.test(a.src)) || !later(a)), 'no external script on the first screen (except the non-blocking analytics beacon): ' + external.map(a => a.src).join(', '));
const blocking = scripts.filter(a => !later(a)).map(a => a.src);
const styles = [...html.matchAll(/<link\b([^>]*)>/gi)].map(m => attrs(m[1])).filter(a => (a.rel || '').toLowerCase().split(/\s+/).includes('stylesheet') && !('disabled' in a)).map(a => a.href);
assert(styles.length > 0 && blocking.length > 0 && styles.every(Boolean) && blocking.every(Boolean), 'the first screen was read: ' + styles.length + ' stylesheets, ' + blocking.length + ' blocking scripts');
assert(!styles.some(s => /^(https?:)?\/\//.test(s)), 'no external stylesheet (fonts are local)');
for (const f of styles) assert(!/@import\b/.test(fs.readFileSync(path.join(app, f.split('?')[0]), 'utf8')), f + ': @import would load bytes this budget does not count');
const kb = list => list.reduce((a, f) => a + gz(f), 0), js = kb(blocking), css = kb(styles), page = zlib.gzipSync(html, {level: 9}).length / 1024, total = js + css + page;
const top = blocking.map(f => [gz(f), f]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([k, f]) => f + ' ' + k.toFixed(0) + ' KB').join(', ');
console.log('INFO: render-blocking ' + total.toFixed(0) + ' KB gzip (' + blocking.length + ' scripts ' + js.toFixed(0) + ' KB, ' + styles.length + ' styles ' + css.toFixed(0) + ' KB, html ' + page.toFixed(0) + ' KB); largest: ' + top);
assert(total <= BUDGET.blockingKB, 'render-blocking ' + total.toFixed(0) + ' KB > budget ' + BUDGET.blockingKB + ' KB');
assert(css <= BUDGET.stylesKB, 'stylesheets ' + css.toFixed(0) + ' KB > ' + BUDGET.stylesKB + ' KB');
assert(blocking.length <= BUDGET.blockingScripts, blocking.length + ' blocking scripts > ' + BUDGET.blockingScripts);
assert(page <= BUDGET.htmlKB, 'index.html ' + page.toFixed(0) + ' KB > ' + BUDGET.htmlKB + ' KB');
console.log('PASS: first-screen budget — ≤ ' + BUDGET.blockingKB + ' KB gzip render-blocking, ≤ ' + BUDGET.stylesKB + ' KB styles, ≤ ' + BUDGET.blockingScripts + ' blocking scripts, no external scripts/styles');
