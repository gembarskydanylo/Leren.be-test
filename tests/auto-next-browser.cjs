// A right answer in a route lesson opens the next question by itself after the answer was shown (TEST-053: ≥ 3 s, Normal) (no tap on «Далі», no swiping
// down to find it on a phone). A wrong answer waits for the learner, with «Далі» on screen. A quick tap on «Далі» moves
// one question only (the timer never skips a second one), and an open Lexi window stops the automatic step.
// Needs Playwright with Chromium; skipped otherwise. Run: node tests/auto-next-browser.cjs
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
let chromium;try{({chromium}=require('playwright'))}catch{console.log('SKIP: Playwright is not installed');process.exit(0)}
const root=path.join(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{const file=path.join(root,decodeURIComponent(new URL(req.url,'http://x').pathname));if(!file.startsWith(root)||!fs.existsSync(file)||fs.statSync(file).isDirectory()){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res)});
const release=require(__dirname+'/lib/app-source.cjs')().match(/const RELEASE_VERSION="(\d+)"/)[1];
const answer=(page,right)=>page.evaluate(ok=>{const m=learningPath.model,w=m.current(),s=m.state.session,want=s.phase===1?w.uk:w.nl,b=[...document.querySelectorAll('#learningPath .lp-options button')].find(x=>ok?x.textContent===want:x.textContent!==want),i=s.index;b.click();return i},right);
const now=page=>page.evaluate(()=>({index:learningPath.model.state.session.index,feedback:document.querySelector('#learningPath .lp-feedback')?.className||'',options:document.querySelectorAll('#learningPath .lp-options button').length}));
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/index.html';
 let browser;try{browser=await chromium.launch()}catch(e){console.log('SKIP: no Chromium');server.close();return}
 try{
  const ctx=await browser.newContext({viewport:{width:360,height:740},serviceWorkers:'block'}),page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
  await page.addInitScript(r=>{if(sessionStorage.getItem('seeded'))return;localStorage.clear();for(const [k,v] of Object.entries({leren_release_seen:JSON.stringify(r),poly_ui:'uk',leren_home_v1:'path'}))localStorage.setItem(k,v);sessionStorage.setItem('seeded','1')},release);
  await page.goto(base);await page.waitForFunction(()=>window.learningPath);
  // A lesson in the listening step (answers to choose), opened the way the learner does.
  await page.evaluate(()=>{setView('path');const m=learningPath.model,l=LerenLearningPath.catalog(DATA,LerenCurriculum).lessons.find(x=>x.chapter==='opening');m.begin(l.id);m.state.session.phase=1;m.save();learningPath.open()});
  await page.locator('.td-start').click();await page.waitForSelector('#learningPath .lp-options button');
  // 1. Right answer: praise first, then the next question without any tap.
  const i0=await answer(page,true);await page.waitForSelector('#learningPath .lp-feedback.lp-correct');
  // TEST-053 (owner: «the right answer shows for half a second»): Normal keeps it at least 3 s, then moves by itself.
  await page.waitForTimeout(2500);assert(await page.locator('#learningPath .lp-feedback.lp-correct').count(),'right answer still shown after 2.5 s');
  await page.waitForFunction(()=>!document.querySelector('#learningPath .lp-feedback')&&document.querySelectorAll('#learningPath .lp-options button').length===4,null,{timeout:8000});
  let st=await now(page);assert.equal(st.index,i0+1,'right answer: moved to the next question by itself');
  // 2. Wrong answer: stays with the right word, «Далі» visible without swiping.
  const i1=await answer(page,false);await page.waitForSelector('#learningPath .lp-feedback.lp-wrong');await page.waitForTimeout(1800);
  st=await now(page);assert.match(st.feedback,/lp-wrong/,'wrong answer: no automatic step');assert.equal(st.index,i1+1);
  const vis=await page.evaluate(()=>{const b=[...document.querySelectorAll('#learningPath .lp-primary')].at(-1),r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight});
  assert(vis,'wrong answer: «Далі» on screen without scrolling');
  await page.evaluate(()=>[...document.querySelectorAll('#learningPath .lp-primary')].at(-1).click());await page.waitForSelector('#learningPath .lp-options button');
  // 3. Right answer and a quick tap on «Далі»: one question forward, never two.
  const i2=await answer(page,true);await page.waitForSelector('#learningPath .lp-feedback.lp-correct');
  await page.evaluate(()=>[...document.querySelectorAll('#learningPath .lp-primary')].at(-1).click());await page.waitForTimeout(1800);
  st=await now(page);assert.equal(st.index,i2+1,'quick tap: exactly one step');assert.equal(st.feedback,'','quick tap: the next question is open');
  // 4. Lexi's window open on a right answer: the lesson does not move under it.
  const i3=await answer(page,true);await page.waitForSelector('#learningPath .lp-feedback.lp-correct');
  await page.evaluate(()=>{const h=document.createElement('div');h.className='lexi-host';document.body.appendChild(h)});await page.waitForTimeout(1800);
  st=await now(page);assert.match(st.feedback,/lp-correct/,'Lexi open: no automatic step');assert.equal(st.index,i3+1);
  await page.evaluate(()=>{document.querySelector('.lexi-host')?.remove();[...document.querySelectorAll('#learningPath .lp-primary')].at(-1).click()});await page.waitForSelector('#learningPath .lp-options button');
  // 5. A tap on 🔊 in the answer: the learner listens, the lesson waits for «Далі» (the sound is not cut after a second).
  const i4=await answer(page,true);await page.waitForSelector('#learningPath .lp-feedback.lp-correct');
  await page.locator('#learningPath .lp-feedback button').first().click();await page.waitForTimeout(1800);
  st=await now(page);assert.match(st.feedback,/lp-correct/,'tap in the answer: no automatic step');assert.equal(st.index,i4+1);
  assert.deepEqual(errors,[]);await ctx.close();
  console.log('PASS: auto next — a right answer stays ≥ 3 s (TEST-053 Normal) then opens the next question by itself, a wrong one waits with «Далі» on screen (360×740), a quick tap moves one step, an open Lexi window or a tap in the answer (🔊) stops it');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exit(1)});
