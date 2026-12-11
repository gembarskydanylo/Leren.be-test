// TEST-057A · browser check of the smart learning UI on a phone (Chromium, local server, synthetic learner, no network):
// the personal plan on «Сьогодні з Lexi», the «Мої помилки» notebook and «Робота над помилками», the learner-answer
// privacy switch, learning-path answer order kept on re-render, Blitz without the clock. Screenshots go to $SHOTS if set.
const assert=require('node:assert/strict'),path=require('node:path');
const {start}=require('./lib/local-app.cjs');
const SHOTS=process.env.SHOTS||'';
(async()=>{
 const mistakes=[{nl:'het loket',why:'віконце',d:'2026-12-01',n:3,src:'quiz'},{nl:'Ik ben naar huis gegaan.',why:'Я пішов додому.',d:'2026-12-02',n:2,src:'path'},{nl:'de fiets',why:'велосипед',d:'2026-11-30'}];
 const app=await start({leren_mistakes:JSON.stringify(mistakes)});const errors=[];
 try{
  const page=await app.tab();page.on('pageerror',e=>errors.push(e.message));
  await page.waitForFunction(()=>window.LerenSmart&&window.LerenSmartUI&&window.LerenSmartRules&&window.LerenLexiSchema,null,{timeout:20000});
  // A learner with history: 4 forgotten / due words and 2 mastered ones among the course words.
  const ids=await page.evaluate(()=>{const it=levelItems(curLevel).filter(x=>x.id&&x.nl&&!x.gap).slice(0,6),now=Date.now(),D=864e5;
   it.forEach((x,i)=>{store[x.id]=i<4?{seen:5,correct:3,wrong:2,streak:0,due:now-D,known:false,t:now-9*D,r:'11100',lp:1}:{seen:6,correct:6,wrong:0,streak:5,due:now+20*D,known:true,t:now-D,r:'111111',lr:2}});saveStore();return it.map(x=>x.id)});
  await page.evaluate(()=>{setView('path');learningPath&&learningPath.home()});
  await page.waitForSelector('#smartPlan',{timeout:10000});
  assert.equal(await page.evaluate(()=>document.querySelector('#smartPlan details').open),false,'plan is folded by default (Today stays short)');
  assert.equal(await page.locator('#smartPlan .sm-sec').count(),0,'folded: no body is built');
  await page.locator('#smartPlan summary').click();assert(await page.evaluate(()=>document.querySelector('#smartPlan details').open));await page.waitForSelector('#smartPlan .sm-sec');
  const plan=await page.evaluate(ids=>{const c=document.querySelector('#smartPlan');return {text:c.textContent,kinds:[...c.querySelectorAll('.sm-sec')].map(s=>s.dataset.kind),chips:[...c.querySelectorAll('.sm-chip')].map(x=>x.textContent)}},ids);
  assert(plan.kinds.includes('forgetting')||plan.kinds.includes('due'),'plan shows words to repair: '+plan.kinds);assert(plan.kinds.includes('mistakes'),'plan shows frequent mistakes');
  assert(!/undefined|NaN|\[object/.test(plan.text),'no broken text in the plan');
  const mastered=await page.evaluate(ids=>ids.slice(4).map(id=>shown(levelItems(curLevel).find(x=>x.id===id))),ids);
  assert(!mastered.some(m=>plan.chips.includes(m)),'mastered words are not in the plan');
  if(SHOTS){await page.locator('#smartPlan').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(SHOTS,'057A-today-plan-390.png')})}
  // Practice from the plan goes through the app's answer path (score and schedule change once per answer).
  const before=await page.evaluate(()=>({score,seen:Object.values(store).reduce((a,s)=>a+(s.seen||0),0)}));
  await page.locator('#smartPlan .sm-sec[data-kind] .sm-go').first().click();await page.waitForSelector('#smartPlan .sm-opt');
  const n0=await page.locator('#smartPlan .sm-opt').count();assert(n0>=2&&n0<=4);
  const order1=await page.locator('#smartPlan .sm-opt').allTextContents();await page.evaluate(()=>window.dispatchEvent(new Event('resize')));
  assert.deepEqual(await page.locator('#smartPlan .sm-opt').allTextContents(),order1,'options do not move');
  await page.locator('#smartPlan .sm-opt').first().click();await page.waitForSelector('#smartPlan .sm-next'); // the feedback box is empty (hidden) after a right answer: wait for «Next», which always appears
  const after=await page.evaluate(()=>({score,seen:Object.values(store).reduce((a,s)=>a+(s.seen||0),0)}));
  assert.equal(after.seen,before.seen+1,'one answer = one recorded answer');assert(after.score-before.score===0||after.score-before.score===10||after.score-before.score===2,'XP from the existing rule only');
  assert.equal(await page.locator('#smartPlan .sm-opt.correct').count(),1,'exactly one right option is marked');
  // Notebook on the progress screen.
  await page.evaluate(()=>setView('progress'));await page.waitForSelector('#pvMistakes .sm-item');
  const nb=await page.evaluate(()=>{const b=document.querySelector('#pvMistakes');return {items:b.querySelectorAll('.sm-item').length,first:b.querySelector('.sm-item summary').textContent,keep:b.querySelector('.sm-keep input').checked}});
  assert.equal(nb.items,3);assert(/het loket/.test(nb.first)&&/3/.test(nb.first),'most frequent first, with its count');assert.equal(nb.keep,false,'learner answers are not stored by default');
  await page.locator('#pvMistakes .sm-item').nth(1).locator('summary').click();
  const body=await page.locator('#pvMistakes .sm-item').nth(1).textContent();assert(/zijn|hebben/.test(body),'perfectum mistake shows the hebben/zijn rule');
  if(SHOTS)await page.locator('#pvMistakes').screenshot({path:path.join(SHOTS,'057A-notebook-390.png')});
  assert.equal(await page.evaluate(()=>syncable('leren_mistake_answers')||syncable('leren_mistake_answers_on')),false,'learner answers never sync');
  // «Робота над помилками»: answering «het loket» right lowers its count from 3 to 2.
  await page.locator('#pvMistakes .sm-work').click();await page.waitForSelector('#pvMistakes .sm-opt');
  for(let k=0;k<6;k++){const prompt=await page.locator('#pvMistakes .sm-prompt').textContent();const opts=page.locator('#pvMistakes .sm-opt');
   const want=prompt.includes('віконце')?'het loket':prompt.includes('пішов')?'Ik ben naar huis gegaan.':prompt.includes('велосипед')?'de fiets':null;
   if(want)await opts.filter({hasText:want}).first().click();else await opts.first().click();
   const next=page.locator('#pvMistakes .sm-next');if(!await next.count())break;await next.click();if(await page.locator('#pvMistakes .sm-score').count())break}
  const left=await page.evaluate(()=>JSON.parse(localStorage.getItem('leren_mistakes')).find(m=>m.nl==='het loket'));
  assert(left&&left.n===2,'a right answer lowers the count: '+JSON.stringify(left));
  // Learning path: the same exercise keeps its order when it is drawn again.
  await page.evaluate(()=>{setView('path');learningPath.startFirst()});
  for(let k=0;k<12&&!await page.locator('.lp-options button').count();k++){const b=page.locator('.lp-primary, .lp-actions .btn.primary, button.lp-start').first();if(await b.count())await b.click().catch(()=>{});await page.waitForTimeout(300)}
  if(await page.locator('.lp-options button').count()){const a=await page.locator('.lp-options button').allTextContents();await page.evaluate(()=>learningPath.refresh());await page.waitForTimeout(200);
   assert.deepEqual(await page.locator('.lp-options button').allTextContents(),a,'learning-path options keep their order on re-render')}
  else console.log('NOTE: no learning-path quiz reached in this seed; order memo covered by tests/smart-engine.cjs');
  // Blitz without the clock.
  await page.evaluate(()=>{setView('games');gameStart('bl')()});await page.waitForSelector('.g-calm');await page.click('.g-calm');
  assert(/20/.test(await page.locator('#gTime').textContent()),'untimed blitz counts words, not seconds');
  const right=await page.evaluate(()=>meaningFor(gState.cur));const wrong=page.locator('#card .opts .opt').filter({hasNotText:right}).first();await wrong.click();
  assert.equal(await page.locator('#card .opts .opt.correct').count(),1,'the right answer is shown after a mistake');
  assert(await page.evaluate(()=>JSON.parse(localStorage.getItem('leren_mistakes')).some(m=>m.src==='blitz')),'blitz mistakes reach the notebook');
  await page.waitForTimeout(1600);assert(/19/.test(await page.locator('#gTime').textContent()));
  if(SHOTS)await page.screenshot({path:path.join(SHOTS,'057A-blitz-untimed-390.png')});
  assert.deepEqual(errors,[],'no page errors');
  console.log('PASS smart-ui-browser: plan, notebook, mistakes lesson, privacy switch, stable options, untimed blitz');
 }finally{await app.close()}
})().catch(e=>{console.error(e);process.exit(1)});
