// TEST-053 · the Service Worker answers a range request for a cached recording with 206 + the asked bytes (Safari on Mac
// and iPhone asks audio in ranges and does not play a full 200 answer to a range request). The function is taken from
// sw.js itself and run in Node (Request / Response of Node 22); no browser.
// Run: node tests/test053-sw-audio-range.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const src = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
const fn = src.match(/async function rangeOf\(request, response\) \{[\s\S]*?\n\}\n/);
assert(fn, 'sw.js has rangeOf()');
assert.match(src, /if \(cached\) return request\.headers && request\.headers\.has\("range"\) \? rangeOf\(request, cached\) : cached;/, 'cached answers go through rangeOf for range requests');
const rangeOf = new Function(fn[0] + '; return rangeOf')();
(async () => {
  const body = new Uint8Array(1000).map((_, i) => i % 251);
  const full = () => new Response(body, {status: 200, headers: {'Content-Type': 'audio/mp4'}});
  const ask = r => new Request('https://lerenbe.com/audio/nl/pronunciation-v105/7dc692a9.m4a', {headers: r ? {Range: r} : {}});
  let r = await rangeOf(ask('bytes=0-1'), full());
  assert.equal(r.status, 206); assert.equal(r.headers.get('Content-Range'), 'bytes 0-1/1000'); assert.equal(r.headers.get('Content-Length'), '2');
  assert.equal(r.headers.get('Content-Type'), 'audio/mp4'); assert.deepEqual([...new Uint8Array(await r.arrayBuffer())], [0, 1]);
  r = await rangeOf(ask('bytes=990-'), full()); assert.equal(r.headers.get('Content-Range'), 'bytes 990-999/1000'); assert.equal((await r.arrayBuffer()).byteLength, 10);
  r = await rangeOf(ask('bytes=-5'), full()); assert.equal(r.headers.get('Content-Range'), 'bytes 995-999/1000');
  r = await rangeOf(ask('bytes=0-'), full()); assert.equal(r.status, 206); assert.equal((await r.arrayBuffer()).byteLength, 1000, 'bytes=0- → the whole file as 206');
  r = await rangeOf(ask('bytes=5000-'), full()); assert.equal(r.status, 416, 'beyond the end → 416');
  r = await rangeOf(ask('items=1-2'), full()); assert.equal(r.status, 200, 'not a byte range → the cached answer as it is');
  console.log('PASS test053-sw-audio-range: a cached recording asked in ranges (Safari) → 206 with exactly the asked bytes, open and suffix ranges, 416 beyond the end, other answers untouched');
})().catch(e => { console.error(e); process.exit(1) });
