// Book 2 words (modules/book-words, release candidate 296): A1.2 chapter «🏠 Wonen en diensten» — data, and the real app in
// Chromium (emulated phone 390×844; NOT a physical device). Synthetic learner, no network, no real data.
// Data: 29 themes of at most 24 cards, 421 new bw_ cards + 67 existing cards by reference (one card, progress kept), every card in
// nl·uk·en·fr·ar with a Dutch example and its Ukrainian translation, only «het wapen» of the 9 sensitive words, Belgian words
// marked and paired, the 15 words shared with book 1 marked, the 2021 blue-bag rule, a dictionary entry (article, plural) for
// every new word, 12 word-order sentences, 5 dialogues, a 15-question Toets; loaded with defer (not on the first screen).
// App: the chapter sits in A1.2 before A2, in the topics, the learning path and the tests; a Belgian card shows «Belgian word ·
// standard Dutch: …»; a shared card counts once; a lesson saved in the chapter reopens after a reload; no errors.
// Run: node tests/book-words-browser.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
// ---- 1. data (no browser)
const box = {}; box.globalThis = box; vm.createContext(box); vm.runInContext(read('modules/book-words/data.js'), box);
const B = box.LerenBookWords, LANGS = ['uk', 'en', 'fr', 'ar'];
assert.equal(B.chapter[0], 'wonendiensten'); assert.equal(B.themes.length, 29);
const own = [], refs = [];
for (const [key, names, text] of B.themes) {
 assert.match(key, /^bw[a-z0-9]+$/); assert.equal(names.length, 4); names.forEach(n => assert(n.length > 3, key));
 const lines = text.trim().split('\n'); assert(lines.length <= 24, key + ': at most 24 cards (' + lines.length + ')');
 for (const l of lines) {
  if (l[0] === '@') { refs.push(l.slice(1)); continue }
  const f = l.split('|'); assert.equal(f.length, 10, l); const [id, nl, uk, en, fr, ar, icon, exNl, exUk, tags] = f;
  assert.match(id, /^bw_[a-z0-9]+$/, id); for (const v of [nl, uk, en, fr, ar, icon, exNl, exUk]) assert(v.trim().length > 0, id + ': empty field');
  assert.match(exNl, /^[A-Z].*[.!?]$/, id + ': Dutch example sentence'); assert(!/https?:|undefined|TODO/.test(l), id);
  own.push({id, nl, uk, en, fr, ar, tags: tags.split(' ').filter(Boolean), key});
 }
}
assert.equal(own.length, 421); assert.equal(refs.length, 67); assert.equal(new Set(own.map(c => c.id)).size, 421, 'unique ids');
assert.equal(new Set(refs).size, 67, 'each existing card referred to once');
const has = nl => own.some(c => c.nl === nl);
for (const nl of ['de schutter', 'de brandstichter', 'de pyromaan', 'de bom', 'het geweer', 'de kogel', 'het pistool', 'de revolver']) assert(!has(nl), 'not added (owner, 7 Dec 2026): ' + nl);
assert(has('het wapen'), 'het wapen is added');
const BE = ['de lavabo', 'de living', 'de woonst', 'het rijhuis', 'borstelen', 'de ophaling', 'sluikstorten', 'recycleren', 'het containerpark', 'de bokaal', 'het leeggoed', 'de milieubox', 'het pmd', 'de brik', 'de frituurketel', 'de koffiezet', 'de wonde', 'het verschot', 'het hospitaal', 'de baxter', 'de ziekenwagen', 'het kleefstrookje', 'perte totale', 'de matrak', 'de lidkaart', 'de vestiaire'];
for (const nl of BE) { const c = own.find(c => c.nl === nl); assert(c, nl); assert(c.tags.includes('BE'), nl + ' marked BE'); assert(/\(BE\)|بلجيكا/.test(c.uk + c.ar), nl + ' says BE in uk/ar') }
const ids = new Set(own.map(c => c.id).concat(refs));
for (const c of own) for (const t of c.tags) if (t[0] === '=') assert(ids.has(t.slice(1)), c.id + ' pair ' + t);
const B1 = ['de vuilniszak', 'de bloem', 'de fles', 'de benzine', 'de shampoo', 'de hersenen', 'de zool', 'de maag', 'de wond', 'het snoep', 'het mes', 'het kaartje'];
for (const nl of B1) assert(own.find(c => c.nl === nl).tags.includes('b1'), nl + ' shared with book 1');
assert.equal(own.find(c => c.nl === 'de zool').uk, 'підошва (стопи)', 'de zool here is the sole of the foot (book 1 has the shoe sole)');
for (const nl of ['het yoghurtpotje', 'de botervloot', 'de folie', 'de plastic zak']) assert.equal(own.find(c => c.nl === nl).key, 'bwsort1', nl + ': PMD since 2021, not huisvuil as on p. 19');
// dictionary: every new word, nouns with their article
const D = JSON.parse(read('dict/nl.json')), lemma = nl => nl.replace(/^(de|het) (?!vaat doen)/, '');
for (const c of own) { const w = c.nl === 'de lippen' ? 'lip' : lemma(c.nl); const e = D.filter(x => x.w === w || x.w === c.nl); assert(e.length, 'dict: ' + c.nl);
 const art = /^(de|het) /.exec(c.nl); if (art && c.nl !== 'de vaat doen') assert(e.some(x => (x.g || '').split(',').includes(art[1])), 'dict article: ' + c.nl) }
// sentences, dialogues, toets
assert.equal(B.sentences.length, 12); for (const [tiles, roles, ...tr] of B.sentences) { assert.equal(tiles.split('|').length, roles.length, tiles); tr.forEach(t => assert(t.length > 3)) }
assert.equal(B.dialogues.length, 5); for (const d of B.dialogues) { assert.equal(d.length, 7); for (const l of d[6]) assert.equal(l.length, 5, d[0] + ': nl uk en fr ar') }
assert.equal(B.toets.length, 15);
for (const q of B.toets) { if (q[0] === 'gap') { assert(q[1].includes('___')); assert.equal(new Set(q.slice(2)).size, 4) } else { assert.equal(q.length, 5); q.slice(1).forEach(id => assert(ids.has(id), id)) } }
// offline, not on the first screen
const html = read('index.html'), sw = read('sw.js');
assert.match(html, /<script src="\.\/modules\/book-words\/data\.js\?v=297" defer><\/script>/, 'loaded with defer');
assert(sw.includes('"./modules/book-words/data.js?v=297"'), 'offline');
console.log('PASS: book 2 data — 29 themes ≤ 24 cards, 421 new + 67 shared cards in nl·uk·en·fr·ar with examples, only «het wapen» of the sensitive words, 26 Belgian words marked and paired, 12 shared with book 1, PMD 2021, dictionary entries, 12 sentences, 5 dialogues, 15-question Toets, deferred + offline');
// ---- 2. the real app
const {start} = require('./lib/local-app.cjs');
(async () => {
 const app = await start({poly_level: 'a12'}), p = await app.tab(), errors = [];
 p.on('pageerror', e => errors.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource: net::ERR_FAILED/.test(m.text())) errors.push(m.text()) });
 // Other hosts are blocked by the test (the analytics beacon); a local file that fails to load is still an error.
 p.on('requestfailed', q => { if (q.url().startsWith(app.base)) errors.push('failed: ' + q.url()) });
 const r = await p.evaluate(() => {
  const i = CATEGORIES.findIndex(c => c.id === 'wonendiensten'), lv = CATEGORIES.map(c => c.lvl);
  const course = LerenLearningPath.catalog(DATA, LerenCurriculum), ch = course.chapters.find(c => c.id === 'wonendiensten');
  const t = TOETS.find(t => t.chapter === 'wonendiensten');
  return {i, lvl: lv[i], lastA12: lv.lastIndexOf('a12'), firstA2: lv.indexOf('a21'), tabs: CATEGORIES[i].tabs.length,
   title: UI.uk.cats.wonendiensten, tab: UI.en.tabs.bwdokter3, level: ch.level, lessons: ch.lessons.length,
   want: LerenBookWords.tabs.reduce((n, k) => n + Math.ceil(DATA[k].items.length / 5), 0),
   same: DATA.home.items.find(x => x.id === 'hom_1') === DATA.bwwonen1.items.find(x => x.id === 'hom_1'),
   unique: allItems().length === new Set(Object.values(DATA).flatMap(d => d.items.map(x => x.id))).size,
   toets: t && t.questions.length, toetsId: t && t.id, opts: t && t.questions.every(q => q.opts.length === 4 && q.opts.every(o => o && (typeof o === 'string' || o.uk && o.ar))),
   sent: SENT.filter(s => s.cat === 'wonendiensten').length, dlg: DIALOGUES.filter(d => /^bw_/.test(d.id) && d.lines.every(l => l.length === 6)).length,
   art: LerenCurriculum.topicInfo('wonendiensten', 'uk').image};
 });
 assert.equal(r.lvl, 'a12'); assert.equal(r.i, r.lastA12, 'last A1.2 chapter'); assert(r.i < r.firstA2, 'before A2'); assert.equal(r.tabs, 29);
 assert.equal(r.title, 'Житло і послуги'); assert.equal(r.tab, 'Doctor 3 · complaints'); assert.equal(r.level, 'A1.2'); assert.equal(r.lessons, r.want, 'every card on the route');
 assert(r.same, 'one card, two references'); assert(r.unique, 'allItems counts a shared card once'); assert.equal(r.art, './img/topics/wonen.svg');
 assert.equal(r.toets, 15); assert.equal(r.toetsId, 'course_wonendiensten_v2'); assert(r.opts, 'four options in every question'); assert.equal(r.sent, 12); assert.equal(r.dlg, 5);
 // Tests screen: A1.2 gets a fifth block (17–20) with the chapter test and its combined check
 const lib = await p.evaluate(() => { const b = LerenTestLibrary.blocks(TOETS, 'a12'); LerenTestLibrary.ensureCombined(TOETS);
  return {n: b.length, last: b[4] && b[4].tests.map(t => t.id), block: TOETS.some(t => t.id === 'block_a12-17-20_v171'), a11: LerenTestLibrary.blocks(TOETS, 'a11').length} });
 assert.deepEqual(lib, {n: 5, last: ['course_wonendiensten_v2'], block: true, a11: 2});
 // topics: the chapter card is in the A1.2 list
 await p.evaluate(() => { curLevel = 'a12'; buildNav() }); assert.match(await p.locator('#catNav').textContent(), /Житло і послуги/);
 // a shared card counts once in the learned words
 const learned = await p.evaluate(() => { const a = learnedCount(); stateFor('hom_1').known = true; return learnedCount() - a }); assert.equal(learned, 1);
 // Belgian card: note under the meaning in the interface language
 const note = await p.evaluate(() => { item = DATA.bwwonen1.items.find(x => x.id === 'bw_lavabo'); const d = document.createElement('div'); renderStudyControls(d); return d.querySelector('.word-note')?.textContent });
 assert.equal(note, 'Бельгійське слово · стандартна нідерландська: de wastafel');
 const plain = await p.evaluate(() => { item = DATA.bwwonen1.items.find(x => x.id === 'bw_kelder'); const d = document.createElement('div'); renderStudyControls(d); return d.querySelectorAll('.word-note').length });
 assert.equal(plain, 0, 'no note on an ordinary card');
 // the lesson reopens after a reload
 await p.evaluate(() => { currentCat = 'wonendiensten'; tab = 'bwdokter2'; saveStore() }); await p.reload();
 await p.waitForFunction(() => typeof addXP === 'function' && window.learningPath, null, {timeout: 30000});
 assert.deepEqual(await p.evaluate(() => [currentCat, tab, curLevel]), ['wonendiensten', 'bwdokter2', 'a12']);
 assert.deepEqual(errors, []);
 await app.close();
 console.log('PASS: book 2 in the app — A1.2 chapter before A2 in the topics, learning path (every card) and tests (15 questions), 12 sentences, 5 dialogues, one card in two topics counted once, Belgian note on the card, saved lesson reopens, no errors');
})().catch(e => { console.error(e); process.exit(1) });
