#!/usr/bin/env node
// TEST-052 · verify the image catalog files (run in CI by tests/picture-library.cjs and after every import):
// · every «ready» / «review» concept with a source has its 4 files (360 / 720 px, WebP + AVIF), 4:3, within the size budget;
// · author, license (from the allowed list), origin and date are recorded; alt text in uk and en;
// · every card id a concept names exists (data/picture-audit.json);
// · no file in img/catalog that no concept owns; nothing from img/catalog in the Service Worker install list or index.html.
//   node tools/images/verify-generated.cjs   (exit 1 with the list of problems)
'use strict';
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(__dirname, '../..'), rd = f => fs.readFileSync(path.join(root, f));
const catalog = JSON.parse(rd('data/image-catalog.json')), cards = new Set(JSON.parse(rd('data/picture-audit.json')).cards.map(c => c.id));
const BUDGET = {360: 45 * 1024, 720: 140 * 1024}; // bytes per file (WebP and AVIF): a phone-sized lesson picture
const size = b => { // width / height of a WebP (VP8 / VP8L / VP8X) or AVIF (ispe box)
 if (b.toString('ascii', 0, 4) === 'RIFF') { const t = b.toString('ascii', 12, 16);
  if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (t === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1] }
  if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)] }
 const i = b.indexOf('ispe'); if (i > 0) return [b.readUInt32BE(i + 8), b.readUInt32BE(i + 12)];
 return null;
};
const problems = [], owned = new Set();
for (const c of catalog.concepts) {
 if (c.status !== 'ready' && c.status !== 'review') continue;
 for (const ids of Object.values(c.words || {})) for (const id of ids) if (!cards.has(id)) problems.push(c.id + ': unknown card id ' + id);
 if (!c.source || !c.source.file) { if (c.status === 'ready') problems.push(c.id + ': ready without a source file'); continue }
 for (const k of ['author', 'license', 'origin', 'created']) if (!c.source[k]) problems.push(c.id + ': no ' + k);
 if (c.source.license && !catalog.rules.licenses.includes(c.source.license)) problems.push(c.id + ': license not allowed: ' + c.source.license);
 if (!c.alt || !c.alt.uk || !c.alt.en) problems.push(c.id + ': alt text missing (uk / en)');
 if (!fs.existsSync(path.join(root, c.source.file))) problems.push(c.id + ': source missing ' + c.source.file);
 for (const w of [360, 720]) for (const e of ['webp', 'avif']) {
  const f = `img/catalog/${c.id}-${w}.${e}`; owned.add(f); const p = path.join(root, f);
  if (!fs.existsSync(p)) { problems.push(c.id + ': missing ' + f); continue }
  const b = fs.readFileSync(p), s = size(b);
  if (!s) problems.push(f + ': unreadable size'); else if (s[0] !== w || s[1] !== w * 3 / 4) problems.push(f + ': ' + s.join('x') + ', expected ' + w + 'x' + w * 3 / 4);
  if (b.length > BUDGET[w]) problems.push(f + ': ' + Math.round(b.length / 1024) + ' KB > ' + BUDGET[w] / 1024 + ' KB');
 }
}
for (const f of fs.readdirSync(path.join(root, 'img/catalog'))) if (/\.(webp|avif)$/.test(f) && !owned.has('img/catalog/' + f)) problems.push('img/catalog/' + f + ': no concept owns this file');
const sw = rd('sw.js').toString(), html = rd('index.html').toString();
if (/img\/catalog\//.test(sw)) problems.push('sw.js precaches catalog pictures (they must load per lesson)');
if (/img\/catalog\//.test(html)) problems.push('index.html references catalog pictures (first screen)');
if (problems.length) { console.error('FAIL catalog pictures:\n  ' + problems.join('\n  ')); process.exit(1) }
const n = catalog.concepts.filter(c => c.status === 'ready').length, r = catalog.concepts.filter(c => c.status === 'review').length;
console.log(`PASS catalog pictures: ${n} ready, ${r} waiting for review, ${owned.size} files checked`);
