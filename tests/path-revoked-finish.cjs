// Release 276 · audit finding P1: a lesson finish that tab A took back must not come back through tab B's next save.
// Real LerenLearningPath models on one shared synthetic storage (two tabs), as in the audit's reproduction.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),html=require(__dirname+'/lib/app-source.cjs')(),script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const ctx=vm.createContext({console});
vm.runInContext(read('course-curriculum.js')+'\n'+script.slice(0,script.indexOf('function validStored'))+'\nglobalThis.fixture={DATA,LerenCurriculum};',ctx);
vm.runInContext(read('modules/learning-path/core.js'),ctx);
const core=ctx.LerenLearningPath,course=core.catalog(ctx.fixture.DATA,ctx.fixture.LerenCurriculum);
const shared=()=>{const data={};return {getItem:k=>k in data?data[k]:null,setItem:(k,v)=>{data[k]=v},data}};
const done=st=>JSON.parse(st.data[core.KEY]||'{}').completed||{};
const finishOpen=(m,id)=>{m.start();m.begin(id);const s=m.state.session;s.phase=2;s.index=s.ids.length;s.answers=s.ids.map(()=>true);return m.finish()};
const L=course.lessons[0].id,L2=course.lessons[1].id;

// 1. The audit's scenario: B reads A's finish, A takes it back (store rolled back), B does an ordinary action.
{
 const st=shared(),A=core.create(course,st),B=core.create(course,st);
 A.start();const before=st.data[core.KEY];
 finishOpen(A,L);assert.equal(done(st)[L]>=0,true,'A stored the finish');
 B.sync();assert(L in B.state.completed,'B read the finish of A');
 // The app puts the stored values back and A takes the finish out of memory (progressTx refused).
 st.data[core.KEY]=before;A.undoFinish();
 B.sync();B.home();
 assert.equal(L in done(st),false,'an ordinary save of B must not write the taken-back lesson again');
 assert.equal(L in B.state.completed,false,'B shows what a reload would show');
}
// 2. What B finished itself stays, even when A's rollback happens at the same time.
{
 const st=shared(),A=core.create(course,st),B=core.create(course,st);
 finishOpen(B,L2);const before=st.data[core.KEY];
 finishOpen(A,L);B.sync();
 st.data[core.KEY]=before;A.undoFinish();B.sync();B.home();
 assert(L2 in done(st),'B keeps the lesson B finished');assert.equal(L in done(st),false,'A\'s taken-back lesson stays gone');
}
// 3. A finish that is not taken back still reaches the other tab and stays after saves in both tabs.
{
 const st=shared(),A=core.create(course,st),B=core.create(course,st);
 finishOpen(A,L);B.sync();B.home();A.home();
 assert(L in done(st),'a normal finish is kept');assert(L in B.state.completed&&L in A.state.completed);
}
// 4. A reload (new model) of a tab sees only the stored route, and a better result of the other tab still wins.
{
 const st=shared(),A=core.create(course,st),B=core.create(course,st);
 finishOpen(A,L);B.sync();const again=core.create(course,st);assert(L in again.state.completed);
 B.home();assert(L in done(st));
}
console.log('PASS: a lesson taken back in one tab is not written again by another tab; own and normal finishes are kept');
