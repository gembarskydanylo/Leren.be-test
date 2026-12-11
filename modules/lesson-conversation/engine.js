/* Conversation Engine 2.0 (release 292): local answer checking for the guided conversations.
   One pure function, evaluate(turn, text), shared by every dialogue (chapter dialogues in content.js, lesson dialogues
   in lessons.js) and reusable for other target languages: the language data (normalisation variants, negation words,
   intents) sits in LANGS, the turn data (accept pattern, short answers, notes) in the dialogue files.
   Result statuses:
    correct                    — the answer fits the turn
    correct_with_minor_errors  — it fits after a small fix (spelling of a key word, a known verb form, wrong time of day…)
    needs_clarification        — only the question was repeated, a denial («Ik heet niet …»), or not in Dutch
    off_topic                  — a recognisable Dutch answer to another question (e.g. where you live instead of your name)
    unverified                 — the app cannot judge it. Never counted as wrong: the AI may check it (when online and
                                 allowed), otherwise the learner continues without a penalty.
   Not a pronunciation score: speech arrives here as text, so only content and form are judged. */
(() => {
 'use strict';
 const api = globalThis.LerenLessonConversation = globalThis.LerenLessonConversation || {};
 const STATUSES = ['correct', 'correct_with_minor_errors', 'needs_clarification', 'off_topic', 'unverified'];
 // Language data. nl: Standard Dutch plus common Flemish (Belgian) forms, mapped to one spelling before matching.
 const LANGS = {
  nl: {
   variants: [[/\balsteblief(t)?\b/g, 'alstublieft'], [/\balstublief\b/g, 'alstublieft'], [/\bastublieft\b/g, 'alstublieft'], [/\balsjeblief\b/g, 'alsjeblieft'],
    [/\bgoeiedag\b/g, 'goedendag'], [/\bgoeie dag\b/g, 'goedendag'], [/\bgoeiemorgen\b/g, 'goedemorgen'], [/\bgoeiemiddag\b/g, 'goedemiddag'], [/\bgoeienavond\b/g, 'goedenavond'],
    [/\bgoeienacht\b/g, 'goedenacht'], [/\bmerci( wel)?\b/g, 'dank je'], [/\bmerci beaucoup\b/g, 'dank je wel'], [/\bdankjewel\b/g, 'dank je wel'], [/\bdankuwel\b/g, 'dank u wel']],
   negation: /\b(niet|geen|nooit|niemand|niets)\b/,
   // Answers to other common questions: an answer that matches one of these, and not the current turn, is off topic.
   intents: [
    ['greeting', /^(hallo|hoi|dag|goedendag|goedemorgen|goedemiddag|goedenavond)( \p{L}+)?$/u], ['name', /\b(ik heet|mijn naam is)\b/], ['origin', /\bik kom uit\b/], ['home', /\bik woon\b/], ['age', /\bik ben \d+( jaar)?\b|\b\d+ jaar( oud)?\b/],
    ['job', /\bik werk\b/], ['feeling', /^(goed|prima|slecht|moe|ziek)\b|\bhet gaat (goed|slecht|prima)\b/], ['thanks', /\b(dank je|dank u|bedankt)\b/],
    ['bye', /\b(tot ziens|tot morgen|tot straks|doei)\b/], ['time', /\bhet is \d+ uur\b|\bom \d+ uur\b/]],
   // Words a one-word answer cannot be when a name is asked.
   notName: new Set(['ja', 'nee', 'hallo', 'hoi', 'dag', 'goed', 'ik', 'je', 'jij', 'u', 'de', 'het', 'een', 'en', 'is', 'niet', 'wat', 'wie', 'hoe', 'waar', 'sorry', 'pardon', 'dank', 'tot', 'ziens', 'morgen', 'heet', 'naam', 'ben']),
   script: /[A-Za-zÀ-ÿ]/
  }
 };
 const POSITIVE = ['name', 'greeting', 'thanks', 'bye', 'welcome', 'sorry'];
 const CYRILLIC_ARABIC = /[Ѐ-ӿ؀-ۿ]/;
 const base = text => String(text || '').normalize('NFKC').toLowerCase().replace(/[’‘`´]/g, "'").replace(/'/g, '').replace(/[^\p{L}\p{N}\s-]/gu, ' ').replace(/\s+/g, ' ').trim();
 function canon(text, lang = 'nl') { let s = base(text); for (const [re, to] of LANGS[lang].variants) s = s.replace(re, to); return s.replace(/\s+/g, ' ').trim() }
 const sentences = text => String(text || '').split(/(?<=[.!?;…])\s*|\n+/).map(s => s.trim()).filter(Boolean);
 // Levenshtein distance, early exit above 1 (only one-letter slips are treated as spelling).
 function near1(a, b) {
  if (a === b) return true; if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
   if (a[i] === b[j]) { i++; j++; continue }
   if (++edits > 1) return false;
   if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++ }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
 }
 // Words of the accept pattern (3+ letters) are the words a one-letter slip may be fixed to.
 const keywords = turn => [...new Set(String(turn.accept || '').toLowerCase().replace(/\\[bdswBDSW]/g, ' ').match(/[a-zà-ÿ]{3,}/g) || [])];
 const pattern = turn => { try { return new RegExp(turn.accept, 'u') } catch { return /$^/ } };
 const recase = (from, to) => from[0] && from[0] === from[0].toUpperCase() && from[0] !== from[0].toLowerCase() ? to[0].toUpperCase() + to.slice(1) : to;
 // A one-word answer to «Hoe heet je?»: a capitalised word or any word that is not a common Dutch function word.
 function shortOk(kind, sentence, lang) {
  const words = canon(sentence, lang).split(' ').filter(Boolean);
  if (kind === 'name') return words.length >= 1 && words.length <= 3 && words.every(w => /^\p{L}[\p{L}-]*$/u.test(w) && !LANGS[lang].notName.has(w));
  if (kind === 'spelling') return /^(\p{L}[\s.-]*){2,}$/u.test(sentence.trim()) && canon(sentence, lang).replace(/[\s-]/g, '').length >= 2;
  if (kind === 'yesno') return /^(ja|nee|jawel|neen)\b/.test(canon(sentence, lang));
  return false;
 }
 function evaluate(turn, text, opts = {}) {
  const lang = opts.lang || turn.lang || 'nl', L = LANGS[lang] || LANGS.nl, original = String(text || '').trim().slice(0, 300);
  const out = (status, extra = {}) => ({status, original, ...extra});
  if (!original) return out('needs_clarification', {reason: 'empty'});
  if (CYRILLIC_ARABIC.test(original) && !/[a-z]{2,}/i.test(original.replace(/[Ѐ-ӿ؀-ۿ]/g, ''))) return out('needs_clarification', {reason: 'not_target'});
  const q = canon(turn.q, lang), re = pattern(turn), qParts = new Set(sentences(turn.q).map(x => canon(x, lang)).filter(Boolean));
  // 1. The question repeated before the answer («Hoe heet je? Ik heet Danylo!») is set aside, with a gentle tip.
  let echo = false; const rest = [];
  for (const s of sentences(original)) {
   const c = canon(s, lang); if (!c) continue;
   // A line that is itself a fitting answer is kept («Hallo!» → «Hallo!», «Tot morgen!» → «Tot morgen!»).
   if (q && (c === q || qParts.has(c)) && !re.test(c)) { echo = true; continue } // also one sentence of a longer coach line
   if (q && q.length >= 6 && c.startsWith(q + ' ') && !re.test(c)) { echo = true; rest.push(s.slice(s.toLowerCase().indexOf(q.split(' ').pop()) + q.split(' ').pop().length).replace(/^[\s?!.,:;-]+/, '')); continue }
   rest.push(s);
  }
  if (!rest.length) return out('needs_clarification', {reason: 'echo_only', echo});
  const note = echo ? {echo: true} : {};
  const answer = rest.join(' ');
  // 2. Known verb-form slips (ik bent → ik ben …): fixed in place, judged on the fixed sentence.
  let fixed = answer, rule = null;
  for (const [key, value] of Object.entries(api.RULES || {})) for (const [p, replacement] of value.patterns) if (p.test(fixed)) { fixed = fixed.replace(p, m => recase(m, replacement)); rule = rule || key }
  // A denial («Ik heet niet Danylo») is not an answer where a positive statement is asked (a name, a greeting…);
  // elsewhere «niet/geen» is ordinary Dutch («Nee, hij heeft geen kinderen»). A turn may opt in with positive: true.
  const positive = turn.negation !== true && (turn.positive === true || POSITIVE.includes(turn.intent));
  const ok = s => re.test(canon(s, lang)), negated = s => positive && L.negation.test(canon(s, lang));
  const matches = sentences(fixed).filter(ok);
  if (matches.length) {
   if (matches.every(negated)) return out('needs_clarification', {reason: 'negation', ...note});
   if (rule) return out('correct_with_minor_errors', {reason: 'grammar', rule, corrected: fixed, ...note});
   for (const n of turn.notes || []) if (new RegExp(n.re, 'u').test(canon(fixed, lang))) return out(n.kind === 'context' ? 'correct_with_minor_errors' : 'correct', {reason: 'note', note: n, ...(n.better ? {corrected: n.better} : {}), ...note});
   return out('correct', note);
  }
  // 3. Short answers the turn allows («Danylo.», «D-A-N-Y-L-O», «Ja.»).
  if (turn.short && sentences(fixed).length === 1 && shortOk(turn.short, fixed, lang)) return out('correct', {reason: 'short', short: true, ...note});
  // 4. Context notes: a real phrase in the wrong place («Een moment, alstublieft» to «Hallo!») — explain, do not punish.
  for (const n of turn.notes || []) if (new RegExp(n.re, 'u').test(canon(fixed, lang))) return out(n.kind === 'context' ? 'correct_with_minor_errors' : 'needs_clarification', {reason: 'note', note: n, ...(n.better ? {corrected: n.better} : {}), ...note});
  // 5. A one-letter slip in a key word («Ik het Danylo» → «Ik heet Danylo»), only when the fixed sentence then fits.
  const keys = keywords(turn);
  for (const s of sentences(fixed)) {
   const words = s.split(/(\s+)/);
   for (let i = 0; i < words.length; i++) {
    const raw = words[i], w = canon(raw, lang); if (w.length < 2 || keys.includes(w)) continue;
    for (const k of keys) if (near1(w, k)) {
     const tryS = words.map((x, j) => j === i ? raw.replace(/[\p{L}'’-]+/u, recase(raw, k)) : x).join('');
     if (ok(tryS) && !negated(tryS)) return out('correct_with_minor_errors', {reason: 'spelling', fix: {from: raw.replace(/[^\p{L}'’-]/gu, ''), to: k}, corrected: fixed.replace(s, tryS), ...note});
    }
   }
  }
  // 5b. Grammar fix that did not make it fit is still a useful note, but the content is unknown.
  // 6. Off topic: a clear answer to another question.
  const c = canon(fixed, lang), own = turn.intent;
  for (const [intent, ire] of L.intents) if (intent !== own && ire.test(c)) return out('off_topic', {reason: 'intent', intent, ...(rule ? {rule, corrected: fixed} : {}), ...note});
  for (const other of opts.others || []) if (other !== turn && other.accept && pattern(other).test(c)) return out('off_topic', {reason: 'other_turn', ...note});
  return out('unverified', {...(rule ? {rule, corrected: fixed} : {}), ...note});
 }
 // Compatibility for older callers: the three kinds of release ≤ 290.
 function checkResponse(turn, text) {
  const r = evaluate(turn, text);
  if (r.rule) return {kind: 'correction', original: r.original, corrected: r.corrected, rule: r.rule};
  return {kind: r.status === 'correct' || r.status === 'correct_with_minor_errors' ? 'ok' : 'unconfirmed', original: r.original};
 }
 // AI result (Worker mode «check»): accepted only in this exact shape; anything else is «unverified».
 function validateAi(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
  const s = k => typeof o[k] === 'string' ? o[k].trim().slice(0, 300) : '';
  if (!['correct', 'correct_with_minor_errors', 'needs_clarification', 'off_topic'].includes(o.status)) return null;
  return {status: o.status, feedback: s('feedback'), suggestedAnswer: s('suggestedAnswer'), explanation: s('explanation')};
 }
 Object.assign(api, {STATUSES, ENGINE_LANGS: LANGS, canon, evaluate, checkResponse, validateAi, near1, keywords});
})();
