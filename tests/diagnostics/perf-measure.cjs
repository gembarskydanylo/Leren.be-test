// Release 283 · how fast does the app really open? Four separate measurements of one tree, as a learner meets them:
//   initial — first visit on a new device (empty cache, no Service Worker): first paint, largest paint, the moment the
//             home screen can be used (today card «Почати»), bytes over the network until then;
//   full    — everything that first visit downloads, including the Service Worker's offline copy (counted at the server,
//             so the worker's own fetches are included), until the offline cache is complete;
//   repeat  — the next opening (worker in control): time to a usable home screen and bytes over the network;
//   offline — no network at all: time to a usable home screen, and a lesson opens.
// The server answers like production (GitHub Pages behind Cloudflare): gzip, an ETag with 304 Not Modified for a
// conditional request (fetch cache:'no-cache'), HTML max-age 600, other files 14400. The page runs on an emulated phone
// (390×844), «Slow 4G» (150 ms, 1.6 Mbit/s down, 750 kbit/s up) and a 4× slower CPU; other hosts are blocked (analytics,
// Firebase). Each scenario runs RUNS times (default 3); the median is reported. Run it on an idle machine — timings of a
// busy Mac say nothing.
//   NODE_PATH=… node tests/diagnostics/perf-measure.cjs <tree> [runs] [--json out.json]
// Diagnostic only (not part of tests/*.cjs): it measures, it does not judge. Chromium, localhost, synthetic learner. Not a real phone.
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), zlib = require('node:zlib'), crypto = require('node:crypto');
const args = process.argv.slice(2), root = path.resolve(args[0] || path.join(__dirname, '../..')), RUNS = +args[1] || 3;
const jsonOut = args.includes('--json') ? args[args.indexOf('--json') + 1] : null;
const {chromium} = require('playwright');
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff': 'font/woff', '.woff2': 'font/woff2', '.m4a': 'audio/mp4', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain'};
const TEXT = /\.(html|js|mjs|css|json|svg|webmanifest|txt)$/;
const gz = new Map();
const SEED = {poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"', leren_profile_v1: '{"v":1,"pace":"balanced","namePrompt":"done","source":"existing"}'};
const READY = () => { const b = document.querySelector('#learningPath .td-start'); return !!(b && b.getClientRects().length && typeof setView === 'function') };
const median = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor((s.length - 1) / 2)] : null };

function serve() {
 const log = {bytes: 0, requests: 0, offline: false, urls: []};
 const server = http.createServer((q, r) => {
  if (log.offline) return q.socket.destroy();
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\/+/, ''); if (!p || p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.statusCode = 404; return r.end() }
  let body = fs.readFileSync(f); const ext = path.extname(f);
  const etag = '"' + crypto.createHash('sha1').update(body).digest('hex').slice(0, 16) + '"'; r.setHeader('etag', etag);
  if (q.headers['if-none-match'] === etag) { r.statusCode = 304; log.requests++; log.urls.push([p, 0, '304']); return r.end() }
  r.setHeader('content-type', T[ext] || 'application/octet-stream');
  r.setHeader('cache-control', ext === '.html' ? 'max-age=600' : 'max-age=14400');
  if (TEXT.test(f) && /gzip/.test(q.headers['accept-encoding'] || '')) {
   const k = f + ':' + fs.statSync(f).mtimeMs; if (!gz.has(k)) gz.set(k, zlib.gzipSync(body, {level: 6})); body = gz.get(k);
   r.setHeader('content-encoding', 'gzip'); r.setHeader('vary', 'accept-encoding');
  }
  log.bytes += body.length; log.requests++; log.urls.push([p + (q.url.includes('?') ? '?' + q.url.split('?')[1] : ''), body.length, q.headers['service-worker'] ? 'sw-script' : '']); r.end(body);
 });
 return new Promise(res => server.listen(0, '127.0.0.1', () => res({server, log, base: 'http://localhost:' + server.address().port + '/'})));
}

async function phone(browser, page) {
 const cdp = await page.context().newCDPSession(page);
 await cdp.send('Network.enable');
 page.__net = {bytes: 0, requests: 0, byType: {}}; const types = {};
 const urls = {}; page.__net.top = [];
 cdp.on('Network.responseReceived', e => { types[e.requestId] = e.type; urls[e.requestId] = e.response.url.replace(/^https?:\/\/[^/]+\//, '') });
 cdp.on('Network.loadingFinished', e => { page.__net.bytes += e.encodedDataLength; page.__net.requests++; const t = types[e.requestId] || 'Other'; page.__net.byType[t] = (page.__net.byType[t] || 0) + e.encodedDataLength; page.__net.top.push([urls[e.requestId], e.encodedDataLength, t]) });
 await cdp.send('Network.emulateNetworkConditions', {offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8});
 await cdp.send('Emulation.setCPUThrottlingRate', {rate: 4});
 return cdp;
}
const PAINTS = () => new Promise(res => {
 const out = {fcp: null, lcp: null, dcl: null, load: null, ready: window.__ready ?? null};
 const n = performance.getEntriesByType('navigation')[0]; if (n) { out.dcl = n.domContentLoadedEventEnd; out.load = n.loadEventEnd }
 for (const e of performance.getEntriesByType('paint')) if (e.name === 'first-contentful-paint') out.fcp = e.startTime;
 new PerformanceObserver(l => { const e = l.getEntries(); if (e.length) out.lcp = e[e.length - 1].startTime }).observe({type: 'largest-contentful-paint', buffered: true});
 setTimeout(() => res(out), 50);
});
async function openToReady(page, url) {
 await page.addInitScript(fn => { const ready = new Function('return (' + fn + ')()'); const tick = () => { if (ready()) window.__ready = performance.now(); else requestAnimationFrame(tick) }; requestAnimationFrame(tick) }, READY.toString());
 await page.goto(url, {waitUntil: 'commit'});
 await page.waitForFunction(() => window.__ready != null, null, {timeout: 120000, polling: 100});
 await page.waitForLoadState('load');
 return page.evaluate(PAINTS);
}

(async () => {
 const out = {tree: root, runs: RUNS, initial: [], full: [], repeat: [], offline: []};
 for (let i = 0; i < RUNS; i++) {
  const {server, log, base} = await serve(), browser = await chromium.launch();
  try {
   const ctx = await browser.newContext({viewport: {width: 390, height: 844}, deviceScaleFactor: 2, hasTouch: true, isMobile: true, serviceWorkers: 'allow'});
   await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
   await ctx.addInitScript(s => { if (localStorage.getItem('perf-seeded')) return; for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('perf-seeded', '1') }, SEED);
   // initial: empty cache, the worker is not there yet
   let page = await ctx.newPage(); await phone(browser, page);
   const b0 = log.bytes, r0 = log.requests;
   const m = await openToReady(page, base);
   // the page's own transfers until the home screen was usable (CDP: the worker's fetches are not in it), and by type
   const net = JSON.parse(JSON.stringify(page.__net));
   out.initial.push({...m, bytesToReady: net.bytes, requestsToReady: net.requests, byType: net.byType, serverBytesToReady: log.bytes - b0, top: net.top.sort((a, b) => b[1] - a[1]).slice(0, 25)});
   // full: until the offline copy is complete (the worker's install fetches every shell file) and the network is quiet
   const cacheName = (fs.readFileSync(path.join(root, 'sw.js'), 'utf8').match(/leren-be-v\d+/) || [])[0];
   await page.waitForFunction(n => caches.keys().then(k => k.includes(n)) && navigator.serviceWorker.controller, cacheName, {timeout: 600000, polling: 500});
   let quiet = log.bytes; for (let k = 0; k < 40; k++) { await page.waitForTimeout(500); if (log.bytes === quiet && k > 3) break; quiet = log.bytes }
   out.full.push({bytes: log.bytes - b0, requests: log.requests - r0});
   await page.close();
   // repeat: the next opening, the worker in control
   page = await ctx.newPage(); await phone(browser, page);
   const b1 = log.bytes, r1 = log.requests;
   const u1 = log.urls.length; const rm = await openToReady(page, base); await page.waitForTimeout(1500);
   out.repeat.push({...rm, bytes: log.bytes - b1, requests: log.requests - r1, urls: log.urls.slice(u1).map(([u, b, k]) => u + ' ' + b + (k ? ' ' + k : ''))});
   await page.close();
   // offline: no network; the home screen and a lesson open from the offline copy
   log.offline = true; await ctx.setOffline(true);
   page = await ctx.newPage(); await phone(browser, page);
   const om = await openToReady(page, base);
   const lesson = await page.evaluate(() => { try { lessonMode = 'quiz'; mode = 'quiz'; setView('lesson'); buildNav(); newRound(); return !!document.querySelector('#card .opt') } catch (e) { return String(e) } });
   out.offline.push({...om, lesson});
   await ctx.close();
  } finally { await browser.close(); server.close() }
 }
 const KB = b => Math.round(b / 102.4) / 10, ms = v => v == null ? '—' : Math.round(v) + ' ms';
 const col = (arr, k) => median(arr.map(x => x[k]).filter(v => typeof v === 'number'));
 const rows = [
  ['initial', `FCP ${ms(col(out.initial, 'fcp'))}, LCP ${ms(col(out.initial, 'lcp'))}, ready ${ms(col(out.initial, 'ready'))}, DCL ${ms(col(out.initial, 'dcl'))}, load ${ms(col(out.initial, 'load'))}; page ${KB(col(out.initial, 'bytesToReady'))} KB / ${col(out.initial, 'requestsToReady')} requests until ready (${Object.entries(out.initial[0].byType).map(([t, b]) => t + ' ' + KB(b)).join(', ')})`],
  ['full', `${KB(col(out.full, 'bytes'))} KB / ${col(out.full, 'requests')} requests until the offline copy is complete`],
  ['repeat', `FCP ${ms(col(out.repeat, 'fcp'))}, ready ${ms(col(out.repeat, 'ready'))}; ${KB(col(out.repeat, 'bytes'))} KB / ${col(out.repeat, 'requests')} requests over the network`],
  ['offline', `FCP ${ms(col(out.offline, 'fcp'))}, ready ${ms(col(out.offline, 'ready'))}; lesson opens: ${out.offline.map(x => x.lesson).join('/')}`],
 ];
 out.summary = Object.fromEntries(rows);
 console.log(`perf-measure ${root} — median of ${RUNS}, Slow 4G + CPU ×4, 390×844`);
 for (const [k, v] of rows) console.log(k.padEnd(8) + v);
 if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(out, null, 1));
})().catch(e => { console.error(e); process.exit(1) });
