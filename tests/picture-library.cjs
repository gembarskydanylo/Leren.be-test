// TEST-052: unified picture library, catalog files and generation pack stay consistent (node only, no browser).
// - tools/images/library.cjs --check: every picture file exists, every source has a known license, card ids are real;
// - tools/images/verify-generated.cjs: catalog files 360/720 WebP+AVIF, 4:3, size budget, metadata, not precached;
// - the committed data/picture-library.json is what the builder makes from the committed inputs (not stale);
// - every concept with a hidden (wrong) picture and a need has a prompt; prompts unique, ≤ 25 per batch, with the
//   no-text / no-logo / fictional-document rules; the pack says plainly that nothing was generated;
// - synonym groups share one concept.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '..'), rd = f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
const run = (...a) => execFileSync(process.execPath, a.map((x, i) => i ? x : path.join(root, x)), {cwd: root, encoding: 'utf8'});

console.log(run('tools/images/library.cjs', '--check').trim());
console.log(run('tools/images/verify-generated.cjs').trim());

const lib = rd('data/picture-library.json'), pack = rd('docs/image-generation/test-052/pack.json');
const before = fs.readFileSync(path.join(root, 'data/picture-library.json'), 'utf8');
run('tools/images/library.cjs');
const after = fs.readFileSync(path.join(root, 'data/picture-library.json'), 'utf8');
assert.equal(after, before, 'data/picture-library.json is stale: run node tools/images/library.cjs');

assert.equal(pack.generated, false); assert.match(pack.note, /No picture .* generated/);
const files = new Set(), concepts = new Map(lib.concepts.map(c => [c.id, c]));
for (const it of pack.items) {
 assert.ok(concepts.has(it.concept), 'prompt for an unknown concept ' + it.concept);
 assert.ok(!files.has(it.file), 'duplicate file ' + it.file); files.add(it.file);
 assert.equal(it.file, it.concept + '.png');
 assert.ok(it.n <= 25 && it.batch >= 1);
 assert.match(it.negative, /No text/); assert.match(it.negative, /no logos/); assert.match(it.negative, /fictional/);
 assert.ok(it.prompt.length > 80 && it.alt.uk && it.alt.en, it.concept);
}
const need = lib.concepts.filter(c => (c.review === 'incorrect' || c.review === 'missing') && c.need !== 'none');
for (const c of need) assert.ok(files.has(c.id + '.png'), 'no prompt for ' + c.id);
for (const n of new Set(pack.items.map(i => i.batch))) {
 assert.ok(pack.items.filter(i => i.batch === n).length <= 25);
 assert.ok(fs.existsSync(path.join(root, 'docs/image-generation/test-052/batch-' + String(n).padStart(2, '0') + '.md')));
}
const conceptOf = id => lib.concepts.find(c => Object.values(c.words).some(ids => ids.includes(id))).id;
for (const g of [['bw_vestiaire', 'bw_garderobe'], ['bw_wielklem', 'bw_parkeerklem'], ['bw_matrak', 'bw_gummistok'], ['bw_zijaanzicht', 'bw_profiel'], ['bw_boete', 'bw_bekeuring', 'bw_bon']])
 assert.equal(new Set(g.map(conceptOf)).size, 1, 'synonyms share one concept: ' + g.join(' / '));
// A concept never mixes languages' pictures: «de trein» and «the train» are one concept when both exist.
console.log(`PASS picture library: ${lib.concepts.length} concepts (${lib.counts.approved} approved, ${lib.counts.incorrect} incorrect hidden, ${lib.counts.missing} missing), ${pack.items.length} prompts in ${pack.batches} batches, synonyms share a concept`);
