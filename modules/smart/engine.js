/* TEST-057A · Smart Engine 2.0 — one adaptive model for every mode. Pure functions: no DOM, no storage, no network
   (tests run them in node). It does NOT own any data:
   - card memory stays in poly_progress (state {seen,correct,wrong,streak,due,known,t}); this engine only adds optional
     short fields to the same object, which older versions ignore and sync keeps (wordMerge copies the newer state whole):
       r  last 8 results, oldest first ("1" right, "0" wrong)      h  answers given after a hint
       ms answer time, moving average in ms (only when measured)   lp lapses: wrong after the word was known
       lr long recalls: right after a gap of ≥ 6 days              gq 1 = the last right answer looks like a guess
   - XP, streaks, lessons and the review schedule stay in the app (LerenSRS.update runs first, then adjust() only makes
     the next review sooner, never later, so a bug here can not hide a word for longer than the old schedule).
   - mistakes stay in leren_mistakes (same list, entries gain optional fields; see mistakeAdd).
   What it adds: the difference between a guess, short-term memory and long-term mastery; slow-but-right is not «don't
   know»; hints count as help; a daily plan built from the learner's own data; a tiny AI summary without personal text. */
(()=>{'use strict';
 const DAY=864e5,STEPS=[1,3,7,14,30],R_KEEP=8,MS_CAP=60e3,LONG_GAP=6*DAY;
 const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 const num=v=>Number.isFinite(Number(v))?Number(v):0;
 const interval=streak=>STEPS[Math.min(Math.max(streak,1),STEPS.length)-1];

 // ---- Unbiased shuffle (Fisher–Yates). `rnd` is injectable for tests; arrays are never shuffled in place.
 function shuffle(a,rnd=Math.random){const b=Array.from(a);for(let i=b.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
 // Small seeded generator for simulations and reproducible tests.
 function seeded(seed){let s=(Math.abs(Math.floor(seed))%2147483646)+1;return ()=>(s=s*16807%2147483647)/2147483647}

 // ---- Timing: when a question became visible. One pending question per id; re-rendering does not restart the clock.
 const shownAt=new Map();
 function shown(id,now=Date.now()){if(id==null)return;const k=String(id);if(!shownAt.has(k))shownAt.set(k,now);if(shownAt.size>200)shownAt.delete(shownAt.keys().next().value)}
 function elapsed(id,now=Date.now()){const k=String(id),t=shownAt.get(k);shownAt.delete(k);return t?Math.min(MS_CAP,Math.max(0,now-t)):0}
 // Hints: a hint shown for this id before the answer.
 const hinted=new Set();
 function hint(id){if(id!=null)hinted.add(String(id))}
 function takeHint(id){const k=String(id),h=hinted.has(k);hinted.delete(k);return h}

 // ---- Observe one answer. `s` is the card state AFTER LerenSRS.update (so s.t is this answer's time and s.streak the new
 // streak); `prevT` the time of the previous answer (state before update). Returns the same object, with optional fields.
 function observe(s,{ok,ms=0,hint:usedHint=false,prevT=0,prevStreak=0,now=Date.now()}={}){
  if(!obj(s))return s;
  const r=(typeof s.r==='string'?s.r.replace(/[^01]/g,''):'')+(ok?'1':'0');s.r=r.slice(-R_KEEP);
  if(ms>0){const m=Math.min(MS_CAP,ms);s.ms=num(s.ms)>0?Math.round(num(s.ms)*0.7+m*0.3):Math.round(m)}
  if(usedHint)s.h=num(s.h)+1;
  if(!ok&&prevStreak>=2)s.lp=num(s.lp)+1;
  if(ok&&prevT>0&&now-prevT>=LONG_GAP)s.lr=num(s.lr)+1;
  // A right answer looks like a guess when it follows a wrong one within a few minutes, came very fast without a single
  // earlier right answer, or needed a hint.
  const prevWrong=r.length>=2&&r[r.length-2]==='0';
  s.gq=ok&&(usedHint||prevWrong&&prevT>0&&now-prevT<10*6e4||ms>0&&ms<1200&&num(s.correct)<=1)?1:0;
  if(!s.gq)delete s.gq;
  return s;
 }

 // ---- Adjust the schedule the app just set. Only ever moves the next review EARLIER.
 // slow: answer time well above this learner's own typical time (not a fixed limit: slow readers are not punished).
 function adjust(s,{ok,ms=0,hint:usedHint=false,typicalMs=0,now=Date.now()}={}){
  if(!obj(s)||!ok)return s;
  let days=interval(num(s.streak));
  if(usedHint)days=Math.min(days,1);
  else if(s.gq)days=Math.min(days,1);
  else if(ms>0&&ms>Math.max(8000,2.5*(typicalMs||6000)))days=Math.max(1,Math.round(days*0.6)); // slow but right: sooner, not «wrong»
  const due=now+days*DAY;if(!(num(s.due)>0)||due<s.due)s.due=due;
  return s;
 }

 // ---- Memory model.
 const accuracy=s=>{const r=typeof s.r==='string'?s.r:'';if(!r)return num(s.seen)?num(s.correct)/Math.max(1,num(s.seen)):0;return [...r].filter(c=>c==='1').length/r.length};
 // Half-life in days: the review step reached, longer after real long-term recalls, shorter after lapses and hints.
 function halfLife(s){const base=interval(num(s.streak));return Math.max(0.25,base*(1+0.5*Math.min(3,num(s.lr)))/(1+0.5*num(s.lp))/(1+0.25*Math.min(4,num(s.h))))}
 function retention(s,now=Date.now()){if(!obj(s)||!num(s.seen)||!num(s.t))return 0;return Math.pow(2,-Math.max(0,now-num(s.t))/DAY/halfLife(s))}
 // Personal difficulty 0..1 (0 easy): wrong answers, lapses and hints against all answers.
 function difficulty(s){if(!obj(s)||!num(s.seen))return 0.5;return Math.min(1,(num(s.wrong)+num(s.lp)+0.5*num(s.h))/(num(s.seen)+1))}
 /* Stage of a word for this learner:
    new        never answered
    guess      the right answers so far are not evidence (one right answer, a likely guess, or a mixed record)
    learning   being learned
    short      right several times in a row, but never recalled after a pause of ≥ 6 days (short-term memory)
    long       recalled after a long pause and still likely remembered (long-term mastery)
    forgotten  answered wrong after it was known, or the memory has most likely faded */
 function stage(s,now=Date.now()){
  if(!obj(s)||!num(s.seen))return 'new';
  const r=typeof s.r==='string'?s.r:'',last=r?r[r.length-1]:(num(s.streak)>0?'1':'0'),R=retention(s,now);
  if(last==='0'&&(num(s.lp)>0||num(s.lr)>0))return 'forgotten';
  if((num(s.lr)>0||num(s.streak)>=3)&&R<0.4)return 'forgotten';
  if(last==='1'&&(s.gq||num(s.correct)<=1||r.length>=4&&accuracy(s)<0.6))return 'guess';
  if(num(s.streak)>=2&&num(s.lr)>=1&&R>=0.5)return 'long';
  if(num(s.streak)>=2)return 'short';
  return 'learning';
 }
 const MASTERED=(s,now)=>stage(s,now)==='long'&&retention(s,now)>=0.85;

 // Typical answer time of this learner (median of measured words), for the «slow» rule.
 function typicalMs(store){const v=Object.values(obj(store)?store:{}).map(s=>num(s&&s.ms)).filter(x=>x>0).sort((a,b)=>a-b);return v.length?v[Math.floor(v.length/2)]:0}

 // ---- Grammar topics from the existing slips view {tag:{r:"0110",n}} (leren_slips_v2 via LerenMerge.slipsView).
 function weakTopics(view,{min=4,below=0.7}={}){const out=[];for(const [tag,x] of Object.entries(obj(view)?view:{})){const r=String(x&&x.r||'').replace(/[^01]/g,'');if(r.length<min)continue;const acc=[...r].filter(c=>c==='1').length/r.length;if(acc<below)out.push({tag,acc:Math.round(acc*100)/100,n:r.length})}return out.sort((a,b)=>a.acc-b.acc||b.n-a.n)}

 // ---- Mistakes notebook entries (leren_mistakes). Old entries {nl,why,d} stay valid. New optional fields:
 //   id (card id), src (mode), n (how often), d0 (first day), tag (grammar topic), ok (the right answer when it differs
 //   from nl), ex (example). The learner's own wrong answer is NOT stored here: this key is synced to the account.
 const MAX_MISTAKES=60,clip=(v,n)=>String(v==null?'':v).slice(0,n);
 // Games of 298 log their mode code in `why` (logMistake(t,"afval")): that is where it came from, not a meaning. The stored
 // entry keeps that shape (the key is synced and older releases read it); only the view below moves it to src, so the
 // notebook does not show «Значення: afval» and a mistakes lesson never offers a mode code as an answer.
 const MODE_WHY=new Set(['ks','afval','kamer','kamer1','wb']);
 function cleanMistake(x){if(!obj(x)||!String(x.nl||'').trim())return null;const o={nl:clip(x.nl,160),why:clip(x.why,240),d:clip(x.d,10)};
  for(const k of ['id','src','tag','d0'])if(x[k]!=null&&String(x[k]))o[k]=clip(x[k],40);for(const k of ['ok','ex'])if(x[k]!=null&&String(x[k]))o[k]=clip(x[k],200);
  const n=Math.floor(num(x.n));if(n>1)o.n=Math.min(999,n);return o}
 function mistakeAdd(list,e,day){const L=(Array.isArray(list)?list:[]).map(cleanMistake).filter(Boolean),x=cleanMistake({...e,d:day});if(!x)return L;
  const key=m=>m.id?'id:'+m.id:'nl:'+m.nl.toLowerCase(),i=L.findIndex(m=>key(m)===key(x));
  if(i>=0){const old=L.splice(i,1)[0];x.n=Math.min(999,(old.n||1)+1);x.d0=old.d0||old.d||day;for(const k of ['tag','ok','ex','src'])if(!x[k]&&old[k])x[k]=old[k];if(!x.why&&old.why)x.why=old.why}else x.d0=day;
  L.unshift(x);return L.slice(0,MAX_MISTAKES)}
 function mistakeRemove(list,nl){return (Array.isArray(list)?list:[]).filter(m=>!(obj(m)&&m.nl===nl))}
 // Most useful first: how often, then how recent.
 function viewMistake(m){if(m&&MODE_WHY.has(m.why)){m.src=m.src||m.why;m.why=''}return m}
 function mistakesRanked(list){return (Array.isArray(list)?list:[]).map(cleanMistake).filter(Boolean).map(viewMistake).map((m,i)=>({m,i})).sort((a,b)=>(b.m.n||1)-(a.m.n||1)||a.i-b.i).map(o=>o.m)}

 /* ---- «Робота над помилками»: a personal lesson built on the device from the learner's mistakes (no AI).
    pool: [{id,nl,tr}] words that can serve as wrong options. Each exercise has exactly one right option; options are
    shuffled once here (Fisher–Yates) and never again, so a re-render does not move them. */
 function mistakeLesson(list,pool,{n=8,rnd=Math.random,tr=m=>m.why}={}){
  const ranked=mistakesRanked(list).slice(0,n),P=(Array.isArray(pool)?pool:[]).filter(x=>x&&x.nl),norm=v=>String(v||'').toLowerCase().replace(/[.,!?;:]+$/,'').trim();
  return ranked.map(m=>{const right=m.ok||m.nl,rn=norm(right),others=shuffle(P.filter(x=>norm(x.nl)!==rn&&!(m.id&&x.id===m.id)),rnd).map(x=>x.nl).filter((v,i,a)=>a.findIndex(z=>norm(z)===norm(v))===i).slice(0,3);
   if(others.length<1)return {m,kind:'recall',prompt:tr(m),answer:right};
   return {m,kind:'choose',prompt:tr(m),options:shuffle([{text:right,ok:true},...others.map(text=>({text,ok:false}))],rnd)}});
 }

 /* ---- Daily plan «Сьогодні з Lexi». Built only from this learner's data, so two learners get different plans.
    input: items [{id,level,nl}] of the current course, state(id) → card state, mistakes (leren_mistakes),
    unfinished {label}|null, topics (weakTopics output), level, now, max (default 12).
    Never adds a mastered word (long-term, still remembered) unless its review is due. */
 function dailyPlan({items=[],state=()=>({}),mistakes=[],unfinished=null,topics=[],level='',now=Date.now(),max=12,rnd=Math.random}={}){
  const used=new Set(),take=(arr,k)=>{const out=[];for(const x of arr){if(out.length>=k)break;if(used.has(x.id))continue;used.add(x.id);out.push(x)}return out};
  const seen=items.filter(x=>num(state(x.id).seen)>0),S=x=>state(x.id);
  const forgetting=take(seen.filter(x=>{const st=stage(S(x),now);return st==='forgotten'||st!=='new'&&!MASTERED(S(x),now)&&retention(S(x),now)<0.6&&num(S(x).due)<=now}).sort((a,b)=>retention(S(a),now)-retention(S(b),now)),5);
  const freq=mistakesRanked(mistakes).filter(m=>(m.n||1)>=2&&!(m.id&&MASTERED(state(m.id),now))).slice(0,3).map(m=>({id:m.id||'nl:'+m.nl,nl:m.nl,mistake:m}));
  const fm=take(freq,3);
  const due=take(seen.filter(x=>num(S(x).due)<=now&&!MASTERED(S(x),now)).sort((a,b)=>difficulty(S(b))-difficulty(S(a))||num(S(a).due)-num(S(b).due)),5);
  const guesses=take(seen.filter(x=>stage(S(x),now)==='guess'),3);
  const load=forgetting.length+due.length+guesses.length+fm.length;
  // New words: fewer when the learner already has a lot to repair; none when more than 8 old words wait.
  const room=Math.max(0,Math.min(5,max-load-(unfinished?2:0)-(load>8?5:0)));
  const fresh=take(items.filter(x=>!num(S(x).seen)&&(!level||!x.level||x.level===level)),room);
  const sections=[];
  if(unfinished)sections.push({kind:'unfinished',items:[],label:unfinished.label||''});
  if(forgetting.length)sections.push({kind:'forgetting',items:forgetting});
  if(fm.length)sections.push({kind:'mistakes',items:fm});
  if(topics.length)sections.push({kind:'grammar',items:[],topics:topics.slice(0,2)});
  if(due.length)sections.push({kind:'due',items:due});
  if(guesses.length)sections.push({kind:'check',items:guesses});
  if(fresh.length)sections.push({kind:'new',items:fresh});
  return {sections,ids:sections.flatMap(s=>s.items.map(x=>x.id)),empty:!sections.length};
 }

 // ---- What may go to the AI: level, up to 3 weak grammar topics, up to 5 Dutch words to practise. No names, no free
 // text, no answers, no history, no ids.
 function aiSummary({level='',topics=[],words=[]}={}){const lv=['a11','a12','a21','a2'].includes(level)?level:'';const tag=v=>/^[a-z_]{2,20}$/.test(v)?v:null;
  return {level:lv,weak_topics:topics.map(t=>tag(typeof t==='string'?t:t&&t.tag)).filter(Boolean).slice(0,3),focus_words:words.map(w=>clip(w,40).replace(/[^\p{L}\p{N}' -]/gu,'').trim()).filter(Boolean).slice(0,5)}}

 globalThis.LerenSmart={DAY,STEPS,shuffle,seeded,shown,elapsed,hint,takeHint,observe,adjust,accuracy,halfLife,retention,difficulty,stage,typicalMs,weakTopics,
  cleanMistake,mistakeAdd,mistakeRemove,mistakesRanked,mistakeLesson,dailyPlan,aiSummary,MAX_MISTAKES};
})();
