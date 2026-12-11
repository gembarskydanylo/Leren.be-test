/* TEST-057A · Lexi 2.0 reply schema — a backward-compatible extension of the chat reply the current Worker already returns
   ({reply, translation, correction{has_error, original, corrected, explanation, severity}, asks_about_language,
   reply_type, explain}). New OPTIONAL fields; a reply without them (today's production Worker) works exactly as before.
   The production Worker is not changed here: docs/qa/TEST-057A/LEXI-2-SCHEMA.md holds the proposed prompt lines for a
   separate, owner-approved Worker PR. Pure functions, no DOM; render() returns escaped HTML only.
     error_type     one of ERROR_TYPES (what kind of mistake the correction is)
     rule           one short grammar rule in the interface language            ≤ 240 chars
     example        {nl, translation} one example sentence with the same rule      ≤ 200 / 240 chars
     next_question  one follow-up question in Dutch                               ≤ 200 chars
     suggestions    up to 3 short possible answers in Dutch, NEVER shown by itself: collapsed behind a tap, and dropped
                    completely in tests / exams (opts.exam)                        ≤ 120 chars each */
(()=>{'use strict';
 const ERROR_TYPES=['word_order','inversion','verb_form','hebben_zijn','article','adjective','plural','spelling','vocabulary','preposition','punctuation','other'];
 const LIM={rule:240,ex:200,exTr:240,next:200,sug:120};
 const str=(v,n)=>typeof v==='string'?v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,'').replace(/\s+/g,' ').trim().slice(0,n):'';
 const norm=s=>String(s||'').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 // Extra fields of a chat reply, validated. Unknown fields are ignored; wrong types become empty.
 function extras(d,{exam=false,lastUser=''}={}){
  const o={error_type:'',rule:'',example:null,next_question:'',suggestions:[]};if(!d||typeof d!=='object')return o;
  const c=d.correction&&typeof d.correction==='object'?d.correction:{};
  const et=d.error_type||c.error_type;if(ERROR_TYPES.includes(et))o.error_type=et;
  o.rule=str(d.rule||c.rule,LIM.rule);
  const ex=d.example&&typeof d.example==='object'?d.example:null;if(ex&&str(ex.nl,LIM.ex))o.example={nl:str(ex.nl,LIM.ex),translation:str(ex.translation,LIM.exTr)};
  o.next_question=str(d.next_question,LIM.next);
  if(!exam&&Array.isArray(d.suggestions)){const seen=new Set([norm(lastUser)]);for(const x of d.suggestions){const v=str(x,LIM.sug);if(v&&!seen.has(norm(v))){seen.add(norm(v));o.suggestions.push(v)}if(o.suggestions.length>=3)break}}
  return o;
 }
 // JSON Schema of the full reply, for the Worker proposal and for tests.
 const SCHEMA={type:'object',required:['reply'],additionalProperties:true,properties:{
  reply:{type:'string',maxLength:600},translation:{type:'string',maxLength:600},
  correction:{type:['object','null'],properties:{has_error:{type:'boolean'},original:{type:'string',maxLength:300},corrected:{type:'string',maxLength:300},explanation:{type:'string',maxLength:300},severity:{enum:['minor','major']},error_type:{enum:ERROR_TYPES}}},
  error_type:{enum:ERROR_TYPES},rule:{type:'string',maxLength:LIM.rule},example:{type:'object',properties:{nl:{type:'string',maxLength:LIM.ex},translation:{type:'string',maxLength:LIM.exTr}}},
  next_question:{type:'string',maxLength:LIM.next},suggestions:{type:'array',maxItems:3,items:{type:'string',maxLength:LIM.sug}}}};
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const L={uk:{rule:'Правило',ex:'Приклад',next:'Наступне питання',sug:'Підказати варіанти відповіді'},en:{rule:'Rule',ex:'Example',next:'Next question',sug:'Show possible answers'},
  fr:{rule:'Règle',ex:'Exemple',next:'Question suivante',sug:'Voir des réponses possibles'},ar:{rule:'القاعدة',ex:'مثال',next:'السؤال التالي',sug:'اعرض إجابات ممكنة'}};
 // Escaped HTML for the extra fields (empty string when there are none). Suggestions sit in a closed <details>.
 function render(x,{lang='uk',target='nl'}={}){if(!x)return '';const t=L[lang]||L.uk,tg=esc(target);let h='';
  if(x.rule)h+=`<p class="lexi-rule" dir="auto"><strong>${esc(t.rule)}:</strong> ${esc(x.rule)}</p>`;
  if(x.example)h+=`<p class="lexi-example"><strong>${esc(t.ex)}:</strong> <span lang="${tg}" dir="ltr">${esc(x.example.nl)}</span>${x.example.translation?` <small dir="auto">— ${esc(x.example.translation)}</small>`:''}</p>`;
  if(x.next_question)h+=`<p class="lexi-next"><strong>${esc(t.next)}:</strong> <span lang="${tg}" dir="ltr">${esc(x.next_question)}</span></p>`;
  if(x.suggestions&&x.suggestions.length)h+=`<details class="lexi-sug"><summary>${esc(t.sug)}</summary><ul>${x.suggestions.map(v=>`<li lang="${tg}" dir="ltr">${esc(v)}</li>`).join('')}</ul></details>`;
  return h}
 globalThis.LerenLexiSchema={ERROR_TYPES,LIM,SCHEMA,extras,render};
})();
