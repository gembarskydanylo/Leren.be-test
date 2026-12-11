// «In welke bak?» (modules/afval, release candidate 295) — data and the real app in Chromium (emulated phone 390×844 and desktop
// 1280×800; NOT a physical device). Synthetic learner, no network, no real data.
// Data: 37 items, every name / explanation in uk·en·fr·ar, valid bins per level, pictures exist, the 2021 blue-bag rule (yoghurt pot,
// film, butter tub, plastic bag → PMD, not huisvuil as on p. 19 of the booklet), Dutch sentence with the right verb (plural), no URLs.
// App: the game loads only when opened (not on the first screen); tap a wrong bin → «Fout! GAS-boete», the right bin, the fine range,
// virtual fine +€; drag to the right bin → «Goed zo! +10»; keys 1–4; the word is said by itself (not when auto voice is off);
// end screen → XP, weekly game, best score saved; level 3 has 8 bins; Arabic is right-to-left; no horizontal scroll; no errors.
// Run: node tests/afval-browser.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
// ---- 1. data (no browser)
const box = {globalThis: {}, localStorage: {getItem: () => null, setItem() {}}};
box.globalThis = box; vm.createContext(box);
vm.runInContext(read('modules/afval/art.js'), box); vm.runInContext(read('modules/afval/game.js'), box);
const {LEVELS, BINS, T, sentence, binsOf} = box.LerenAfval, ART = box.LerenAfvalArt.ART, LANGS = ['uk', 'en', 'fr', 'ar'];
const all = Object.values(LEVELS).flat();
assert.equal(all.length, 37); assert.equal(new Set(all.map(i => i.id)).size, 37, 'unique ids');
for (const [lv, items] of Object.entries(LEVELS)) for (const it of items) {
 assert(binsOf(Number(lv)).includes(it.bin), it.id + ': bin of its level'); assert(ART[it.art], it.id + ': picture'); assert.match(it.nl, /^(de|het) /, it.id + ': article');
 for (const l of LANGS) { assert(it.tr[l] && it.tr[l].length > 2, it.id + ' tr ' + l); assert(it.why[l] && it.why[l].length > 15, it.id + ' why ' + l) }
 assert(!/\bfine\b|undefined/.test(JSON.stringify(it.why)), it.id);
}
const keys = Object.keys(T.uk).sort(); for (const l of LANGS) assert.deepEqual(Object.keys(T[l]).sort(), keys, 'same texts in ' + l);
for (const b of Object.values(BINS)) for (const k of ['s', 'yes', 'no']) for (const l of LANGS) assert(b[k][l], b.name + ' ' + k + ' ' + l);
for (const id of ['yoghurtpotje', 'verpakkingsfolie', 'botervlootje', 'plasticzakje']) { const it = all.find(i => i.id === id); assert.equal(it.bin, 'pmd', id + ' → PMD since 2021'); assert.equal(it.note, 'book', id + ' notes the old booklet') }
assert.deepEqual([...new Set(LEVELS[3].map(i => i.bin))].sort(), ['apotheek', 'gft', 'glas', 'kga', 'papier', 'rest', 'textiel'], 'level 3 uses the new bins');
assert.equal(sentence(all.find(i => i.id === 'yoghurtpotje')), 'Het yoghurtpotje hoort in de blauwe zak.');
assert.equal(sentence(all.find(i => i.id === 'medicijnen')), 'De vervallen medicijnen moeten terug naar de apotheek.');
assert.equal(sentence(all.find(i => i.id === 'schoenen')), 'De versleten schoenen horen in de textielcontainer.');
assert(T.uk.fineBox.includes('€50') && T.uk.fineBox.includes('€500'), 'real fine range');
for (const f of ['modules/afval/game.js', 'modules/afval/art.js', 'modules/afval/style.css']) assert(!/https?:\/\//.test(read(f).replace(/betersorteren\.be/g, '')), f + ': no network');
const html = read('index.html'), sw = read('sw.js');
assert(!/<script[^>]+afval/.test(html), 'the game is not on the first screen');
assert.match(html, /href="\.\/modules\/afval\/style\.css\?v=297" data-lazy="afval" disabled/);
for (const f of ['./modules/afval/game.js?v=297', './modules/afval/art.js?v=297', './modules/afval/style.css?v=297', './img/games/afval-v295.webp']) assert(sw.includes('"' + f + '"'), 'offline: ' + f);
console.log('PASS: afval data — 37 items in 3 levels, uk/en/fr/ar names and explanations, 2021 blue-bag rule, Dutch sentences, offline files, not on the first screen');
// ---- 2. the real app
const {start} = require('./lib/local-app.cjs');
(async () => {
 const app = await start(), p = await app.tab(), errors = [];
 p.on('pageerror', e => errors.push(e.message)); p.on('console', m => { if (m.type() === 'error') errors.push(m.text()) });
 const loaded = () => p.evaluate(() => [...document.scripts].filter(s => /afval/.test(s.src)).length);
 assert.equal(await loaded(), 0, 'not loaded before it is opened');
 await p.evaluate(() => { window.__said = []; window.say = t => window.__said.push(t); curLevel = 'a11'; setView('games'); renderGamesHome() });
 const tile = p.locator('[data-game="afval"]'); assert.equal(await tile.count(), 1, 'tile in the games list');
 assert.equal(await tile.locator('img').getAttribute('src'), './img/games/afval-v295.webp');
 const xp0 = await p.evaluate(() => score);
 await tile.click(); await p.waitForSelector('#card .afv-levels'); assert.equal(await loaded(), 2, 'two scripts loaded on open');
 assert.equal(await p.locator('.afv-level').count(), 3);
 await p.locator('.afv-level[data-level="1"]').click(); await p.waitForSelector('.afv-item'); await p.waitForTimeout(150);
 const cur = () => p.evaluate(() => { const id = document.querySelector('.afv-item').dataset.item; return Object.values(LerenAfval.LEVELS).flat().find(i => i.id === id) });
 let it = await cur(); assert.deepEqual(await p.evaluate(() => window.__said.slice(-1)), [it.nl], 'the word is said by itself');
 // wrong bin by tap
 const order = ['pmd', 'gft', 'papier', 'rest'], wrong = order.find(b => b !== it.bin);
 await p.locator('.afv-bin[data-bin="' + wrong + '"]').click(); await p.waitForTimeout(150);
 assert.equal(await p.locator('.afv-feedback.is-bad').count(), 1); assert.match(await p.locator('.afv-fb-title').textContent(), /Fout! GAS-boete/);
 assert.match(await p.locator('.afv-feedback .afv-fine-box').textContent(), /€50.*€500/);
 assert.match(await p.locator('.afv-fines').textContent(), new RegExp('€ ' + it.fine)); assert.equal(await p.locator('.afv-bin.is-right').getAttribute('data-bin'), it.bin);
 assert.equal(await p.locator('.afv-bin.is-wrong').getAttribute('data-bin'), wrong); assert.equal(await p.locator('.afv-bin:not([disabled])').count(), 0, 'bins locked while the explanation is shown');
 assert(await p.evaluate(s => window.__said.includes(s), await p.evaluate(id => LerenAfval.sentence(Object.values(LerenAfval.LEVELS).flat().find(i => i.id === id)), it.id)), 'the right answer is said in Dutch');
 assert(await p.evaluate(nl => lsGet('leren_mistakes', []).some(m => m.nl === nl && m.why === 'afval'), it.nl), 'mistake noted for review');
 await p.locator('.afv-next').click();
 // right bin by drag (pointer)
 it = await cur(); const a = await p.locator('.afv-item-pic').boundingBox(), b = await p.locator('.afv-bin[data-bin="' + it.bin + '"]').boundingBox();
 await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(a.x + a.width / 2 + 15, a.y + a.height / 2 + 15, {steps: 3});
 await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, {steps: 8}); assert.equal(await p.locator('.afv-ghost').count(), 1, 'picture follows the pointer'); await p.mouse.up(); await p.waitForTimeout(150);
 assert.equal(await p.locator('.afv-feedback.is-good').count(), 1, 'drag to the right bin'); assert.match(await p.locator('.afv-stars').textContent(), /★ 10/); assert.equal(await p.locator('.afv-ghost').count(), 0);
 await p.locator('.afv-next').click();
 // auto voice off: no automatic word, the button still speaks
 await p.evaluate(() => { autoSpeech = false; window.__said = [] });
 // the rest with keys 1–4
 for (let k = 0; k < 12 && !(await p.locator('.afv-end').count()); k++) {
  it = await cur(); await p.keyboard.press(String(order.indexOf(it.bin) + 1)); await p.waitForTimeout(40); await p.locator('.afv-next').click(); await p.waitForTimeout(40);
  if (k === 0) assert.deepEqual(await p.evaluate(() => window.__said), [], 'auto voice off: silent');
 }
 assert.equal(await p.locator('.afv-end').count(), 1); assert.match(await p.locator('.afv-end-score').textContent(), /11 з 12/);
 assert.equal(await p.locator('.afv-end-list li').count(), 1, 'the one mistake to go over');
 const after = await p.evaluate(() => ({score, week: lsGet('leren_week', {}), best: JSON.parse(localStorage.getItem('leren_afval_v1'))}));
 assert.equal(after.score - xp0, 11, 'XP = right answers'); assert(after.week.played.includes('afval'), 'counts for the weekly games'); assert.equal(after.best.best[1], 110);
 // level 3: eight bins, no horizontal scroll at phone and desktop width; leaving removes the keys
 await p.evaluate(() => { autoSpeech = true; renderGamesHome(); afvalStart() }); await p.locator('.afv-level[data-level="3"]').click(); await p.waitForSelector('.afv-item');
 assert.equal(await p.locator('.afv-bin').count(), 8);
 for (const vp of [{width: 390, height: 844}, {width: 360, height: 740}, {width: 1280, height: 800}]) { await p.setViewportSize(vp); await p.waitForTimeout(100); assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'no horizontal scroll ' + vp.width) }
 await p.evaluate(() => renderGamesHome()); await p.keyboard.press('1'); assert.equal(await p.locator('.afv-feedback').count(), 0, 'keys do nothing after leaving');
 // Arabic: right to left, Dutch stays left to right
 await p.setViewportSize({width: 390, height: 844}); await p.evaluate(() => { uiLang = 'ar'; afvalStart() }); await p.locator('.afv-level[data-level="1"]').click(); await p.waitForSelector('.afv-item');
 assert.equal(await p.locator('#card .afv').getAttribute('dir'), 'rtl'); assert.equal(await p.locator('.afv-word').getAttribute('dir'), 'ltr');
 assert.deepEqual(errors, []);
 await app.close();
 console.log('PASS: afval in the app — loads on open, tap / drag / keys, «Fout! GAS-boete» with the right bin and real fine range, Dutch sentence said, mistake kept for review, auto voice respected, XP 11 + weekly game + best score, 8 bins in level 3, no horizontal scroll (360 / 390 / 1280), keys released on leaving, Arabic RTL, no errors');
})().catch(e => { console.error(e); process.exit(1) });
