// Release 276 guards (Codex NO-GO of 275), Node only (vm), synthetic data. The browser scenarios are in
// tests/release-276-progress-browser.cjs; here the route model and today's plan are checked against a storage that
// behaves like Chromium's localStorage in two renderer processes: each tab has its own copy, a write reaches the other
// tab later (deliver()) and fires a storage event there.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const ctx={};vm.createContext(ctx);for(const f of ['modules/learning-path/core.js','modules/guided/core.js'])vm.runInContext(read(f),ctx);
const P=ctx.LerenLearningPath,G=ctx.LerenGuided;
const ids=n=>Array.from({length:n},(_,i)=>'w'+i);
const course={lessons:[{id:'a',ids:['w0','w1'],chapter:'ch'},{id:'b',ids:['w2','w3'],chapter:'ch'},{id:'c',ids:['w4','w5'],chapter:'ch'}],chapters:[{id:'ch',level:'A1.1'}],cards:new Map(ids(6).map(id=>[id,{id}]))};
// Two (or more) tabs over one store; writes reach the other tabs only on deliver().
function processes(){
 const disk=new Map(),tabs=[];
 const tab=()=>{const cache=new Map(disk),queue=[],t={cache,queue,writes:0,listeners:[],
  storage:{getItem:k=>cache.has(k)?cache.get(k):null,setItem:(k,v)=>{v=String(v);cache.set(k,v);disk.set(k,v);t.writes++;for(const o of tabs)if(o!==t)o.queue.push([k,v])},removeItem:k=>{cache.delete(k);disk.delete(k)}},
  deliver(){while(queue.length){const [k,v]=queue.shift();cache.set(k,disk.get(k));for(const f of t.listeners)f(k,v)}}};tabs.push(t);return t};
 return {disk,tab,settle(){for(let i=0;i<10;i++){if(tabs.every(t=>!t.queue.length))return i;for(const t of tabs)t.deliver()}throw new Error('tabs never settle (write ping-pong)')}};
}
function play(m,id){assert(m.begin(id));for(let p=0;p<3;p++){m.state.session.ids.forEach(w=>assert(m.advance(w,true)));if(p<2)assert(m.nextPhase())}return m.finish()}
const checks=[];const check=(name,fn)=>checks.push([name,fn]);

check('276 D1: two tabs finish two lessons inside the propagation window → both lessons stored after one repair',()=>{
 const w=processes(),A=w.tab(),B=w.tab(),a=P.create(course,A.storage),b=P.create(course,B.storage);
 for(const [t,m] of [[A,a],[B,b]])t.listeners.push(k=>{if(k===m.key)m.sync()});
 play(a,'a');play(b,'b'); // B has not seen A's writes yet
 assert.deepEqual(Object.keys(JSON.parse(w.disk.get('leren_path_v1')).completed),['b'],'275 behaviour: the later write erased A’s lesson');
 const rounds=w.settle();assert(rounds<=3,'converges quickly');
 assert.deepEqual({...JSON.parse(w.disk.get('leren_path_v1')).completed},{a:2,b:2},'both lessons stored');
 assert.deepEqual({...P.create(course,{getItem:k=>w.disk.get(k)??null,setItem(){}}).state.completed},{a:2,b:2},'after reload');
});
check('276 P1 (Codex 30.11): a finish rolled back in tab A never comes back through tab B (sync, then normal navigation)',()=>{
 const w=processes(),A=w.tab(),B=w.tab(),a=P.create(course,A.storage),b=P.create(course,B.storage);
 for(const [t,m] of [[A,a],[B,b]])t.listeners.push(k=>{if(k===m.key)m.sync()});
 play(b,'b');w.settle(); // a valid lesson of B, stored and seen by A
 const before=A.storage.getItem(a.key);play(a,'a');w.settle();assert.equal(b.state.completed.a,2,'B has taken A’s finish in');
 A.storage.setItem(a.key,before);a.undoFinish();w.settle(); // A's commit is refused elsewhere and rolled back (progressTx)
 b.sync();b.home();w.settle(); // B synchronises again and navigates normally (home() saves)
 const disk=()=>({...JSON.parse(w.disk.get('leren_path_v1')).completed});
 assert.deepEqual(disk(),{b:2},'the rolled-back lesson a stays gone, B’s own lesson b stays');
 assert.equal(b.state.completed.a,undefined,'B no longer shows lesson a');
 assert.deepEqual({...P.create(course,{getItem:k=>w.disk.get(k)??null,setItem(){}}).state.completed},{b:2},'after reload');
 play(a,'a');w.settle();assert.deepEqual(disk(),{a:2,b:2},'A finishes the lesson again: both lessons stored');
});
check('276 D1: three tabs, each finishes a lesson at the same time',()=>{
 const w=processes(),T=[w.tab(),w.tab(),w.tab()],M=T.map(t=>P.create(course,t.storage));
 T.forEach((t,i)=>t.listeners.push(k=>{if(k===M[i].key)M[i].sync()}));
 play(M[0],'a');play(M[1],'b');play(M[2],'c');w.settle();
 assert.deepEqual({...JSON.parse(w.disk.get('leren_path_v1')).completed},{a:2,b:2,c:2});
});
check('276 D1: no write when nothing is missing (no ping-pong between tabs)',()=>{
 const w=processes(),A=w.tab(),B=w.tab(),a=P.create(course,A.storage),b=P.create(course,B.storage);
 for(const [t,m] of [[A,a],[B,b]])t.listeners.push(k=>{if(k===m.key)m.sync()});
 play(a,'a');w.settle();const n=A.writes+B.writes;b.sync();a.sync();w.settle();assert.equal(A.writes+B.writes,n,'idle tabs do not write');
});
check('276 D1: the repair is off after the whole progress was replaced elsewhere (account switch)',()=>{
 const w=processes(),A=w.tab(),B=w.tab();let allowed=true;const a=P.create(course,A.storage,{repair:()=>allowed}),b=P.create(course,B.storage);
 A.listeners.push(k=>{if(k===a.key)a.sync()});play(a,'a');B.deliver();
 allowed=false;B.storage.setItem('leren_path_v1',JSON.stringify({version:1,started:true,completed:{c:1}})); // the other account's route
 A.deliver();assert.deepEqual({...JSON.parse(w.disk.get('leren_path_v1')).completed},{c:1},'A does not write its lessons into the other account');
});
check('276 D2: save() reports a refused write; undoFinish() takes the lesson out of memory again',()=>{
 const m0=new Map();let refuse=false;const s={getItem:k=>m0.get(k)??null,setItem:(k,v)=>{if(refuse)throw Error('quota');m0.set(k,String(v))}};
 const m=P.create(course,s);assert(m.begin('a'));m.state.session.phase=2;m.state.session.index=2;m.state.session.answers=[true,true];assert.equal(m.save(),true);
 refuse=true;const f0=m.fails;const r=m.finish();assert.equal(r.correct,2);assert.equal(m.fails,f0+1);assert.equal(m.persistent,false);
 assert.equal(m.undoFinish(),true);assert.equal(m.undoFinish(),false,'one undo per finish');assert.equal(Object.hasOwn(m.state.completed,'a'),false,'not finished in memory');assert.equal(m.state.session.index,2,'still on the last card');
 refuse=false;assert.equal(m.save(),true);assert.equal(m.persistent,true,'the warning goes away after a successful write');
 assert.equal(JSON.parse(m0.get('leren_path_v1')).completed.a,undefined,'a later save does not bring the lesson back');
 assert.equal(m.finish().correct,2,'finishing again works');assert.equal(JSON.parse(m0.get('leren_path_v1')).completed.a,2);
});
check('276 D3: a refused step write is counted, forget() drops the plan kept in memory',()=>{
 const m0=new Map();let refuse=false;const s={getItem:k=>m0.get(k)??null,setItem:(k,v)=>{if(refuse)throw Error('quota');m0.set(k,String(v))},removeItem:k=>m0.delete(k)};
 const st=G.start(s,{steps:G.plan({goal:10})});const id=st.steps[0].id;refuse=true;const f0=G.fails;
 assert.equal(G.complete(s,st,id,{correct:2,total:2,gain:10}),false,'Codex P0: a refused step is not confirmed');assert.equal(G.fails,f0+1);assert.equal(G.today(s).steps[0].done,false,'memory = storage: the step stays open');assert.equal(st.paid.length,0,'nothing paid');
 G.forget();assert.equal(G.today(s).steps[0].done,false,'after a rolled-back commit the stored plan is shown');refuse=false;
 const again=G.today(s);assert.equal(G.complete(s,again,id,{correct:2,total:2,gain:10}),true,'the step can be completed after the retry');assert.equal(G.today(s).paid.length,1);
});
check('276: app.js keeps one commit for the finish and never absorbs memory-only points',()=>{
 const app=read('app.js'),ui=read('modules/learning-path/ui.js'),has=(re,msg)=>assert(re.test(app),msg),not=(re,msg)=>assert(!re.test(app),msg);
 has(/const TX_KEYS=\["leren_path_v1","leren_path_rewards_v1","leren_xp_v2","poly_score","poly_daily","leren_today_v1"\]/,'one list of finish keys');
 not(/xpAbsorb\(lsGet\("leren_xp_v2",null\),score\)/,'no absorb of the in-memory score');
 assert.match(ui,/function finishCommit\(\)/);assert.doesNotMatch(ui,/const result=model\.finish\(\),gain=/,'finish goes through finishCommit');
 has(/"leren_epoch_v1"/,'epoch key');has(/progressEpochBump\(\);Object\.keys\(local\)\.forEach\(k=>localStorage\.removeItem\(k\)\)/,'account switch bumps the epoch before replacing data');
});

let failed=0;for(const [name,fn] of checks){try{fn();console.log('  ok '+name)}catch(e){failed++;console.log('  FAIL '+name+': '+e.message)}}
if(failed){console.log('FAIL: release 276 guards — '+failed+' of '+checks.length);process.exitCode=1}else console.log('PASS: release 276 guards — '+checks.length+' checks (two/three tabs at the same time, no ping-pong, account switch, refused writes, undo)');
