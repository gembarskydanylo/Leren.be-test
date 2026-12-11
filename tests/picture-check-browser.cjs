// TEST-052: semantic picture check and synonym options, in the real app (synthetic learner, localhost only, no network).
// - every id in modules/card-art/check.js is a real card (no stale ids), the audit file agrees with the module;
// - the wrong pictures the owner reported (conducteur → ticket, roltrap → lift, …) are hidden: no icon, picture 'none';
// - a hidden card's question shows no picture (not a picture borrowed from a word with similar text);
// - per card fallback: a topic with one card without 3D still shows 3D for the others;
// - listening / review: the word's picture appears only after the answer (it would give the meaning away);
// - synonyms and BE/NL variants (vestiaire/garderobe, wielklem/parkeerklem, matrak/gummistok, zijaanzicht/profiel,
//   boete/bekeuring/bon) are never offered as a wrong answer next to each other, in the quiz and in the learning path;
// - the hand-picked gap distractors of book 2 are never a synonym of the answer.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const {start, root} = require('./lib/local-app.cjs');
const audit = JSON.parse(fs.readFileSync(path.join(root, 'data/picture-audit.json'), 'utf8'));
const src = fs.readFileSync(path.join(root, 'modules/card-art/check.js'), 'utf8');
const set = name => new Set(JSON.parse(src.match(new RegExp('const ' + name + '=new Set\\((\\[.*?\\])\\);'))[1]));
const BAD = set('BAD'), OK = set('OK');
const REPORTED = ['bw_conducteur', 'bw_machinist', 'bw_passagier', 'bw_fietsenstalling', 'bw_roltrap', 'bw_instappen', 'bw_uitstappen', 'bw_toeschouwer', 'bw_speler', 'bw_vrij', 'bw_bezet', 'gem_11', 'bw_burgemeester', 'bw_gemeenteraad', 'gem_7', 'art_paspoort', 'bw_visum', 'bw_rijbewijs', 'bw_matrak', 'bw_gummistok', 'bw_advocaat', 'bw_cel', 'bw_alcoholtest', 'bw_takelwagen', 'bw_kettingbotsing', 'bw_wielklem', 'bw_parkeerklem', 'bw_bibliothecaris', 'bw_lidkaart', 'bw_atlas', 'bw_vestiaire', 'bw_garderobe', 'bw_dansvoorstelling'];
const GROUPS = [['bw_vestiaire', 'bw_garderobe'], ['bw_wielklem', 'bw_parkeerklem'], ['bw_matrak', 'bw_gummistok'], ['bw_zijaanzicht', 'bw_profiel'], ['bw_boete', 'bw_bekeuring', 'bw_bon']];

(async () => {
 // The audit file and the runtime module say the same thing.
 const byStatus = s => new Set(audit.cards.filter(c => c.status === s).map(c => c.id));
 assert.deepEqual([...byStatus('incorrect')].sort(), [...BAD].sort(), 'BAD = incorrect cards of data/picture-audit.json');
 assert.deepEqual([...byStatus('approved')].sort(), [...OK].sort(), 'OK = approved cards of data/picture-audit.json');
 for (const id of BAD) assert.ok(!OK.has(id), id + ' is both wrong and approved');
 for (const id of REPORTED) assert.ok(BAD.has(id), 'reported wrong picture still shown: ' + id);

 // Hand-picked gap distractors of book 2 are never a synonym of the answer.
 const book = fs.readFileSync(path.join(root, 'modules/book-words/data.js'), 'utf8');
 const nlOf = {}; for (const l of book.split('\n')) { const m = /^(bw_[a-z0-9_]+)\|(?:de |het )?([^|]+)\|/.exec(l); if (m) nlOf[m[1]] = m[2] }
 const groupOf = w => GROUPS.find(g => g.some(id => nlOf[id] === w));
 let gaps = 0;
 for (const m of book.matchAll(/\['(gap|n|w)', '((?:[^'\\]|\\.)*)', '([^']+)', '([^']+)', '([^']+)'(?:, '([^']+)')?\]/g)) {
  gaps++; const [answer, ...wrong] = m[1] === 'gap' ? m.slice(3, 7) : m.slice(2, 6).map(id => nlOf[id]);
  const g = groupOf(answer); if (!g) continue;
  for (const d of wrong) assert.ok(!g.some(id => nlOf[id] === d), 'question «' + answer + '» offers its synonym «' + d + '» as wrong');
 }
 assert.ok(gaps > 5, 'book 2 test questions found: ' + gaps);

 const app = await start(), p = await app.tab(), errors = [];
 p.on('pageerror', e => errors.push(String(e)));
 try {
  await p.waitForFunction(() => window.LerenPictureCheck && DATA.bwstation, null, {timeout: 30000});
  const r = await p.evaluate(({REPORTED}) => {
   const all = new Map(); for (const t of Object.values(DATA)) for (const i of t.items || []) all.set(i.id, i);
   const shown = [...all.values()].filter(i => i.picture === 'none' && i.icon).map(i => i.id);
   const reported = REPORTED.map(id => [id, all.get(id) && all.get(id).icon, all.get(id) && all.get(id).picture]);
   const q = questionPicture(all.get('bw_conducteur'));
   const qTest = questionPicture({q: {uk: 'Де кондуктор?'}, opts: ['de conducteur'], ok: 0}, {test: true});
   // Per card: a topic where not every emoji has a 3D picture still gives 3D to the cards that have one.
   const mixed = Object.entries(DATA).filter(([, t]) => { const it = (t.items || []).filter(i => i.icon); return it.some(i => String(i.icon).includes('card-3d')) && it.some(i => !String(i.icon).startsWith('<')) }).map(([k]) => k);
   return {ids: [...all.keys()], shown, reported, q: {tag: q.tagName, hidden: q.hidden}, qTest: qTest.outerHTML.slice(0, 80), mixed: mixed.length};
  }, {REPORTED});
  const ids = new Set(r.ids);
  for (const id of BAD) if (!id.includes(':')) assert.ok(ids.has(id), 'stale id in check.js: ' + id);
  for (const id of OK) if (!id.includes(':')) assert.ok(ids.has(id), 'stale id in check.js: ' + id);
  assert.deepEqual(r.shown, [], 'a hidden card still has an icon');
  for (const [id, icon, pic] of r.reported) { assert.equal(icon, '', id + ' keeps its wrong picture'); assert.equal(pic, 'none', id) }
  assert.equal(r.q.tag, 'SPAN'); assert.equal(r.q.hidden, true, 'hidden card: its question shows no picture');
  assert.ok(!/ticket|🎫|card-3d/.test(r.qTest) || /hidden/.test(r.qTest), 'a test question about the conductor borrows no wrong picture: ' + r.qTest);
  assert.ok(r.mixed > 0, 'per card 3D: at least one topic mixes 3D and emoji cards');

  // English and French packs: their wrong pictures are hidden when the course loads.
  const courses = await p.evaluate(async () => { const out = {}; for (const l of ['en', 'fr']) { await LerenCourses.load(l); const d = LerenCourseData[l].data; LerenPictureCheck.applyData(d); const items = Object.values(d).flatMap(t => t.items || []); out[l] = {n: items.length, ids: items.map(i => i.id), bad: items.filter(i => i.picture === 'none' && i.icon).length} } return out });
  for (const l of ['en', 'fr']) {
   assert.equal(courses[l].bad, 0, l + ': a hidden card keeps its icon');
   const own = new Set(courses[l].ids); for (const id of [...BAD, ...OK]) if (id.startsWith(l + ':')) assert.ok(own.has(id), 'stale id ' + id);
  }

  // «Spell the word»: the picture is the only clue → only exact (approved) pictures.
  const wb = await p.evaluate(() => { const by = new Map(); for (const t of Object.values(DATA)) for (const i of t.items || []) by.set(i.id, i);
   const words = wbCourseWords('a12') || [], all = [...by.values()]; return {n: words.length, notOk: words.filter(w => { const it = all.find(i => i.icon === w[7] && String(i.nl).endsWith(' ' + w[0])); return !it || it.picture !== 'ok' }).map(w => w[0])} });
  assert.ok(wb.n > 20, 'spell-the-word keeps enough words: ' + wb.n); assert.deepEqual(wb.notOk, [], 'spell-the-word uses only approved pictures');

  // Listening and review: the picture of the asked word comes only with the answer.
  const flow = await p.evaluate(() => {
   const out = [];
   for (const m of ['audio', 'review']) {
    mode = m; tab = 'bwstation'; currentCat = LerenBookWords.chapter[0]; deck = DATA.bwstation.items.filter(i => i.picture === 'ok' && !i.gap).slice(0, 1); roundTotal = 1; q = 0; locked = false;
    if (!deck.length) { out.push([m, 'no approved card']); continue }
    globalThis.speechSynthesis && speechSynthesis.cancel(); nextQuestion();
    const pic = document.querySelector('#card [data-after-answer]'), before = pic ? getComputedStyle(pic).display : 'missing';
    document.querySelector('#card .opt[data-ok="1"]').click();
    out.push([m, before, pic ? getComputedStyle(pic).display : 'missing']);
   }
   return out;
  });
  for (const [m, before, after] of flow) { assert.equal(before, 'none', m + ': picture hidden before the answer'); assert.notEqual(after, 'none', m + ': picture shown after the answer') }

  // Quiz options: no synonym next to the answer (200 draws per group member).
  const clash = await p.evaluate(GROUPS => {
   const all = new Map(); for (const t of Object.values(DATA)) for (const i of t.items || []) all.set(i.id, i);
   const bad = []; tab = 'bwpolitie1'; currentCat = LerenBookWords.chapter[0];
   for (const m of ['quiz', 'audio']) { mode = m;
    for (const g of GROUPS) for (const id of g) { const cur = all.get(id); tab = Object.keys(DATA).find(k => DATA[k].items.includes(cur));
     for (let n = 0; n < 200; n++) { const labels = makeOptions(cur).filter(o => !o.ok).map(o => o.label);
      for (const other of g) if (other !== id && labels.includes(m === 'quiz' ? labelFor(all.get(other)) : meaningFor(all.get(other)))) bad.push(m + ':' + id + '→' + other) } } }
   return [...new Set(bad)];
  }, GROUPS);
  assert.deepEqual(clash, [], 'synonym offered as a wrong answer');
  assert.deepEqual(errors, []);
  console.log('PASS picture check: ' + BAD.size + ' wrong pictures hidden, ' + OK.size + ' approved; reported examples hidden; answer pictures after the answer; synonyms never wrong options');
 } finally { await app.close() }
})().catch(e => { console.error(e); process.exit(1) });
