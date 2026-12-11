// TEST-057A · synthetic learners against Smart Engine 2.0 (modules/smart/engine.js) + the existing schedule (LerenSRS).
// NOT proof of teaching effect: the learners are simple random models. It checks that the engine behaves sensibly:
// stages separate guessers from real learners, slow-but-right learners are not treated as failing, mastered words are
// not repeated, new words slow down when much is waiting. Usage: node tools/smart-simulate.cjs [out.json]
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),ctx=vm.createContext({console,Math,Date});
for(const f of ['modules/review/srs.js','modules/smart/engine.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const S=ctx.LerenSmart,SRS=ctx.LerenSRS,DAY=864e5,T0=Date.UTC(2026,0,5,8);
const WORDS=Array.from({length:300},(_,i)=>({id:'w'+i,nl:'woord'+i,level:'a11'}));
// p(day, word) = chance of a right answer. ms = answer time. hint = chance to use a hint.
const PROFILES={
 p0:{p:()=>0,ms:6000},p25:{p:()=>0.25,ms:6000},p50:{p:()=>0.5,ms:6000},p75:{p:()=>0.75,ms:6000},p100:{p:()=>1,ms:6000},
 random:{p:()=>0.25,ms:1500,note:'taps fast and at random among 4 options'},
 slowRight:{p:()=>0.9,ms:30000,note:'90 % right but slow'},
 hintHeavy:{p:()=>0.85,ms:7000,hint:0.6,note:'85 % right, uses a hint on 60 % of questions'},
 weakGrammar:{p:()=>0.8,ms:6000,weak:true,note:'words fine, omdat word order weak'},
 improving:{p:(d,days)=>0.35+0.6*d/days,ms:8000,note:'35 % → 95 % over the period'},
 memory:{p:null,ms:6000,note:'answers from a hidden forgetting curve: right when it still remembers'}};
function simulate(name,days,seed){
 const P=PROFILES[name],rnd=S.seeded(seed),store={},mistakes=[],slips={omdat:''};let answers=0,right=0,planned=0,newWords=0,masteredInPlan=0;const hidden={};
 for(let d=0;d<days;d++){
  const now=T0+d*DAY+9*3600e3,topics=S.weakTopics({omdat:{r:slips.omdat}});
  const plan=S.dailyPlan({items:WORDS,state:id=>store[id]||{},mistakes,topics,level:'a11',now,max:14,rnd});
  for(const id of plan.ids){const s0=store[id];if(s0&&S.stage(s0,now)==='long'&&S.retention(s0,now)>=0.85&&!(s0.due<=now))masteredInPlan++}
  planned+=plan.ids.length;
  for(const sec of plan.sections)for(const it of sec.items){if(!it.id||!it.id.startsWith('w'))continue;const s=store[it.id]||(store[it.id]={seen:0,correct:0,wrong:0,streak:0,due:0,known:false});
   if(!s.seen)newWords++;
   let ok;if(P.p)ok=rnd()<P.p(d,days);else{const h=hidden[it.id]||(hidden[it.id]={hl:1,t:now});const R=Math.pow(2,-(now-h.t)/DAY/h.hl);ok=rnd()<R;h.hl=ok?h.hl*2.2:Math.max(0.5,h.hl*0.5);h.t=now}
   const hint=!!P.hint&&rnd()<P.hint,ms=Math.round(P.ms*(0.6+0.8*rnd())),prevT=s.t||0,ps=s.streak||0;
   s.seen++;SRS.update(s,ok,now);S.observe(s,{ok,ms,hint,prevT,prevStreak:ps,now});S.adjust(s,{ok,ms,hint,typicalMs:S.typicalMs(store),now});
   answers++;if(ok)right++;else{const m=S.mistakeAdd(mistakes,{nl:it.nl,id:it.id,why:'x'},String(d));mistakes.length=0;mistakes.push(...m)}}
  if(P.weak)for(let k=0;k<3;k++)slips.omdat=(slips.omdat+(rnd()<0.3?'1':'0')).slice(-20);else slips.omdat=(slips.omdat+(rnd()<0.85?'1':'0')).slice(-20);
 }
 const end=T0+days*DAY+9*3600e3,stages={new:0,guess:0,learning:0,short:0,long:0,forgotten:0};let R=0,n=0;
 for(const w of WORDS){const s=store[w.id];const st=S.stage(s||{},end);stages[st]++;if(s&&s.seen){R+=S.retention(s,end);n++}}
 const grammarPlanned=S.weakTopics({omdat:{r:slips.omdat}}).length>0;
 return {profile:name,days,answers,accuracy:answers?Math.round(right/answers*100):0,seen:n,newWords,avgPlan:Math.round(planned/days*10)/10,stages,meanRetention:n?Math.round(R/n*100)/100:0,masteredInPlan,grammarPlanned,
  hintedWords:Object.values(store).filter(s=>s.h).length,note:P.note||''};
}
if(require.main===module){
const out={generated:new Date().toISOString().slice(0,10),words:WORDS.length,warning:'Synthetic learners only. Not evidence of teaching effectiveness.',runs:[]};
for(const days of [30,90])for(const name of Object.keys(PROFILES))out.runs.push(simulate(name,days,days*31+name.length*7));
const file=process.argv[2];if(file){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,JSON.stringify(out,null,1)+'\n')}
const pad=(v,n)=>String(v).padEnd(n);console.log(pad('profile',12)+pad('days',5)+pad('acc%',5)+pad('seen',5)+pad('plan/d',7)+'guess short long forgot  R    mastered-in-plan grammar');
for(const r of out.runs)console.log(pad(r.profile,12)+pad(r.days,5)+pad(r.accuracy,5)+pad(r.seen,5)+pad(r.avgPlan,7)+pad(r.stages.guess,6)+pad(r.stages.short,6)+pad(r.stages.long,5)+pad(r.stages.forgotten,8)+pad(r.meanRetention,5)+pad(r.masteredInPlan,17)+r.grammarPlanned);
}
module.exports={simulate,PROFILES};
