// Release 282 · D-4 (post-281 screen triage): on privacy.html the update date and the language note were 90 % white on the
// brand orange, 2.85:1, and the white title 3.2:1. The orange stays (owner decision 2026-12-03: keep the LerenBe palette);
// its text is now the brand ink. Checked in the light and the dark system theme (the page follows prefers-color-scheme),
// uk / en / fr / ar, phone 360 and computer 1280 px:
//  - the hero keeps the brand orange #EB6A00 and every text in it (title, date, note) is at least 4.5:1;
//  - every shared page check passes (tests/lib/ui-checks.cjs: contrast, cut, small, overlap, names, NaN…); by design the
//    policy is English / Ukrainian / Dutch only, so the bilingual «Видалення акаунта й даних · Delete…» heading (I-1) and a
//    French / Arabic interface opening the English left-to-right policy with a note (I-2) are the only findings allowed.
// Chromium, localhost, synthetic learner, no network. Not a real phone.
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs'), {inspect, watch, findings} = require('./lib/ui-checks.cjs');
const ORANGE = 'rgb(235, 106, 0)';
const ratios = () => {
 const lin = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 };
 const rgb = s => (s.match(/[\d.]+/g) || []).map(Number);
 const L = ([r, g, b]) => .2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b);
 const hero = document.querySelector('.hero'), bg = rgb(getComputedStyle(hero).backgroundColor);
 const out = {bg: getComputedStyle(hero).backgroundColor, texts: []};
 for (const el of hero.querySelectorAll('h1, p')) {
  if (!el.getClientRects().length || !el.textContent.trim()) continue;
  const c = rgb(getComputedStyle(el).color), a = c[3] ?? 1, fg = c.slice(0, 3).map((v, i) => v * a + bg[i] * (1 - a));
  const [hi, lo] = [L(fg), L(bg)].sort((x, y) => y - x);
  out.texts.push({id: el.id || el.tagName.toLowerCase(), text: el.textContent.trim().slice(0, 40), ratio: Math.round((hi + .05) / (lo + .05) * 100) / 100});
 }
 return out;
};
(async () => {
 const bad = [], seen = [];
 for (const lang of ['uk', 'en', 'fr', 'ar']) {
  const s = await start({poly_ui: lang});
  try {
   for (const scheme of ['light', 'dark']) for (const w of [360, 1280]) {
    const tag = `${lang}@${w} ${scheme}`, page = await s.ctx.newPage(), errors = watch(page);
    await page.emulateMedia({colorScheme: scheme}); await page.setViewportSize({width: w, height: 800});
    await page.goto(s.base + 'privacy.html'); await page.waitForLoadState('load'); await page.waitForTimeout(300);
    const m = await page.evaluate(ratios);
    if (m.bg !== ORANGE) bad.push(`${tag}: the hero lost the brand orange (${m.bg})`);
    const ids = m.texts.map(t => t.id);
    if (!ids.includes('h1') || !ids.includes('updated') || (['fr', 'ar'].includes(lang) && !ids.includes('langNote'))) bad.push(`${tag}: hero texts not all measured: ${ids}`);
    for (const t of m.texts) if (!(t.ratio >= 4.5)) bad.push(`${tag}: ${t.id} «${t.text}» ${t.ratio}:1 on the orange (needs 4.5:1)`);
    const r = await inspect(page, {lang});
    r.cyr = r.cyr.filter(f => !/Delete your account/.test(f)); // I-1: the deletion heading is bilingual on purpose
    // I-2: in fr / ar the policy is the English page (lang=en, left to right) with a note in the interface language
    r.rtl = r.rtl.filter(f => !(['fr', 'ar'].includes(lang) && f === `html lang=en for a ${lang} interface`) && !(lang === 'ar' && f === 'Arabic interface but dir=ltr'));
    for (const f of findings(r)) bad.push(`${tag}: ${f}`);
    for (const e of errors) bad.push(`${tag}: ${e}`);
    seen.push(`${tag} ${m.texts.map(t => t.id + ' ' + t.ratio).join(', ')}`);
    await page.close();
   }
  } finally { await s.close() }
 }
 if (bad.length) { console.log(bad.join('\n')); assert.fail(bad.length + ' problem(s) on privacy.html') }
 console.log('PASS: privacy.html keeps the brand orange, every hero text ≥ 4.5:1 and every page check passes — ' + seen.join('; '));
})().catch(e => { console.error(e); process.exit(1) });
