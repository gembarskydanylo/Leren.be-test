#!/usr/bin/env node
// TEST-052 · image generation pack for the concepts that have no correct picture (data/picture-library.json:
// review «incorrect» or «missing», a picture needed). NOTHING IS GENERATED HERE: this writes the prompts for a person to
// run in ChatGPT (or any image tool whose licence lets the project own the result), in batches of 25.
//
//   node tools/images/generation-pack.cjs   → docs/image-generation/test-052/{pack.json, pack.csv, batch-NN.md, README.md}
//
// Then: save each result as <concept-id>.png in one folder → node tools/images/import-generated.cjs <folder>
//       → node tools/images/verify-generated.cjs. See the README written next to the batches.
'use strict';
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(__dirname, '../..'), OUT = path.join(root, 'docs/image-generation/test-052');
const lib = JSON.parse(fs.readFileSync(path.join(root, 'data/picture-library.json'), 'utf8'));
const audit = new Map(JSON.parse(fs.readFileSync(path.join(root, 'data/picture-audit.json'), 'utf8')).cards.map(c => [c.id, c]));

// Hand-written compositions: the wrong pictures the owner reported, and words whose meaning a template would miss.
const HAND = {
 conducteur: 'a train conductor in a plain dark-blue uniform (no real company logo) checking a passenger\'s ticket with a hand-held scanner inside a Belgian train carriage',
 machinist: 'a train driver seated in the driver\'s cab of a train, hands on the controls, the track visible through the front window',
 passagier: 'several travellers sitting in a train carriage, one clearly in focus looking out of the window',
 fietsenstalling: 'a covered bicycle parking next to a Belgian railway station, many bicycles in racks',
 roltrap: 'a moving escalator in a station, people standing on the steps, the steps clearly visible',
 instappen: 'a person stepping from the platform INTO an open train door (movement towards the train)',
 uitstappen: 'a person stepping OUT of an open train door onto the platform (movement away from the train)',
 toeschouwer: 'spectators sitting in a stadium stand watching a match, seen from behind their shoulders',
 speler: 'a football player in a plain kit (no real club) running with the ball on a pitch',
 vrij: 'a public toilet door with a green «vacant» indicator, a chair or seat that is clearly free — no text',
 bezet: 'a public toilet door with a red «occupied» indicator, clearly locked — no text',
 loket: 'a ticket counter / service desk window with a clerk behind the glass and a customer in front',
 burgemeester: 'a Belgian mayor wearing the tricolour sash (black-yellow-red) over a suit, at a town hall wedding table',
 gemeenteraad: 'a municipal council meeting: councillors around a horseshoe table in a council chamber, one speaking',
 paspoort: 'a closed burgundy passport booklet lying on a table (fictional, no real emblem, no readable text)',
 visum: 'an open passport page with a fictional visa sticker (no readable text, no real emblem)',
 rijbewijs: 'a pink credit-card-sized driving licence card (fictional, no readable data, no real photo) next to car keys',
 matrak: 'a police baton (truncheon) lying on a table, alone, clearly the main object',
 gummistok: 'a black rubber police baton lying on a table, alone, clearly the main object',
 advocaat: 'a lawyer in a black court robe with white bands speaking in a courtroom',
 cel: 'a small prison cell seen through open bars: a bed, a toilet, a barred window',
 alcoholtest: 'a police officer holding a breathalyser device while a driver blows into it through the car window',
 takelwagen: 'a tow truck lifting and towing a broken-down car on a road',
 kettingbotsing: 'a multi-car pile-up on a motorway: four or five cars crashed into each other in a row, no injured people shown',
 wielklem: 'a yellow wheel clamp locked on the front wheel of a parked car (close-up of the wheel)',
 parkeerklem: 'a yellow wheel clamp locked on the front wheel of a parked car (close-up of the wheel)',
 bibliothecaris: 'a librarian at the library desk scanning a book for a visitor, shelves of books behind',
 lidkaart: 'a library membership card (fictional, no readable data) held next to a book at a library desk',
 atlas: 'a thick printed atlas book lying open on a table, showing coloured maps on both pages',
 vestiaire: 'a cloakroom counter in a theatre: an attendant hanging a coat on a rack with numbered hangers',
 garderobe: 'a cloakroom counter in a theatre: an attendant hanging a coat on a rack with numbered hangers',
 dansvoorstelling: 'a dance performance on a theatre stage: several dancers performing, audience silhouettes in front'
};
const word = c => { const nl = (c.words.nl || []).map(id => audit.get(id)).filter(Boolean)[0], any = audit.get(Object.values(c.words)[0][0]); return {nl, any} };
const kind = (nl, en) => {
 const w = String(nl && nl.word || '').trim(), e = String(en || '');
 if (nl && /^(bw)?(lichaam|bod|tandarts|zh)|^bwdokter/.test(nl.tab) && /^(de|het) /.test(w)) return 'body';
 if (/^(de|het) /.test(w)) return /\b(er|ster|ist|aris|eur|ent|man|vrouw|arts)$/.test(w) || /\b(person|man|woman|worker|officer|driver|player|teacher|doctor|nurse|clerk|-er)\b/.test(e) ? 'person' : 'thing';
 if (/en$/.test(w) && !/\s/.test(w)) return 'action';
 if (/^[a-zë]+$/.test(w)) return 'quality';
 return 'scene';
};
const TEMPLATE = {
 person: m => `one adult who is clearly a ${m} at work, doing the typical task of that job, in an everyday Belgian setting`,
 thing: m => `a clear picture of ${m}: it is the main subject, large, centred and fully visible, on a simple everyday background (a Belgian home, street, shop or office as fits)`,
 body: m => `a clear, friendly picture for a language lesson about health: the ${m} of an adult, that part of the body (or that health item) clearly shown, in focus and easy to recognise`,
 action: m => `one adult clearly doing this action: ${m}; the action is obvious at first sight, everyday Belgian setting`,
 quality: m => `a simple everyday scene that makes the meaning «${m}» obvious at first sight, with one main subject`,
 scene: m => `a simple everyday Belgian scene that shows «${m}» at first sight, with one main subject`
};
const STYLE = 'Realistic photograph style, natural light, 4:3 landscape, the subject large and centred so it reads on a phone screen at 360 px wide; any people are ordinary adults of diverse backgrounds; contemporary Belgium (Flanders / Brussels).';
const NEGATIVE = 'No text, letters, numbers or signs with writing; no logos, brand names or real company uniforms; no watermark or signature; no real person or celebrity; no real documents (any card or passport is fictional, with no readable data); no flags except a Belgian mayor\'s sash; no gore, no weapon in use, nobody in distress; no cartoon, no 3D emoji style; no collage, one picture only.';
const items = lib.concepts.filter(c => (c.review === 'incorrect' || c.review === 'missing') && c.need !== 'none').map(c => {
 const {nl, any} = word(c), en = c.meaning.en.replace(/\s*\((be|nl)\)/g, ''), base = String(nl ? nl.word : any.word).replace(/^(de|het) /, '').toLowerCase();
 const k = kind(nl, en), hand = HAND[base];
 return {concept: c.id, file: c.id + '.png', words: c.words, nl: nl ? nl.word : '', en, uk: c.meaning.uk, kind: k, wrongBefore: (c.hidden || []).map(id => audit.get(id).picture).filter((v, i, a) => a.indexOf(v) === i),
  composition: hand || TEMPLATE[k](en), handWritten: !!hand, prompt: `${hand || TEMPLATE[k](en)}. ${STYLE}`, negative: NEGATIVE,
  alt: {uk: c.meaning.uk, en}, priority: Object.values(c.words).flat().some(id => id.startsWith('bw_')) ? (hand ? 1 : 2) : 3};
}).sort((a, b) => a.priority - b.priority || a.concept.localeCompare(b.concept));
fs.mkdirSync(OUT, {recursive: true});
for (const f of fs.readdirSync(OUT)) if (/^batch-\d+\.md$/.test(f)) fs.unlinkSync(path.join(OUT, f));
const batches = []; for (let i = 0; i < items.length; i += 25) batches.push(items.slice(i, i + 25));
batches.forEach((b, n) => { b.forEach((it, j) => { it.batch = n + 1; it.n = j + 1 });
 const md = [`# TEST-052 · batch ${String(n + 1).padStart(2, '0')} of ${batches.length} (${b.length} pictures)`, '',
  'Paste ONE prompt at a time. Save the result as the file name shown (PNG, at least 1024 px wide). Reject a picture that has any text, logo or watermark, or that shows another thing than the meaning.', '',
  ...b.flatMap(it => [`## ${it.n}. \`${it.file}\` — ${it.nl || Object.values(it.words)[0][0]} · ${it.en} · ${it.uk}`, '', '```', `${it.prompt}\nAvoid: ${it.negative}`, '```', it.wrongBefore.length ? `_Before: ${it.wrongBefore.join('; ')} (hidden — it showed another thing)._` : '', ''])].join('\n');
 fs.writeFileSync(path.join(OUT, `batch-${String(n + 1).padStart(2, '0')}.md`), md);
});
fs.writeFileSync(path.join(OUT, 'pack.json'), JSON.stringify({version: 1, generated: false, note: 'Prompts only. No picture in this pack has been generated yet.', style: STYLE, negative: NEGATIVE, count: items.length, batches: batches.length, items}, null, 1));
const q = v => /[",\n]/.test(String(v ?? '')) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v ?? '');
const cols = ['batch', 'n', 'file', 'concept', 'nl', 'en', 'uk', 'kind', 'priority', 'handWritten', 'composition'];
fs.writeFileSync(path.join(OUT, 'pack.csv'), [cols.join(','), ...items.map(it => cols.map(k => q(it[k])).join(','))].join('\n') + '\n');
console.log(`pack: ${items.length} prompts in ${batches.length} batches (${items.filter(i => i.handWritten).length} hand-written compositions)`);
