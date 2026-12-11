// Release 281 · B2 (audit 279): the checkbox «let Lexi use my name in the AI chat» did nothing (the name is never sent
// to the AI service; the privacy policy keeps it on the device). It is gone from all three places where the name is
// entered (first-run onboarding, the «we already know each other» card on Today, the profile), in uk/en/fr/ar, and the
// note says plainly where the name is used. Saving the profile over an old record with forAI:true stores forAI:false.
// Chromium, localhost, synthetic learner, no network.
const assert = require('node:assert/strict'), {start} = require('./lib/local-app.cjs');
const NOTE = {uk: /AI-розмову, акаунт і резервні копії воно не потрапляє/, en: /never goes to the AI chat, your account or backups/, fr: /jamais envoyé au chat IA/, ar: /لا يُرسل أبداً إلى محادثة الذكاء الاصطناعي/};
(async () => {
 const seen = [];
 for (const lang of ['uk', 'en', 'fr', 'ar']) {
  const s = await start({poly_ui: lang, leren_learner_name: JSON.stringify({name: 'Synthetic', forAI: true})}), p = await s.tab();
  const r = await p.evaluate(lang => {
   const T = LerenToday, out = {};
   const check = (where, root) => { out[where] = {boxes: root.querySelectorAll('input[type=checkbox]').length, note: [...root.querySelectorAll('.td-note')].map(n => n.textContent).join(' ')} };
   // onboarding, step 2 (the name)
   const d = T.onboarding({lang, langs: [[lang, lang]], setLang: l => l, courses: [['nl', 'Nederlands', '']], onDone() {}});
   d.querySelector('[data-action=next]').click(); check('onboarding', d); d.close?.(); d.remove();
   // the «we already know each other» card → «enter the name»
   const box = document.createElement('div'); document.body.appendChild(box);
   T.home(box, {lang, name: '', topic: '', steps: [], minutes: 0, mode: 'start', position: null, review: 0, lessonLabel: '', stats: {streak: 0, min: 0, goal: 10, pct: 0, course: 'nl'}, lexi: {available: false, onOpen() {}}, ask: {onSave() {}, onLater() {}}, onStart() {}, onLearn() {}});
   box.querySelector('[data-action=name]').click(); check('ask', box); box.remove();
   // the profile, as the app opens it
   openProfile(); const prof = document.querySelector('dialog.td-profile'); check('profile', prof);
   prof.querySelector('[data-action=save-profile]').click(); out.stored = JSON.parse(localStorage.getItem('leren_learner_name')); prof.close?.();
   return out;
  }, lang);
  await s.close();
  for (const where of ['onboarding', 'ask', 'profile']) {
   assert.equal(r[where].boxes, 0, `${lang} ${where}: no AI-consent checkbox`);
   assert.match(r[where].note, NOTE[lang], `${lang} ${where}: the note says the name does not reach the AI, the account or backups`);
  }
  assert.deepEqual(r.stored, {name: 'Synthetic', forAI: false}, `${lang}: saving the profile clears an old consent`);
  seen.push(lang);
 }
 console.log(`PASS: name stays local — no AI-consent checkbox in onboarding, Today card or profile (${seen.join('/')}), clear note, old consent cleared on save`);
})().catch(e => { console.error(e.message || e); process.exit(1) });
