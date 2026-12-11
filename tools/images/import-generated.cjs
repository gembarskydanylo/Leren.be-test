#!/usr/bin/env node
// TEST-052 · import pictures made from docs/image-generation/test-052 (or licensed photos) into the image catalog.
//
//   node tools/images/import-generated.cjs <folder> [--approve] [--author "…"] [--license "…"]
//
// <folder> holds files named <concept-id>.png|jpg|jpeg|webp (the names in pack.json, e.g. c.conductor.png).
// For each file of a known concept: checks it is at least 720 px wide, crops the centre to 4:3, writes
// img/catalog/src/<id>.webp (1024 px source) and img/catalog/<id>-360|720.webp|avif, and adds or updates the concept in
// data/image-catalog.json with its words, author, license, origin, date and alt text.
// Status «review» by default: the app shows only «ready» pictures. --approve sets «ready» — use it only after a person has
// checked every picture (right meaning, no text, no logo, no watermark, no real person, fictional documents).
// Unknown names, small files and unreadable images are reported and skipped. Nothing is sent anywhere.
'use strict';
const fs = require('node:fs'), path = require('node:path'), {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '../..'), args = process.argv.slice(2), dir = args.find(a => !a.startsWith('--') && !/^--/.test(args[args.indexOf(a) - 1] || ''));
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null };
if (!dir || !fs.existsSync(dir)) { console.error('usage: node tools/images/import-generated.cjs <folder> [--approve] [--author "…"] [--license "…"]'); process.exit(2) }
const pack = JSON.parse(fs.readFileSync(path.join(root, 'docs/image-generation/test-052/pack.json'), 'utf8'));
const catPath = path.join(root, 'data/image-catalog.json'), catalog = JSON.parse(fs.readFileSync(catPath, 'utf8'));
const byConcept = new Map(pack.items.map(i => [i.concept, i]));
const author = opt('author') || 'LerenBe project owner, generated with ChatGPT image generation from docs/image-generation/test-052';
const license = opt('license') || 'project-owned';
if (!catalog.rules.licenses.includes(license)) { console.error('license not allowed by data/image-catalog.json rules: ' + license); process.exit(2) }
const today = new Date().toISOString().slice(0, 10);
let done = 0; const skipped = [];
for (const f of fs.readdirSync(dir).sort()) {
 const m = /^(.+)\.(png|jpe?g|webp)$/i.exec(f); if (!m) continue;
 const it = byConcept.get(m[1]); if (!it) { skipped.push(f + ': not a concept of pack.json'); continue }
 const src = path.join(root, 'img/catalog/src', it.concept + '.webp'), out = path.join(root, 'img/catalog', it.concept);
 try {
  execFileSync('python3', ['-I', '-c', `
import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB');w,h=im.size
if w<720: sys.exit('too small: %dx%d (need at least 720 px wide)'%(w,h))
tw,th=(w,w*3//4) if w*3//4<=h else (h*4//3,h)
l,t=(w-tw)//2,(h-th)//2;im=im.crop((l,t,l+tw,t+th))
im.resize((1024,768),Image.LANCZOS).save(sys.argv[2],'WEBP',quality=82,method=6)
for W in (360,720):
  r=im.resize((W,W*3//4),Image.LANCZOS)
  r.save(sys.argv[3]+'-%d.webp'%W,'WEBP',quality=78,method=6)
  r.save(sys.argv[3]+'-%d.avif'%W,'AVIF',quality=52)
`, path.join(dir, f), src, out], {stdio: ['ignore', 'pipe', 'pipe']});
 } catch (e) { skipped.push(f + ': ' + String(e.stderr || e.message).trim().split('\n').pop()); continue }
 const entry = {id: it.concept, words: it.words, status: args.includes('--approve') ? 'ready' : 'review', kind: 'photo',
  source: {author, license, origin: `docs/image-generation/test-052/batch-${String(it.batch).padStart(2, '0')}.md #${it.n}`, created: today, file: 'img/catalog/src/' + it.concept + '.webp', imported: f},
  alt: {uk: it.alt.uk, en: it.alt.en}, quiz: 'hide'};
 const i = catalog.concepts.findIndex(c => c.id === it.concept); if (i >= 0) catalog.concepts[i] = {...catalog.concepts[i], ...entry}; else catalog.concepts.push(entry);
 done++;
}
fs.writeFileSync(catPath, JSON.stringify(catalog, null, 1) + '\n');
console.log(`imported ${done} picture(s) as «${args.includes('--approve') ? 'ready' : 'review'}»` + (skipped.length ? `; skipped ${skipped.length}:\n  ` + skipped.join('\n  ') : ''));
console.log('next: node tools/images/verify-generated.cjs && node tools/images/library.cjs');
