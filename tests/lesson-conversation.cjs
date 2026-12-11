// Conversation Engine 2.0 (release 292): engine statuses, lesson dialogues, state v2 (+ v1 migration), UI and offline assets.
// No network, no browser. Run: node tests/lesson-conversation.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),html=require(__dirname+'/lib/app-source.cjs')(),script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const ctx=vm.createContext({console,setTimeout});vm.runInContext(read('course-curriculum.js')+'\n'+script.slice(0,script.indexOf('function validStored'))+'\nglobalThis.fixture={DATA,LerenCurriculum}',ctx);
for(const p of ['learning-path/core','lesson-conversation/content','lesson-conversation/engine','lesson-conversation/lessons','lesson-conversation/core'])vm.runInContext(read('modules/'+p+'.js'),ctx);
const api=ctx.LerenLessonConversation,course=ctx.LerenLearningPath.catalog(ctx.fixture.DATA,ctx.fixture.LerenCurriculum);
function storage(initial={}){const data={...initial};return {data,getItem:k=>data[k]||null,setItem:(k,v)=>data[k]=v}}
const report=[];

// ---- 1. Regression table «Hoe heet je?» (the reported case: «Hoe heet je? Ik heet Danylo!» was rejected)
{
 const name=api.LESSON_DIALOGS['comm:phrases:15'].turns.find(t=>t.q==='Hoe heet je?');assert(name,'lesson dialogue has «Hoe heet je?»');
 for(const turn of [name,api.SCENARIOS.comm[1]])for(const [answer,status,extra] of [
  ['Ik heet Danylo.','correct'],['Mijn naam is Danylo.','correct'],['Ik ben Danylo.','correct'],['Danylo.','correct',{short:true}],
  ['Hoe heet je? Ik heet Danylo!','correct',{echo:true}],['IK HEET DANYLO!!!','correct'],['ik heet danylo','correct'],['Hallo, ik ben Danylo.','correct'],
  ['Ik het Danylo.','correct_with_minor_errors',{reason:'spelling',corrected:'Ik heet Danylo.'}],['Ik bent Danylo.','correct_with_minor_errors',{rule:'zijn',corrected:'Ik ben Danylo.'}],
  ['Ik woon in België.','off_topic'],['Ik heet niet Danylo.','needs_clarification',{reason:'negation'}],['Hoe heet je?','needs_clarification',{reason:'echo_only'}],
  ['','needs_clarification',{reason:'empty'}],['   ','needs_clarification',{reason:'empty'}],['Мене звати Данило','needs_clarification',{reason:'not_target'}],
  ['Ja.','unverified'],['Hallo!','off_topic']]){
  const r=api.evaluate(turn,answer);assert.equal(r.status,status,JSON.stringify(answer)+' → '+JSON.stringify(r));
  for(const [k,v] of Object.entries(extra||{}))assert.equal(r[k],v,answer+' '+k);
 }
 // «Danylo» only for a turn that allows a short name; the sample never counts as the learner's name
 assert.equal(api.evaluate({...api.SCENARIOS.comm[2]},'Danylo.').status,'unverified');
 report.push('«Hoe heet je?» regression table: 18 answers × 2 dialogues');
}
// ---- 2. Other dialogues: context notes, negation where it belongs, off topic, Belgian variants, short answers
{
 const D=api.LESSON_DIALOGS,ev=(id,i,a)=>api.evaluate(D[id].turns[i],a);
 assert.equal(ev('comm:phrases:0',0,'Goedemorgen!').status,'correct');
 const late=ev('comm:phrases:0',0,'Goedenavond!');assert.equal(late.status,'correct_with_minor_errors');assert.equal(late.corrected,'Goedemorgen!','wrong time of day: accepted with a tip');
 assert.equal(ev('comm:phrases:0',0,'Goeiemorgen!').status,'correct','Flemish goeiemorgen');
 assert.equal(ev('comm:phrases:5',1,'Merci!').status,'correct','Belgian merci = dank je');
 assert.equal(ev('comm:phrases:5',1,'Dankjewel').status,'correct');
 assert.equal(ev('comm:phrases:10',2,'Pardon? Ik begrijp het niet.').status,'correct','«niet» is part of the right answer here');
 assert.equal(ev('comm:phrases:10',1,'Nee.').status,'correct','yes/no question: short answer');
 assert.equal(ev('comm:phrases:20',0,'Spreekt u Engels?').status,'correct');
 assert.equal(ev('comm:phrases:20',1,'Geen probleem.').status,'correct');
 assert.equal(ev('comm:phrases:20',2,'Een moment, alsteblieft.').status,'correct','Flemish alsteblieft');
 assert.equal(ev('comm:phrases:20',3,'Ik weet het niet.').status,'correct');
 assert.equal(ev('comm:phrases:20',4,'Mag ik een pen, alstublieft?').status,'correct');
 assert.equal(ev('comm:questions:0',0,'Ik woon hier.').status,'off_topic','a statement instead of the question «Wie…?»');
 assert.equal(ev('comm:questions:0',0,'Wie is dat?').status,'correct');
 assert.equal(ev('comm:alphabet:0',1,'D-A-N-Y-L-O').status,'correct','spelling');
 assert.equal(ev('comm:alphabet:0',1,'D A N Y L O').status,'correct','spelling with spaces (voice)');
 assert.equal(ev('comm:questions:10',2,'Ik spreek Arabisch.').status,'correct');
 report.push('context tips, Flemish variants, negation-aware turns, spelling and yes/no short answers');
}
// ---- 3. Every dialogue: samples pass, 4 languages, lesson vocabulary, 5–8 turns for lesson dialogues
let turns=0;
for(const chapter of course.chapters){const sc=api.SCENARIOS[chapter.id];assert(sc&&sc.length>=3,chapter.id);for(const t of sc){assert.equal(api.evaluate(t,t.sample).status,'correct',chapter.id+': '+t.sample);for(const l of api.langs){assert(t.translations[l].q);assert(t.translations[l].sample)}turns++}}
const commLessons=course.lessons.filter(l=>l.chapter==='comm');
for(const l of commLessons){
 const d=api.dialogFor(l);assert(d.own,'comm lesson has its own dialogue: '+l.id);assert(d.turns.length>=5&&d.turns.length<=8,l.id+' has 5–8 turns');
 for(const l2 of api.langs)assert(d.scene[l2],l.id+' scene '+l2);
 for(const t of d.turns){assert.equal(api.evaluate(t,t.sample,{others:d.turns.filter(x=>x!==t)}).status,'correct',l.id+': '+t.sample);assert(t.stem);for(const l2 of api.langs){assert(t.translations[l2].q,l.id+' '+t.q+' '+l2);assert(t.translations[l2].sample)}
  assert(String(t.sample).split(/\s+/).length<=8,'A1.1 sample ≤ 8 words: '+t.sample);turns++}
}
// The reported mismatch: lesson comm:phrases:20 practises its own words.
{const l=course.lessons.find(x=>x.id==='comm:phrases:20'),text=api.dialogFor(l).turns.map(t=>t.q+' '+t.sample).join(' ').toLowerCase();
 for(const w of ['geen probleem','mag ik','ik weet het niet','spreekt u engels','een moment','alstublieft'])assert(text.includes(w),'comm:phrases:20 uses «'+w+'»')}
assert(!api.dialogFor(course.lessons.find(l=>l.chapter==='food')).own,'other chapters keep their chapter dialogue');
assert(!api.dialogWords(commLessons[3]).includes('sara'),'names are not counted as vocabulary');
report.push(`${turns} turns checked; ${commLessons.length} lesson dialogues of 5–6 turns; comm:phrases:20 uses its own words`);

// ---- 4. State v2: real answers kept apart from the sample, skip, unverified without penalty, AI result
const s=storage(),make=()=>api.create(course,s);let m=make();const L15='comm:phrases:15';
assert(m.begin(L15));assert.equal(m.turns().length,6);assert.equal(m.lastSaved,true,'«saved» only after a successful write');
let tk=m.token();assert.equal(m.submit('',tk),false,'empty answer is not sent');assert(m.submit('Hallo!',tk));assert.equal(m.submit('Hallo!',tk),false,'double submit');assert(m.next(tk));assert.equal(m.next(tk),false);
tk=m.token();assert(m.submit('Hoe heet je? Ik heet Danylo!',tk));assert.equal(m.state.pending.status,'correct');assert(m.state.pending.echo);assert(m.next(tk));
assert.equal(m.state.replies[1].text,'Hoe heet je? Ik heet Danylo!','the learner\'s own answer is stored — never «Ik heet Anna»');
tk=m.token();m.hint(2);assert(m.state.example);assert(m.submit('Leuk je te ontmoeten!',tk));assert(m.state.pending.example,'answer copied from the shown example');assert(m.next(tk));
tk=m.token();assert(m.submit('Ik woon in België.',tk));assert.equal(m.state.pending.status,'off_topic');assert.equal(m.next(tk),false,'off topic: retry or skip');
m=make();assert.equal(m.state.stage,'feedback','restored mid-turn');assert.equal(m.state.pending.status,'off_topic');assert(m.retry());assert.equal(m.state.draft,'Ik woon in België.','draft kept for editing');
assert(m.submit('Super, en met jou?',tk));assert.equal(m.state.pending.status,'unverified');
assert.equal(m.applyAi('other:0','Super, en met jou?',{status:'correct'}),false,'AI result for another turn is ignored');
assert.equal(m.applyAi(tk,'Super, en met jou?',{status:'great'}),false,'invalid AI shape → unverified');assert.equal(m.state.pending.status,'unverified');
assert(m.next(tk),'unverified is accepted without a penalty');
tk=m.token();assert(m.submit('Hm.',tk));assert(m.applyAi(tk,'Hm.',{status:'needs_clarification',feedback:'Vraag het opnieuw.',suggestedAnswer:'Kunt u dat herhalen?',explanation:''}));assert.equal(m.state.pending.status,'needs_clarification');assert.equal(m.next(tk),false);
assert(m.skip(tk));tk=m.token();assert(m.submit('Tot morgen!',tk));assert(m.next(tk));
assert.equal(m.state.stage,'summary');const st=m.stats();
assert.deepEqual({turns:st.turns,total:st.total,independent:st.independent,examples:st.examples,skipped:st.skipped,unverified:st.unverified},{turns:6,total:6,independent:3,examples:1,skipped:1,unverified:1});
assert.equal(m.state.replies[4].skipped,true);assert.equal(m.state.replies[4].text,'','a skipped turn is stored empty, not as the sample');
assert(m.state.completed.includes(L15));assert.equal(m.unfinished(),false);
assert(!JSON.stringify(m.state.replies).includes('Ik heet Anna'),'the sample never appears among the learner\'s answers');
report.push('state v2: own answers, example flag, skip, off topic → retry, unverified without penalty, AI verdicts validated per turn');

// ---- 5. Grammar slips are corrected without blocking; the review list keeps them
m.begin('comm:phrases:15');m.next(m.token());tk=m.token();m.submit('Hallo',tk);m.next(tk);tk=m.token();
assert(m.submit('Ik bent Olena.',tk));assert.equal(m.state.pending.status,'correct_with_minor_errors');assert.equal(m.state.pending.corrected,'Ik ben Olena.');assert(m.next(tk),'a small error does not block the conversation');
assert(m.state.corrections.some(x=>x.original==='Ik bent Olena.'&&x.corrected==='Ik ben Olena.'));
for(const [text,key,corrected] of [['Ik hebt een kat.','hebben','Ik heb een kat.'],['Ik gaat naar huis.','gaan','Ik ga naar huis.'],['Ik willen water.','willen','Ik wil water.'],['Morgen ik ga werken.','inversion','Morgen ga ik werken.'],['Ik heb gegaan.','perfectZijn','Ik ben gegaan.'],['Ik ben gewerkt.','perfectHebben','Ik heb gewerkt.']]){
 const r=api.checkResponse(api.SCENARIOS.comm[1],text);assert.equal(r.rule,key);assert.equal(r.corrected,corrected);
}
// ---- 6. Migration from release ≤ 290 (state v1) and corrupt storage
{
 const v1={version:1,lesson:'comm:phrases:0',open:true,index:2,stage:'repeat',hint:1,draft:'x',practiceDraft:'',correctionCount:1,replies:[{text:'Hallo!',assisted:false},{text:'Ik ben Olena.',assisted:true}],pending:{kind:'correction',original:'Ik bent Olena.',corrected:'Ik ben Olena.',rule:'zijn'},corrections:[{lesson:'comm:phrases:0',turn:1,original:'Ik bent Olena.',corrected:'Ik ben Olena.',rule:'zijn',practised:false}],completed:['comm:phrases:5','gone']};
 const x=api.create(course,storage({[api.KEY]:JSON.stringify(v1)}));
 assert.equal(x.state.version,2);assert.equal(x.state.index,2);assert.equal(x.state.stage,'question','old repeat/transfer stage → the question again');assert.equal(x.state.replies[1].text,'Ik ben Olena.');assert.deepEqual([...x.state.completed],['comm:phrases:5']);assert.equal(x.state.corrections.length,1);assert(x.unfinished());
 assert(x.submit('Goedenavond!',x.token()));assert.equal(x.state.pending.status,'correct');
 for(const raw of ['{','[]','null','{"version":2,"lesson":"bad","open":true,"index":999}','{"version":2,"corrections":[{"rule":"bad"}]}','{"version":3,"lesson":"comm:phrases:0"}','{"version":2,"lesson":"comm:phrases:0","index":9,"replies":[]}']){
  const y=api.create(course,storage({[api.KEY]:raw}));assert.equal(y.state.lesson,null,raw);assert.equal(y.state.open,false);assert.equal(y.state.corrections.length,0);
 }
 const denied=api.create(course,{getItem(){throw Error('denied')},setItem(){throw Error('denied')}});denied.begin('comm:phrases:0');assert(denied.current());assert.equal(denied.persistent,false);assert.equal(denied.lastSaved,false,'a failed write never shows «saved»');
 const full=storage();full.setItem=()=>{throw Error('QuotaExceededError')};const q=api.create(course,full);assert.equal(q.lastSaved,null,'nothing reported before a write');q.begin('comm:phrases:0');assert.equal(q.lastSaved,false);
 report.push('v1 → v2 migration, corrupt state, blocked or full storage (no false «saved»)');
}
// ---- 6b. Addendum (video report): lesson-aware dialogues are not copies, repeat runs vary, preferences persist
{
 const own=Object.keys(api.LESSON_DIALOGS);assert(own.includes('people:pronouns:0')&&own.includes('people:pronouns:5'),'pronoun lessons have their own dialogues');
 for(const id of own){const l=course.lessons.find(x=>x.id===id);assert(l,'dialogue for an existing lesson: '+id);const d=api.dialogFor(l);assert(d.own&&d.turns.length>=5&&d.turns.length<=8,id);
  for(const t of d.turns){assert.equal(api.evaluate(t,t.sample).status,'correct',id+': '+t.sample);for(const a of t.alt||[]){assert(a[0]&&a[1].length===4,id+' alt')}}}
 const sig=id=>api.LESSON_DIALOGS[id].turns.map(t=>t.q).join('|'),sigs=own.map(sig);assert.equal(new Set(sigs).size,sigs.length,'no two lesson dialogues are copies');
 const greet=own.filter(id=>/Hoe heet je/.test(sig(id)));assert(greet.length<=2,'«Hoe heet je?» only where the lesson is about names: '+greet);
 const pr=api.dialogFor(course.lessons.find(x=>x.id==='people:pronouns:0')).turns.map(t=>t.sample).join(' ').toLowerCase();for(const w of [' hij ',' zij ',' ik','u?'])assert(pr.includes(w.trim()),'pronoun dialogue uses «'+w.trim()+'»');
 const ev=(i,a)=>api.evaluate(api.LESSON_DIALOGS['people:pronouns:5'].turns[i],a);assert.equal(ev(0,'We wonen in Gent.').status,'correct');assert.equal(ev(4,'Waar wonen jullie?').status,'correct');
 // variant: the second run of a finished lesson uses other coach lines with the same answers
 const st=storage(),x=api.create(course,st);x.begin('people:pronouns:0');const q1=x.current().q;while(x.state.stage!=='summary'){const t=x.token();x.submit(x.current().sample,t);x.next(t)}
 assert(x.state.completed.includes('people:pronouns:0'));x.begin('people:pronouns:0');assert.equal(x.state.variant,1);assert.notEqual(x.current().q,q1,'repeat run: another coach line');assert.equal(x.current().sample,'Hij is mijn zoon.');
 const y=api.create(course,st);assert.equal(y.state.variant,1,'variant restored');assert.equal(y.current().q,x.current().q);
 x.setPrefs({auto:true,rate:0.85});assert.deepEqual({...api.create(course,st).state.prefs},{auto:true,rate:0.85},'preferences persist on the device');x.setPrefs({rate:2});assert.equal(x.state.prefs.rate,0.85,'only 0.7/0.85/1');
 x.begin('comm:phrases:0');assert.equal(x.state.prefs.auto,true,'preferences survive a new conversation');
 assert.equal(api.dialogFor(course.lessons.find(l=>l.chapter==='food')).own,false,'fallback is marked (UI shows «Повторення теми»)');
 report.push(own.length+' lesson dialogues, none a copy; pronoun dialogues; variants on repeat; auto-speak/speed preferences');
}
// ---- 7. UI in a small DOM: chat history, real answers, no auto-send of voice, TTS stopped before the mic, echo removed
function element(tag){return {tag,children:[],textContent:'',attrs:{},classList:{add(){},remove(){}},append(...xs){this.children.push(...xs)},appendChild(x){this.children.push(x)},setAttribute(k,v){this.attrs[k]=v},focus(){},replaceChildren(...xs){this.children=xs}}}
ctx.document={createElement:element};vm.runInContext(read('modules/lesson-conversation/ui.js'),ctx);
const flat=e=>[e,...e.children.flatMap(flat)],root=element('root'),speech=[],log=[];let recognizer,canListen=true,view,aiCalls=0;
const uiModel=api.create(course,storage());uiModel.begin('comm:phrases:15');
const bridge={person:()=>({name:'Lexi',image:'./img/lexi/lexi.webp'}),lessonWords:()=>['hallo','leuk je te ontmoeten','hoe gaat het?','tot morgen'],speak:x=>speech.push(x),stop:()=>log.push('tts-stop'),stopListening(){},canListen:()=>canListen,listen:(ok,fail)=>{log.push('listen');recognizer={ok,fail}},render(){root.replaceChildren();view.render(root,'uk')},nextLesson(){},exit(){log.push('exit')},
 aiCheckAllowed:()=>true,aiCheck:()=>{aiCalls++;return Promise.resolve({status:'correct',feedback:'Goed!',suggestedAnswer:'',explanation:''})}};
view=api.createView(uiModel,bridge);bridge.render();
const btn=label=>flat(root).find(e=>e.tag==='button'&&(e.textContent===label||e.attrs['aria-label']===label));
const text=()=>flat(root).map(e=>e.textContent).join(' | ');
btn('Послухати').onclick();assert.equal(speech[0],'Hallo!');
btn('Голосом').onclick();assert.deepEqual(log.slice(0,2),['tts-stop','listen'],'TTS is stopped before recognition starts');
recognizer.ok(['Hallo']);assert.equal(uiModel.state.draft,'Hallo');assert.equal(uiModel.state.stage,'question','voice is never sent automatically');
const stale=recognizer;view.cancel();stale.ok(['late callback']);assert.equal(uiModel.state.draft,'Hallo','late microphone callbacks are ignored');
uiModel.submit('Hallo',uiModel.token());uiModel.next(uiModel.token());bridge.render();
btn('Голосом').onclick();recognizer.ok(['hoe heet je ik heet Danylo']);assert.equal(uiModel.state.draft,'ik heet Danylo','the question heard from the speaker is removed from the transcript');
btn('Голосом').onclick();recognizer.fail('not-allowed');assert(text().includes('Немає доступу до мікрофона'),'permission message');
uiModel.submit('ik heet Danylo',uiModel.token());bridge.render();
assert(text().includes('Чудово'),'short positive feedback');assert(flat(root).some(e=>e.tag==='li'&&String(e.className).includes('lc-msg-me')),'answer shown on the right');
btn('Далі →').onclick();
// unverified → AI check (only through the bridge) → verdict shown
uiModel.submit('Fijn!',uiModel.token());bridge.render();await0();
async function await0(){}
setTimeout(()=>{
 try{
  assert.equal(aiCalls,1,'one AI call for an unverified answer');assert.equal(uiModel.state.pending.status,'correct');assert.equal(uiModel.state.pending.aiState,'done');
  bridge.render();assert(text().includes('Перевірено AI'));
  // offline / no consent: no AI call, still no penalty
  btn('Далі →').onclick();bridge.aiCheckAllowed=()=>false;uiModel.submit('Zo zo.',uiModel.token());bridge.render();assert.equal(aiCalls,1);assert.equal(uiModel.state.pending.aiState,'off');assert(btn('Далі →'),'unverified can continue');
  // skip / exit
  btn('Далі →').onclick();bridge.render();btn('Пропустити').onclick();assert.equal(uiModel.state.replies.at(-1).skipped,true);
  btn('Вийти').onclick();assert(log.includes('exit'));assert.equal(uiModel.state.open,false);assert(uiModel.resume());
  uiModel.submit('Tot morgen!',uiModel.token());uiModel.next(uiModel.token());bridge.render();
  const all=text();assert(all.includes('Розмову завершено'));assert(all.includes('ik heet Danylo'),'summary shows the learner\'s own answers');assert(!all.includes('Ik heet Anna.'),'the sample is not shown as an answer');
  assert(all.includes('Пропущено'));assert(all.includes('Що повторити'));assert(all.includes('Слова уроку, які ти використав'));assert(all.includes('додаткових балів немає'),'XP economy unchanged: no extra points');
  canListen=false;uiModel.begin('comm:phrases:15');bridge.render();assert(!btn('Голосом'));assert(flat(root).some(e=>e.tag==='textarea'));
  for(const lang of api.langs)for(const k of ['correct','minor','clarify','offTopic','unverified','skip','exit','micDenied','micOffline','yourAnswers','review','saved','memory','resume','talk'])assert(api.tr(k,lang)&&api.tr(k,lang)!==k,k+' '+lang);
  report.push('UI: chat history, TTS stopped before the mic, editable transcript (no auto-send), echo removed, AI only via bridge and consent, skip/exit/resume, summary from own answers');
  // ---- 8. Sync exclusion and offline assets
  assert(/"leren_path_talk_v1"[,\]]/.test(script),'conversation transcripts stay out of account sync');
  const sw=read('sw.js'),cache=JSON.parse(sw.match(/const APP_FILES = (\[[^;]+\]);/)[1]),idx=read('index.html');
  for(const f of ['content','engine','lessons','core','ui']){const u='./modules/lesson-conversation/'+f+'.js?v=292';assert(cache.includes(u),'offline: '+u);assert(idx.includes('src="'+u+'"'),'index: '+u)}
  assert(idx.indexOf('content.js?v=292"></script>')<idx.indexOf('engine.js?v=292"></script>')&&idx.indexOf('engine.js?v=292"></script>')<idx.indexOf('lessons.js?v=292"></script>')&&idx.indexOf('lessons.js?v=292"></script>')<idx.indexOf('core.js?v=292"></script>'),'load order content → engine → lessons → core → ui');
  console.log('PASS lesson-conversation (release 292):\n - '+report.join('\n - '));
 }catch(e){console.error(e);process.exit(1)}
},20);
