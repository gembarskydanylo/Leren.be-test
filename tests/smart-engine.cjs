// TEST-057A · Smart Engine 2.0 (modules/smart/engine.js) and answer shuffling. Pure node: no browser, no network.
// Checks: unbiased shuffles everywhere (statistics + static scan), one right option per exercise, the schedule is only
// ever made earlier, guess / short-term / long-term stages, the daily plan is personal and skips mastered words,
// the notebook keeps the old entry shape, the AI summary carries no personal text, sync keeps the new fields.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const ctx=vm.createContext({console,Math,Date,crypto:globalThis.crypto,TextEncoder});
for(const f of ['modules/review/srs.js','modules/sync/merge.js','modules/smart/engine.js','modules/smart/rules.js'])vm.runInContext(read(f),ctx,{filename:f});
const S=ctx.LerenSmart,SRS=ctx.LerenSRS,M=ctx.LerenMerge,DAY=864e5,T0=Date.UTC(2026,11,1,9);
const chi=(counts,n)=>{const e=n/counts.length;return counts.reduce((a,c)=>a+(c-e)**2/e,0)};

// ---- 1. Shuffle: position of the right answer is uniform (chi-square, p≈0.001 limits: df3 16.27, df2 13.82).
for(const k of [2,3,4,5]){const n=40000,c=Array(k).fill(0),rnd=S.seeded(k*7919);for(let i=0;i<n;i++){const o=S.shuffle([...Array(k).keys()],rnd);c[o.indexOf(0)]++}
 const lim={2:10.83,3:13.82,4:16.27,5:18.47}[k];assert(chi(c,n)<lim,`engine shuffle ${k} options biased: ${c}`)}
// The app's own shuffle() in app.js (Fisher–Yates) — extracted and measured the same way.
const appShuffle=vm.runInNewContext('('+read('app.js').match(/function shuffle\(a\)\{[^\n]*?return b\}/)[0]+')',{Math});
{const n=40000,c=[0,0,0,0];for(let i=0;i<n;i++)c[appShuffle([0,1,2,3]).indexOf(0)]++;assert(chi(c,n)<16.27,'app.js shuffle biased: '+c)}
// Static scan: no comparator-random sort anywhere in the app (it is biased in V8: 36/17/16/31 % for 4 options).
const files=['app.js','boot.js',...fs.readdirSync(path.join(root,'modules'),{recursive:true}).filter(f=>/\.(m?js)$/.test(f)).map(f=>'modules/'+f)];
const biased=files.filter(f=>/sort\(\s*\(\s*\)\s*=>\s*(Math\.random\(\)\s*-\s*\.?0?\.?5|0?\.5\s*-\s*Math\.random\(\))/.test(read(f)));
assert.deepEqual(biased,[],'biased random sort in: '+biased.join(', '));
// Learning path options are shuffled with Fisher–Yates and remembered for the same exercise (no reshuffle on re-render).
{const ui=read('modules/learning-path/ui.js');assert(/optMemo=\{key:optKey,ids:out\.map/.test(ui)&&/optKey===optMemo\.key/.test(ui),'learning-path options must be remembered per exercise');
 assert((ui.match(/optMemo\.key=''/g)||[]).length>=3,'the remembered order must be dropped after every answer')}

// ---- 2. Personal lesson from mistakes: exactly one right option, the right one maps to the right text, stable order.
{const list=[{nl:'het loket',why:'віконце',id:'a1',n:3},{nl:'de balie',why:'стійка',id:'a2'},{nl:'na',why:'після',ok:'na',n:2}],pool=[{id:'a1',nl:'het loket'},{id:'x',nl:'de stoel'},{id:'y',nl:'het raam'},{id:'z',nl:'de deur'},{id:'w',nl:'Het loket.'}];
 const L=S.mistakeLesson(list,pool,{rnd:S.seeded(5)});assert.equal(L.length,3);
 for(const ex of L){assert.equal(ex.kind,'choose');assert.equal(ex.options.filter(o=>o.ok).length,1,'one right option');assert.equal(ex.options.find(o=>o.ok).text,ex.m.ok||ex.m.nl);
  assert(!ex.options.some(o=>!o.ok&&o.text.toLowerCase().replace(/\.$/,'')===(ex.m.ok||ex.m.nl).toLowerCase()),'the right answer never appears as a wrong option');assert.equal(new Set(ex.options.map(o=>o.text)).size,ex.options.length)}
 assert.equal(L[0].m.nl,'het loket','most frequent mistake first')}

// ---- 3. Schedule: the engine never moves a review later than LerenSRS did.
{const rnd=S.seeded(42);for(let i=0;i<3000;i++){const s={seen:0,correct:0,wrong:0,streak:0,due:0,known:false};let now=T0,prevT=0;for(let j=0;j<8;j++){now+=Math.floor(rnd()*20)*DAY+Math.floor(rnd()*DAY);const ok=rnd()<0.7,ms=Math.floor(rnd()*30000),h=rnd()<0.2,ps=s.streak;s.seen++;SRS.update(s,ok,now);const plain=s.due;S.observe(s,{ok,ms,hint:h,prevT,prevStreak:ps,now});S.adjust(s,{ok,ms,hint:h,typicalMs:5000,now});assert(s.due<=plain,'engine made a review later');prevT=now}}}
{// slow but right is not «wrong»: the word still counts as right, the next review only comes sooner
 const a={seen:1,correct:1,wrong:0,streak:1,due:0,known:false,t:T0},b={...a};for(const s of [a,b]){s.seen++;SRS.update(s,true,T0+DAY)}
 S.adjust(a,{ok:true,ms:4000,typicalMs:5000,now:T0+DAY});S.adjust(b,{ok:true,ms:40000,typicalMs:5000,now:T0+DAY});
 assert.equal(a.correct,b.correct);assert.equal(a.streak,b.streak);assert(b.due<a.due&&b.due>T0+DAY,'slow right answer: sooner review, still a right answer')}
{// hint: next review within a day
 const s={seen:2,correct:2,wrong:0,streak:2,due:0,known:true,t:T0};s.seen++;SRS.update(s,true,T0+DAY);S.observe(s,{ok:true,hint:true,prevT:T0,prevStreak:2,now:T0+DAY});S.adjust(s,{ok:true,hint:true,now:T0+DAY});
 assert(s.due<=T0+2*DAY);assert.equal(s.h,1);assert.equal(s.gq,1)}

// ---- 4. Stages: guess, short-term, long-term, forgotten.
{const mk=()=>({seen:0,correct:0,wrong:0,streak:0,due:0,known:false});const ans=(s,ok,now,ms=5000)=>{const prevT=s.t||0,ps=s.streak;s.seen++;SRS.update(s,ok,now);S.observe(s,{ok,ms,prevT,prevStreak:ps,now});S.adjust(s,{ok,ms,typicalMs:5000,now})};
 const g=mk();ans(g,true,T0,800);assert.equal(S.stage(g,T0+6e4),'guess','one fast right answer is not evidence');
 const w=mk();ans(w,false,T0);ans(w,true,T0+6e4);assert.equal(S.stage(w,T0+2*6e4),'guess','right straight after wrong is a guess');
 const sh=mk();ans(sh,true,T0);ans(sh,true,T0+3600e3);ans(sh,true,T0+7200e3);assert.equal(S.stage(sh,T0+8000e3),'short','three right in one day: short-term memory');
 const lg=mk();ans(lg,true,T0);ans(lg,true,T0+DAY);ans(lg,true,T0+8*DAY);assert.equal(lg.lr,1);assert.equal(S.stage(lg,T0+8*DAY+3600e3),'long','recalled after a week: long-term');
 ans(lg,false,T0+30*DAY);assert.equal(S.stage(lg,T0+30*DAY+6e4),'forgotten');assert.equal(lg.lp,1);
 assert.equal(S.stage(mk(),T0),'new');assert(S.retention(sh,T0+30*DAY)<S.retention(sh,T0+8000e3))}

// ---- 5. Daily plan: personal, mastered words skipped, new words throttled when much is waiting.
{const items=Array.from({length:40},(_,i)=>({id:'w'+i,nl:'woord'+i,level:'a11'})),now=T0+40*DAY;
 const mastered={seen:6,correct:6,wrong:0,streak:5,due:now+20*DAY,known:true,t:now-DAY,r:'111111',lr:2};
 const forgot={seen:5,correct:3,wrong:2,streak:0,due:now-DAY,known:false,t:now-10*DAY,r:'11100',lp:1};
 const A={w0:mastered,w1:mastered,w2:forgot};const pA=S.dailyPlan({items,state:id=>A[id]||{},now,level:'a11'});
 assert(!pA.ids.includes('w0')&&!pA.ids.includes('w1'),'mastered words are not repeated');assert(pA.ids.includes('w2'),'a forgotten word is planned');
 assert(pA.sections.some(s=>s.kind==='new'),'room for new words');
 const B={};for(let i=0;i<12;i++)B['w'+i]={...forgot,t:now-(i+5)*DAY};const pB=S.dailyPlan({items,state:id=>B[id]||{},now,level:'a11',mistakes:[{nl:'na',why:'після',n:4}],topics:[{tag:'omdat',acc:0.4,n:10}]});
 assert(!pB.sections.some(s=>s.kind==='new'),'no new words when many old words wait');assert(pB.sections.some(s=>s.kind==='mistakes')&&pB.sections.some(s=>s.kind==='grammar'));
 assert.notDeepEqual(pA.ids,pB.ids,'different learners get different plans');
 const pM=S.dailyPlan({items,state:id=>A[id]||{},now,mistakes:[{nl:'woord0',id:'w0',why:'x',n:5},{nl:'woord2',id:'w2',why:'x',n:3}]});assert(!pM.ids.includes('w0'),'an old mistake on a mastered word is not planned again');
 const pC=S.dailyPlan({items,state:()=>({}),now,unfinished:{label:'Les 3'}});assert.equal(pC.sections[0].kind,'unfinished')}

// ---- 6. Mistakes notebook entries: old shape works, duplicates count up, list is capped.
{let L=[{nl:'de fiets',why:'велосипед',d:'2026-11-01'}];L=S.mistakeAdd(L,{nl:'de fiets',why:'велосипед'},'2026-12-01');assert.equal(L.length,1);assert.equal(L[0].n,2);assert.equal(L[0].d0,'2026-11-01');
 for(let i=0;i<100;i++)L=S.mistakeAdd(L,{nl:'w'+i,why:'x'},'2026-12-02');assert.equal(L.length,S.MAX_MISTAKES);
 assert.equal(S.cleanMistake({nl:'<b>x</b>'.repeat(100),why:1}).nl.length,160);assert.equal(S.cleanMistake({why:'no nl'}),null);
 assert(!('chosen' in S.mistakeAdd([],{nl:'a',why:'b',chosen:'my answer'},'2026-12-01')[0]),'the learner answer is never stored in the synced list');
 // 298 games log their mode code as `why`: stored as before (synced, older releases read it), shown as the source, never as
 // a meaning; a real one-word meaning stays a meaning.
 assert.equal(S.mistakeAdd([],{nl:'de pizzadoos',why:'afval'},'2026-12-01')[0].why,'afval','stored shape unchanged');
 const g=S.mistakesRanked([{nl:'de pizzadoos',why:'afval',d:'2026-11-01'},{nl:'de keuken',why:'kitchen',d:'2026-11-02'},{nl:'gaan: ik ga · ging · ben gegaan',why:'ks',d:'2026-11-03'}]);
 assert.deepEqual(g.map(m=>[m.why,m.src||'']),[['','afval'],['kitchen',''],['','ks']]);
 assert.equal(S.mistakeLesson(g,[{nl:'de keuken',tr:'kitchen'},{nl:'de tafel',tr:'table'},{nl:'de stoel',tr:'chair'},{nl:'het raam',tr:'window'}],{n:3,tr:m=>m.why||''}).flatMap(e=>(e.options||[]).map(o=>o.text)).filter(t=>t==='afval'||t==='ks').length,0,'a mode code is never an answer option')}

// ---- 7. AI summary: only level, topic tags and up to 5 words.
{const o=S.aiSummary({level:'a12',topics:[{tag:'omdat'},'perfectum','<script>','x'.repeat(40),'inversie'],words:['de fiets','<img src=x onerror=alert(1)>','a','b','c','d','e'],name:'Anna'});
 assert.deepEqual(Object.keys(o).sort(),['focus_words','level','weak_topics']);assert.deepEqual(o.weak_topics,['omdat','perfectum','inversie']);assert.equal(o.focus_words.length,5);assert(!JSON.stringify(o).includes('<'));assert(!JSON.stringify(o).includes('Anna'))}

// ---- 8. Sync and backups keep the new optional fields and stay valid.
{const l={seen:4,correct:3,wrong:1,streak:2,due:T0+DAY,known:true,t:T0,r:'0111',ms:4200,lr:1},c={seen:3,correct:2,wrong:1,streak:1,due:T0,known:false,t:T0-DAY,r:'011'};
 const o=M.wordMerge({seen:2,correct:1,wrong:1},l,c);assert.equal(o.r,'0111');assert.equal(o.ms,4200);assert.equal(o.lr,1);assert.equal(o.seen,5)}

// ---- 9. Wiring: every SRS answer path goes through srsUpdate, the learner answer key is never synced.
{const app=read('app.js');assert.equal((app.match(/LerenSRS\.update\(/g)||[]).length,1,'only srsUpdate calls LerenSRS.update');
 assert(/SYNC_SKIP=new Set\([^)]*"leren_mistake_answers","leren_mistake_answers_on"/.test(app),'learner answers stay on the device');
 const html=read('index.html');assert(/modules\/smart\/engine\.js\?v=\d+" defer/.test(html),'engine loads deferred (no first-screen cost)')}
// ---- 10. Belgian cards are appended only: each is the last row of its lesson, so positional ids (course_<lesson>_<n>) of
// existing cards do not move. (Checked against release 298 when written: 596 ids unchanged, 7 new.)
{const c=vm.createContext({console,window:{}});c.globalThis=c;vm.runInContext(read('course-curriculum.js'),c);const C=c.LerenCurriculum;
 const all={...C.lessons,...(C.a12&&C.a12.lessons||{}),...(C.a2&&C.a2.lessons||{})},rows=k=>all[k][4].trim().split('\n').map(l=>l.split('|')[0]);
 const tail={huisarts:['de huisarts'],diensten:['de gemeente'],buren:['Goeiendag','Amai!','plezant'],openbaar:['de NMBS'],a2bank:['Bancontact']};
 for(const [k,w] of Object.entries(tail))assert.deepEqual(rows(k).slice(-w.length),w,'appended at the end of '+k);
 const R=ctx.LerenSmartRules;assert(R&&R.belgian,"rules loaded");for(const w of ['Goeiendag','Amai!','plezant','de NMBS','Bancontact','het ziekenfonds'])assert(R.belgian(w,'uk'),'usage note for '+w)}
console.log('PASS smart-engine: shuffles uniform, schedule only earlier, stages, personal plan, notebook, AI summary, sync, Belgian cards appended only');
