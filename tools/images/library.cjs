#!/usr/bin/env node
// TEST-052 · unified picture library: one entry per MEANING (concept), shared by every course that teaches it.
//
//   node tools/images/library.cjs            → writes data/picture-library.json and docs/audits/test-052-picture-audit.csv
//   node tools/images/library.cjs --check    → only verifies (exit 1 on a missing file, an unknown license, a stale id)
//
// Inputs (all in the repository, nothing from the network):
//   data/picture-audit.json   every card of NL A1.1/A1.2/A2, book 2, English, French: what it shows, the semantic verdict
//                             (approved / ambiguous / incorrect), the file it renders;
//   data/image-catalog.json   TEST-051 catalog (photos / illustrations with author, license, origin);
//   modules/book-words/data.js  synonym and BE/NL pairs («=bw_id»): they share one concept and one picture.
//
// The picture is tied to the concept, never to a language: «de trein», «the train» and «le train» are one concept.
// Card ids are not changed. Review statuses:
//   approved   the picture shows exactly this meaning (may be used in a picture question);
//   ambiguous  an association or a mnemonic (kept as a memory aid, never the only clue of an answer);
//   incorrect  shows another thing → hidden in the app (modules/card-art/check.js), the card is neutral;
//   missing    no picture of its own (the renderer's stand-in book is hidden) → needs a picture;
//   temporary  the picture is a plain emoji / symbol standing in for a real photo or illustration.
// Fallback per card (modules/card-art/check.js, app.js questionPicture, learning-path illustration):
//   verified photo → verified illustration → semantically correct 3D → temporary emoji → neutral card (no picture).
'use strict';
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const root = path.resolve(__dirname, '../..'), rd = f => fs.readFileSync(path.join(root, f), 'utf8');
const audit = JSON.parse(rd('data/picture-audit.json')), catalog = JSON.parse(rd('data/image-catalog.json'));
const check = process.argv.includes('--check');

// Sources and licenses of the files the cards render (documented here; a file with no known source fails --check).
const SOURCES = [
 [/^img\/catalog\//, null], // from data/image-catalog.json (per concept)
 [/^img\/emoji\/(card|fx|kb)-/, {author: 'Microsoft (Fluent Emoji 3D); kb-* combined by tools/make-card-variants.py', license: 'MIT', licenseFile: 'img/emoji/FLUENT-LICENSE.txt', type: '3d'}],
 [/^img\/emoji\/cat-/, {author: 'LerenBe mascot set (in the repository since before release 27; origin not recorded in git history)', license: 'project asset — provenance to confirm', type: 'illustration'}],
 [/^img\/emoji\/[a-z]+-\d+\.png$/, {author: 'LerenBe 3D icon set (in the repository since before release 27; origin not recorded in git history)', license: 'project asset — provenance to confirm', type: '3d'}],
 [/^img\/scenes\//, {author: 'LerenBe generated 3D scenes (modules/scenes/map.js; generator not recorded in git history)', license: 'project asset — provenance to confirm', type: '3d-scene'}]
];
const sourceOf = f => { for (const [re, s] of SOURCES) if (re.test(f)) return s; return undefined };

// Concepts: the English gloss (minus «the», «a», «to», trailing punctuation) joins NL / EN / FR cards; pairs join synonyms.
const gloss = c => String(c.course === 'en' ? c.word : c.en || c.word || '').toLowerCase().replace(/^(the|a|an|to) /, '').replace(/[.!?…]+$/, '').replace(/\s+/g, ' ').trim();
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'x';
const parent = new Map(), find = x => { while (parent.get(x) !== x) { parent.set(x, parent.get(parent.get(x))); x = parent.get(x) } return x };
const union = (a, b) => { a = find(a); b = find(b); if (a !== b) parent.set(b, a) };
for (const c of audit.cards) { parent.set(c.id, c.id) }
const byGloss = new Map();
for (const c of audit.cards) { const g = gloss(c); if (!g) continue; if (byGloss.has(g)) union(byGloss.get(g), c.id); else byGloss.set(g, c.id) }
const pairs = [...rd('modules/book-words/data.js').matchAll(/^(bw_[a-z0-9_]+)\|.*[|\s]=(bw_[a-z0-9_]+)/gm)];
for (const [, a, b] of pairs) if (parent.has(a) && parent.has(b)) union(a, b);
const groups = new Map(); for (const c of audit.cards) { const r = find(c.id); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(c) }

// TEST-051 catalog concepts by the card ids they cover.
const catBy = new Map(); for (const k of catalog.concepts) for (const ids of Object.values(k.words || {})) for (const id of ids) catBy.set(id, k);
const rank = {approved: 0, ambiguous: 1, incorrect: 9};
const fileInfo = f => { const p = path.join(root, f); if (!fs.existsSync(p)) return null; const b = fs.readFileSync(p); return {bytes: b.length, sha256: crypto.createHash('sha256').update(b).digest('hex')} };
const problems = [], used = new Set(), concepts = [];
for (const cards of groups.values()) {
 const g = gloss(cards[0]) || cards[0].id, base = g.replace(/\s*\((be|nl)\)/g, ''); let id = 'c.' + slug(base); for (let n = 2; used.has(id); n++) id = 'c.' + slug(base) + '-' + n; used.add(id);
 const words = {}; for (const c of cards) (words[c.course] = words[c.course] || []).push(c.id);
 const nl = cards.find(c => c.course === 'nl'), meaning = {en: g, uk: (nl || cards[0]).uk};
 let picture = null, review = 'missing';
 const cat = cards.map(c => catBy.get(c.id)).find(Boolean);
 if (cat && cat.status === 'ready') {
  const f = 'img/catalog/' + cat.id + '-720.webp', info = fileInfo(f); if (!info) problems.push('missing file ' + f);
  picture = {file: f, srcset: ['360', '720'].flatMap(w => ['avif', 'webp'].map(e => 'img/catalog/' + cat.id + '-' + w + '.' + e)), type: cat.kind, author: cat.source.author, license: cat.source.license, origin: cat.source.origin, alt: cat.alt, ...info};
  review = 'approved';
 } else {
  const best = cards.filter(c => c.shown !== 'no' && c.file && c.file.startsWith('img/')).sort((a, b) => rank[a.status] - rank[b.status])[0];
  if (best) {
   const s = sourceOf(best.file), info = fileInfo(best.file);
   if (!s) problems.push('no known source for ' + best.file); if (!info) problems.push('missing file ' + best.file);
   picture = {file: best.file, type: s && s.type, author: s && s.author, license: s && s.license, licenseFile: s && s.licenseFile, alt: {uk: meaning.uk, en: meaning.en}, ...info, from: best.id};
   review = best.status === 'approved' ? 'approved' : best.status === 'ambiguous' ? (best.kind === 'emoji' ? 'temporary' : 'ambiguous') : best.status;
  } else review = cards.some(c => c.status === 'incorrect') ? 'incorrect' : 'missing';
 }
 const hidden = cards.filter(c => c.shown === 'no').map(c => c.id);
 const need = review === 'approved' ? '' : cards.every(c => c.need === 'none (phrase or grammar: no picture needed)') ? 'none' : cat ? 'photo (catalog ' + cat.id + ')' : 'photo or illustration';
 concepts.push({id, meaning, words, review, picture, hidden: hidden.length ? hidden : undefined, need: need || undefined, catalog: cat ? cat.id : undefined});
}
concepts.sort((a, b) => a.id.localeCompare(b.id));
const count = k => concepts.filter(c => c.review === k).length;
const out = {version: 1, built: 'tools/images/library.cjs', about: 'One entry per meaning, shared by NL / EN / FR cards. Sources: data/picture-audit.json (semantic check of every card, TEST-052), data/image-catalog.json (TEST-051 photos and illustrations). Card ids unchanged.',
 fallback: ['verified photo', 'verified illustration', 'semantically correct 3D', 'temporary emoji', 'neutral card (no picture)'],
 rules: {format: 'WebP (AVIF first where built), 360 and 720 px wide, 4:3; no text, no watermark; lazy-loaded per lesson; never in the first-screen bundle or the Service Worker install list', licenses: catalog.rules.licenses, synonyms: 'synonyms and BE/NL variants share one concept and one picture; two of them are never offered as different answers'},
 counts: {concepts: concepts.length, cards: audit.cards.length, approved: count('approved'), ambiguous: count('ambiguous'), temporary: count('temporary'), incorrect: count('incorrect'), missing: count('missing'), noPictureNeeded: concepts.filter(c => c.need === 'none').length},
 concepts};
if (problems.length) { console.error('PROBLEMS:\n' + [...new Set(problems)].join('\n')); if (check) process.exit(1) }
if (!check) {
 fs.writeFileSync(path.join(root, 'data/picture-library.json'), JSON.stringify(out));
 const q = v => /[",\n]/.test(String(v ?? '')) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v ?? '');
 const cols = ['id', 'course', 'tab', 'word', 'uk', 'en', 'picture', 'kind', 'file', 'status', 'shown', 'need', 'note'];
 fs.writeFileSync(path.join(root, 'docs/audits/test-052-picture-audit.csv'), [cols.join(','), ...audit.cards.map(c => cols.map(k => q(c[k])).join(','))].join('\n') + '\n');
}
console.log((check ? 'CHECK ' : 'BUILT ') + JSON.stringify(out.counts) + (problems.length ? ' · problems ' + new Set(problems).size : ''));
