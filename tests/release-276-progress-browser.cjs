// Release 276 · browser regression for the Codex NO-GO of 275 (three confirmed progress-loss defects).
// Chromium (Playwright), localhost, synthetic learner, no network, no Service Worker. Every scenario goes through the real
// lesson finish of the app (the route screen renders the last card → model.finish → recordPathResult → today's step).
//
// D1  Two tabs finish two different lessons at the same time. In Chromium every tab has its own renderer process with its
//     own copy of localStorage; a write reaches the other tab a few milliseconds later (and then fires a storage event).
//     The test reproduces that window deterministically: from the moment the race starts, each tab reads the keys as they
//     were at that moment (except what it writes itself) and its storage events are held back; after both finishes the
//     window closes and the held events are delivered. 275: the second write erased the first tab's lesson, its best
//     result and its 25 XP (25 of 50 left after a reload). Expected: both lessons, both results, 50 XP — before and after
//     reloading both tabs, and the same result again pays nothing.
// D2  A refused write while finishing (each key of the finish on its own, and all keys). 275: XP were paid while the
//     lesson was not saved (or the opposite), and points held only in memory were later absorbed as unkeyed XP, so the
//     same lesson paid again. Expected: nothing of the finish is stored, the page shows the same as a reload (score,
//     lesson, step), a visible «not saved» alert; after storage works again «Try again» records the lesson and pays
//     25 XP exactly once.
// D3  Same refusals, checked on today's plan: 275 marked the step done (kept in memory and written by the next save) for a
//     lesson that was not saved. Expected: the step stays open until the lesson is saved; after the retry it is done once.
// Run: node tests/release-276-progress-browser.cjs   (ROOT=<dir> serves another checkout, e.g. the 275 code for «before»).
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
let chromium;try{({chromium}=require('playwright'))}catch{console.log('SKIP: Playwright is not installed');process.exit(0)}
const root=process.env.ROOT?path.resolve(process.env.ROOT):path.join(__dirname,'..');
const MIME={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.json':'application/json','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));if(f.endsWith(path.sep))f+='index.html';if(!f.startsWith(root)||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});fs.createReadStream(f).pipe(r)});
const SEED={poly_ui:'uk',leren_welcome_seen:'true',leren_tour_done:'true',leren_level_asked:'true',leren_onboarding_language_v1:'1',leren_start_known_v1:'"zero"',leren_release_seen:JSON.stringify(fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8').match(/const RELEASE_VERSION="(\d+)"/)[1]),leren_profile_v1:JSON.stringify({v:1,pace:'balanced',namePrompt:'done',source:'existing'})};
const KEYS=['leren_path_v1','leren_path_rewards_v1','leren_xp_v2','poly_score','poly_daily','leren_today_v1'];
// What the app has stored (and what a reload would show).
const stored=p=>p.evaluate(()=>{const j=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
 const x=LerenMerge.xpAbsorb(j('leren_xp_v2'),Number(localStorage.getItem('poly_score'))||0);
 return {completed:j('leren_path_v1')?.completed||{},rewards:j('leren_path_rewards_v1')||{},xp:LerenMerge.xpTotal(x),grants:x.g||{},base:x.base||0,today:j('leren_today_v1')}});
// What the page shows / holds in memory.
const shown=p=>p.evaluate(()=>({completed:{...learningPath.model.state.completed},xp:score,today:LerenGuided.today({getItem:k=>localStorage.getItem(k)})}));
// The open lesson jumps to its end (all answers right) and the route screen renders it: the app's real finish.
const finishOpen=p=>p.evaluate(()=>{const m=learningPath.model,s=m.state.session;s.phase=2;s.index=s.ids.length;s.answers=s.ids.map(()=>true);m.save();learningPath.refresh();return s.lesson});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://localhost:'+server.address().port+'/';
 let browser;try{browser=await chromium.launch()}catch{console.log('SKIP: no Chromium');server.close();return}
 const results=[],fails=[];
 const run=async(name,fn)=>{try{await fn();results.push('ok '+name)}catch(e){fails.push(name+': '+e.message.split('\n')[0])}};
 const newCtx=async()=>{const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());return ctx};
 const open=async(ctx,errors)=>{const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(base);await p.waitForFunction(()=>window.learningPath&&typeof recordPathResult==='function');return p};
 const reload=async p=>{await p.reload();await p.waitForFunction(()=>window.learningPath&&typeof recordPathResult==='function')};
 try{
  // ---------------- D1: two tabs finish two lessons within the propagation window ----------------
  await run('D1 two tabs finish two lessons at the same time',async()=>{
   const ctx=await newCtx(),errors=[];const a=await open(ctx,errors);
   await a.evaluate(s=>{for(const [k,v] of Object.entries(s))localStorage.setItem(k,v)},SEED);await reload(a);const b=await open(ctx,errors);
   // A: today's session → first lesson. B: the next lesson of the same topic from the course map.
   const ids=await a.evaluate(()=>{learningPath.start();const m=learningPath.model,l=m.state.session.lesson,ls=LerenLearningPath.catalog(DATA,LerenCurriculum).lessons,i=ls.findIndex(x=>x.id===l);return [l,ls[i+1].id]});
   await b.waitForFunction(id=>learningPath.model.state.session?.lesson===id,ids[0],{timeout:5000}).catch(()=>{});
   // B opens the topic on the course map, taps the lesson row and «Почати урок».
   const row=await b.evaluate(id=>{const l=learningPath.model.lesson(id),ch=LerenLearningPath.catalog(DATA,LerenCurriculum).chapters.find(c=>c.id===l.chapter);learningPath.chapter(ch.id);return ch.lessons.findIndex(x=>x.id===id)},ids[1]);
   await b.locator('#learningPath .fh-lesson-row').nth(row).click();await b.locator('#learningPath .lp-primary').first().click();
   await b.waitForFunction(id=>learningPath.model.state.session?.lesson===id&&document.querySelector('#learningPath .lp-exercise'),ids[1],{timeout:5000});
   await a.waitForFunction(()=>document.querySelector('#learningPath .lp-exercise'),null,{timeout:5000});
   await a.waitForTimeout(150);
   // The window opens in both tabs at the same moment.
   const shim=keys=>{const g=Storage.prototype.getItem,st=Storage.prototype.setItem,race={hold:true,events:[],stale:new Map()};
    for(const k of keys)race.stale.set(k,g.call(localStorage,k));window.__race=race;
    Storage.prototype.getItem=function(k){if(this===localStorage&&race.hold&&race.stale.has(k))return race.stale.get(k);return g.call(this,k)};
    Storage.prototype.setItem=function(k,v){if(this===localStorage&&race.hold)race.stale.delete(k);return st.call(this,k,v)};
    addEventListener('storage',e=>{if(race.hold&&!e.__replay){e.stopImmediatePropagation();race.events.push({key:e.key,oldValue:e.oldValue,newValue:e.newValue,url:e.url})}},true)};
   await Promise.all([a.evaluate(shim,KEYS),b.evaluate(shim,KEYS)]);
   const la=await finishOpen(a);await a.waitForTimeout(80);const lb=await finishOpen(b);await b.waitForTimeout(80);
   assert.deepEqual([la,lb],ids);
   // The window closes: reads are live again and the held storage events arrive.
   const release=()=>{const r=window.__race;r.hold=false;for(const e of r.events){const ev=new StorageEvent('storage',{...e,storageArea:localStorage});ev.__replay=true;dispatchEvent(ev)}return r.events.length};
   const held=[await b.evaluate(release),await a.evaluate(release)];assert(held[0]>0&&held[1]>0,'storage events were held in both tabs: '+held);
   await a.waitForTimeout(400);
   for(const [name,p] of [['A',a],['B',b]]){
    const s=await stored(p);
    assert(s.completed[ids[0]]>0&&s.completed[ids[1]]>0,name+': both lessons stored: '+JSON.stringify(s.completed)+', XP '+s.xp+' of 50');
    assert.equal(s.rewards[ids[0]],5,name+': best result of A’s lesson');assert.equal(s.rewards[ids[1]],5,name+': best result of B’s lesson');
    assert.equal(s.xp,50,name+': 50 XP stored');assert.equal(s.base,0,'no unkeyed XP');
   }
   await reload(a);await reload(b);
   for(const [name,p] of [['A',a],['B',b]]){const v=await shown(p);assert(v.completed[ids[0]]>0&&v.completed[ids[1]]>0,name+' after reload: both lessons');assert.equal(v.xp,50,name+' after reload: 50 XP')}
   const again=await b.evaluate(([x,y])=>[recordPathResult(x,5,5),recordPathResult(y,5,5),score],ids);assert.deepEqual(again,[0,0,50],'the same results pay nothing again');
   assert.deepEqual(errors,[],'no page errors');await ctx.close();
  });
  // ---------------- D2 + D3: refused writes while finishing ----------------
  for(const refuse of [...KEYS.filter(k=>k!=='poly_daily'),'all']){
   await run('D2/D3 refused write of '+refuse,async()=>{
    const ctx=await newCtx(),errors=[];const p=await open(ctx,errors);
    await p.evaluate(s=>{for(const [k,v] of Object.entries(s))localStorage.setItem(k,v)},SEED);await reload(p);
    const lesson=await p.evaluate(()=>{learningPath.start();return learningPath.model.state.session.lesson});
    const before=await stored(p);assert.equal(before.xp,0);
    await p.evaluate(keys=>{const st=Storage.prototype.setItem;window.__refuse=true;Storage.prototype.setItem=function(k,v){if(this===localStorage&&window.__refuse&&keys.includes(k)){const e=new Error('quota');e.name='QuotaExceededError';throw e}return st.call(this,k,v)}},refuse==='all'?KEYS:[refuse]);
    await finishOpen(p);await p.waitForTimeout(200);
    const s1=await stored(p),v1=await shown(p),ui=await p.evaluate(()=>({alert:!!document.querySelector('#learningPath [data-save="failed"]'),points:document.querySelector('#learningPath')?.textContent.includes('+25'),step:document.querySelector('#learningPath')?.dataset.screen}));
    // D2: XP and the lesson are stored together or not at all; the page matches storage.
    const lessonStored=s1.completed[lesson]>0,paid=s1.grants['p:'+lesson]>0;
    assert.equal(paid,lessonStored,'XP paid ⇔ lesson stored (lesson '+lessonStored+', XP '+s1.xp+')');
    assert.equal(s1.base,0,'no unkeyed XP');
    assert.equal(v1.xp,s1.xp,'the page shows the stored XP ('+v1.xp+' vs '+s1.xp+')');
    assert.equal(v1.completed[lesson]>0,lessonStored,'the page shows the stored lesson');
    // D3: today's step is done only together with its lesson.
    const step=t=>t?.steps?.find(x=>x.kind==='lesson'&&x.lesson===lesson);
    assert.equal(!!step(s1.today)?.done,lessonStored,'stored step done ⇔ lesson stored');
    assert.equal(!!step(v1.today)?.done,lessonStored,'shown step done ⇔ lesson stored');
    assert(!lessonStored,'a refused write of '+refuse+' does not leave a half-saved finish');
    assert(ui.alert&&!ui.points,'visible «not saved» alert, no «+25» '+JSON.stringify(ui));
    // Storage works again: a later save of anything must not bring back points or a step that were never stored.
    await p.evaluate(()=>{window.__refuse=false;saveStore();learningPath.model.save()});
    const s2=await stored(p);assert.equal(s2.xp,0,'no points appear after storage works again');assert.equal(!!step(s2.today)?.done,false,'the step stays open');
    // «Try again» records the lesson, its result, 25 XP and the step — once.
    await p.click('#learningPath [data-action="retry-save"]');await p.waitForTimeout(200);
    const s3=await stored(p);assert(s3.completed[lesson]>0,'lesson stored after retry');assert.equal(s3.xp,25,'25 XP after retry');assert.equal(s3.rewards[lesson],5);
    assert.equal(step(s3.today)?.done,true,'step done after retry');assert.equal(s3.today.paid.length,1,'step paid once');
    await reload(p);const v4=await shown(p),s4=await stored(p);
    assert.equal(v4.xp,25,'after reload 25 XP');assert(v4.completed[lesson]>0);assert.equal(s4.base,0);
    assert.deepEqual(await p.evaluate(l=>[recordPathResult(l,5,5),score],lesson),[0,25],'no second payment');
    assert.deepEqual(errors,[],'no page errors');await ctx.close();
   });
  }
  // ---------------- D4 (audit 30.11): a rolled-back finish while a second tab is open ----------------
  // 276 before the fix: tab B took tab A's finished lesson / points in from the storage events, saw the rollback as a lost
  // concurrent write and wrote that part back: a lesson saved with 0 XP, or 25 XP and the best result without the lesson.
  for(const refuse of ['leren_today_v1','poly_score','leren_path_v1']){
   await run('D4 refused write of '+refuse+' with a second tab open',async()=>{
    const ctx=await newCtx(),errors=[];const a=await open(ctx,errors);
    await a.evaluate(s=>{for(const [k,v] of Object.entries(s))localStorage.setItem(k,v)},SEED);await reload(a);const b=await open(ctx,errors);
    const lesson=await a.evaluate(()=>{learningPath.start();return learningPath.model.state.session.lesson});await b.waitForTimeout(300);
    await a.evaluate(k=>{const st=Storage.prototype.setItem;window.__refuse=true;Storage.prototype.setItem=function(kk,v){if(this===localStorage&&window.__refuse&&kk===k){const e=new Error('quota');e.name='QuotaExceededError';throw e}return st.call(this,kk,v)}},refuse);
    await finishOpen(a);await a.waitForTimeout(1000);
    // Both tabs check again (shown again after the back/forward cache, or a tab switch).
    await a.evaluate(()=>{window.__refuse=false;progressRepair()});await b.evaluate(()=>{progressRepair();learningPath.model.sync();learningPath.model.home()}); // Codex P1: B syncs again and navigates normallyawait a.waitForTimeout(500);
    const s1=await stored(a),step=t=>t?.steps?.find(x=>x.kind==='lesson'&&x.lesson===lesson);
    assert(await a.evaluate(()=>!!document.querySelector('#learningPath [data-save="failed"]')),'«not saved» alert in A');
    assert.deepEqual({lesson:s1.completed[lesson]||0,xp:s1.xp,reward:s1.rewards[lesson]||0,step:!!step(s1.today)?.done},{lesson:0,xp:0,reward:0,step:false},'nothing of the rolled-back finish is stored');
    await a.click('#learningPath [data-action="retry-save"]');await a.waitForTimeout(500);
    const s2=await stored(a);assert.deepEqual({lesson:s2.completed[lesson],xp:s2.xp,reward:s2.rewards[lesson],step:step(s2.today)?.done},{lesson:5,xp:25,reward:5,step:true},'«Try again» saves all of it once');
    await reload(b);assert.equal((await stored(b)).xp,25,'tab B after reload: 25 XP');
    assert.deepEqual(errors,[],'no page errors');await ctx.close();
   });
  }

  // ---------------- D5 (Codex audit 30.11): a daily step skipped automatically while its write is refused ----------------
  // A review step with nothing to review is skipped (marked done without a reward). complete() used to return true for a
  // refused write; now it returns false, and the skip must show «not saved» with «Try again» instead of looping.
  await run('D5 refused write of an automatically skipped daily step',async()=>{
   const ctx=await newCtx(),errors=[];const p=await open(ctx,errors);
   await p.evaluate(s=>{for(const [k,v] of Object.entries(s))localStorage.setItem(k,v)},SEED);
   await p.evaluate(()=>{const d=LerenGuided.day();localStorage.setItem('leren_today_v1',JSON.stringify({v:1,date:d,course:'A1.1',round:1,paid:[],badges:[],
    steps:[{id:d+':0:review',kind:'review',min:2,words:3,done:false},{id:d+':1:lesson',kind:'lesson',min:6,done:false}]}))});
   await reload(p);await p.waitForSelector('#learningPath [data-action=start]');
   const before=await p.evaluate(()=>localStorage.getItem('leren_today_v1'));
   await p.evaluate(()=>{const st=Storage.prototype.setItem;window.__refused=0;window.__ok=()=>{Storage.prototype.setItem=st};Storage.prototype.setItem=function(k,v){if(this===localStorage&&k==='leren_today_v1'){window.__refused++;throw new DOMException('quota','QuotaExceededError')}return st.call(this,k,v)}});
   await p.click('#learningPath [data-action=start]');await p.waitForTimeout(300);
   assert.equal(await p.evaluate(()=>window.__refused),1,'one refused write, no loop');
   assert(await p.locator('#learningPath [data-action=retry-save]').isVisible(),'«Try again» shown');
   assert.equal(await p.evaluate(()=>localStorage.getItem('leren_today_v1')),before,'the stored plan is unchanged');
   assert.equal(await p.evaluate(()=>LerenGuided.current(LerenGuided.today(localStorage)).kind),'review','the review step stays open');
   await p.evaluate(()=>window.__ok());await p.click('#learningPath [data-action=retry-save]');await p.waitForTimeout(300);
   const t=await p.evaluate(()=>JSON.parse(localStorage.getItem('leren_today_v1')));
   assert.deepEqual([t.steps[0].done,t.paid.length,t.steps[1].done],[true,1,false],'after «Try again» the review is done once, the lesson is next');
   assert.deepEqual(errors,[],'no page errors');await ctx.close();
  });

  // ---------------- The same commit in the English course player (route key leren_path_v1@en) ----------------
  await run('D2 refused write in the English course: lesson and points together',async()=>{
   const ctx=await newCtx(),errors=[];const p=await open(ctx,errors);
   await p.evaluate(s=>{for(const [k,v] of Object.entries(s))localStorage.setItem(k,v)},SEED);await reload(p);
   // The real player: «Почати урок», five study cards, listen and check with the right answers (the last answer is given
   // while the browser refuses the route key, so the finish of the lesson is refused).
   const id=await p.evaluate(async()=>{await LerenCourses.load('en'); /* release 283: English loads on demand */ const P=LerenCourseData.en,l=LerenLearningPath.catalog(P.data,P.curriculum,{text:'en'}).lessons[0];LerenCoursePlayer.open('en','uk');return l.id});
   await p.locator('.cp-stage .cp-primary').first().click();
   const tr=cid=>p.evaluate(cid=>{for(const t of Object.values(LerenCourseData.en.data))for(const w of t.items)if(w.id===cid)return {en:w.en,uk:w.uk};return null},cid);
   for(let i=0;i<5;i++)await p.locator('.cp-stage .cp-primary').click();
   await p.locator('.cp-stage .cp-primary',{hasText:'Почуй'}).click();
   for(const phase of ['listen','check'])for(let i=0;i<5;i++){
    const w=await tr(await p.locator('.cp-stage').getAttribute('data-card')),want=phase==='listen'?w.uk:w.en;await p.locator('.cp-opt',{hasText:want}).first().click();
    if(phase==='check'&&i===4)await p.evaluate(()=>{const st=Storage.prototype.setItem;window.__refuse=true;Storage.prototype.setItem=function(k,v){if(this===localStorage&&window.__refuse&&k==='leren_path_v1@en')throw new Error('quota');return st.call(this,k,v)}});
    await p.locator('.cp-stage .cp-primary').click();
    if(phase==='listen'&&i===4)await p.locator('.cp-stage .cp-primary',{hasText:'Перевір'}).click();
   }
   await p.waitForTimeout(200);
   const j=k=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),k);
   if(process.env.DEBUG)console.log(await p.evaluate(()=>({tx:txAfter,fails:storageFails,t:typeof LerenCourseRewards.transaction,path:localStorage.getItem('leren_path_v1@en')?.slice(0,300)})));
   let ui=await p.evaluate(()=>({alert:!!document.querySelector('.cp-stage [data-commit="failed"]'),xp:score,shownXp:!!document.querySelector('.cp-stage .cp-xp')}));
   assert(ui.alert&&!ui.shownXp,'alert, no «+XP»: '+JSON.stringify(ui));assert.equal(ui.xp,0,'no points in the page');
   assert.equal((await j('leren_path_rewards_v1@en'))?.[id],undefined,'no best result stored');assert.equal((await stored(p)).xp,0,'no points stored');
   await p.evaluate(()=>{window.__refuse=false});await p.click('.cp-stage [data-action="retry-save"]');await p.waitForTimeout(200);
   ui=await p.evaluate(()=>({xp:score,shownXp:document.querySelector('.cp-stage .cp-xp')?.textContent}));
   assert.equal(ui.xp,25);assert.equal((await j('leren_path_v1@en')).completed[id],5);assert.equal((await j('leren_path_rewards_v1@en'))[id],5);
   await reload(p);assert.equal((await shown(p)).xp,25);assert.deepEqual(errors,[]);await ctx.close();
  });
  // ---------------- XP outside the route: a refused ledger write never becomes points later ----------------
  await run('D2 refused XP write outside a lesson (games, tests)',async()=>{
   const ctx=await newCtx(),errors=[];const p=await open(ctx,errors);
   await p.evaluate(s=>{for(const [k,v] of Object.entries(s))localStorage.setItem(k,v)},SEED);await reload(p);
   const r=await p.evaluate(()=>{const st=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(this===localStorage&&k==='leren_xp_v2'){throw new Error('quota')}return st.call(this,k,v)};
    addXP(10);const shownXp=score;Storage.prototype.setItem=st;saveStore();addXP(3);return {shownXp,after:score}});
   assert.equal(r.shownXp,0,'refused write: the page does not show points that are not stored');
   assert.equal(r.after,3,'later points are not inflated by the refused ones');
   await reload(p);assert.equal((await shown(p)).xp,3);assert.equal((await stored(p)).base,0);
   assert.deepEqual(errors,[]);await ctx.close();
  });
 }finally{await browser.close();server.close()}
 for(const r of results)console.log('  '+r);for(const f of fails)console.log('  FAIL '+f);
 if(fails.length){console.log('FAIL: release 276 progress — '+fails.length+' of '+(results.length+fails.length)+' scenarios');process.exitCode=1}
 else console.log('PASS: release 276 progress — '+results.length+' scenarios (D1 two tabs at the same time, D2/D3 refused writes of every finish key and all keys, D4 rollback with a second tab open, D5 skipped daily step, XP outside a lesson)');
})().catch(e=>{console.error(e);process.exitCode=1});
