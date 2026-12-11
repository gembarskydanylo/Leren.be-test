// Exercise the real map and its image requests. No external hosts or learner accounts.
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const {start} = require('./lib/local-app.cjs');

async function checkMap(lang, theme) {
 const app = await start({poly_ui:lang, poly_theme:theme});
 try {
  const page = await app.tab();
  const grid = page.locator('.fh-topic-grid:not(.fh-preview-grid)');
  const cards = grid.locator('.fh-topic');
  await page.evaluate(() => setView('path'));
  await page.click('#modeButtons [data-tab=learn]');
  await grid.waitFor();
  assert.equal(await grid.evaluate(g=>getComputedStyle(g).direction),lang==='ar'?'rtl':'ltr');
  assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
  const completed=await page.evaluate(()=>{
   const lesson=LerenLearningPath.catalog(DATA,LerenCurriculum).lessons.find(l=>l.chapter==='comm');
   learningPath.model.state.completed[lesson.id]=lesson.ids.length;
   learningPath.model.save();
   return learningPath.model.stats('comm');
  });
  await page.click('#modeButtons [data-tab=learn]');
  assert.equal(await cards.first().locator('.fh-pct b').textContent(),Math.round(100*completed.done/completed.total)+'%');

  await page.evaluate(() => document.fonts.ready);
  for (const width of [320,360,390,412,640,768,1024,1280,1440,1920,2560]) {
   await page.setViewportSize({width,height:width<600?844:900});
   const expected = width<600?1:width<1000?2:width<1600?3:4;
   assert.equal(await grid.evaluate(g => getComputedStyle(g).gridTemplateColumns.split(' ').length),expected,lang+' '+width);
   const failures = await cards.evaluateAll(tiles => tiles.flatMap(tile => {
    const rect = e => e.getBoundingClientRect();
    const card = rect(tile), img = rect(tile.querySelector('img')), body = rect(tile.querySelector('.fh-topic-body'));
    const issues = [];
    const pct=rect(tile.querySelector('.fh-pct')), action=rect(tile.querySelector('.fh-topic-cta'));
    if (Math.min(pct.right,action.right)>Math.max(pct.left,action.left)+1 && Math.min(pct.bottom,action.bottom)>Math.max(pct.top,action.top)+1) issues.push('progress overlaps action');
    if (Math.min(img.right,body.right)-Math.max(img.left,body.left)>1 && Math.min(img.bottom,body.bottom)-Math.max(img.top,body.top)>1) issues.push('image overlaps text');
    for (const el of tile.querySelectorAll('.fh-topic-cta,.fh-pct,.fh-topic-title,.fh-topic-desc,.fh-meter')) {
     const r = rect(el);
     if (!r.width || !r.height || r.left < card.left-1 || r.right > card.right+1 || r.bottom > card.bottom+1 || el.scrollWidth > el.clientWidth+1) issues.push(el.className);
    }
    return issues;
   }));
   assert.deepEqual(failures,[],lang+' '+width);
   if (lang==='uk' && process.env.TOPIC_SCREENSHOTS && [390,768,1440].includes(width)) {
    await page.locator('.fh-levels').evaluate(g => g.scrollIntoView({block:'start'}));
    await cards.first().locator('img').evaluate(i=>i.decode());
    fs.mkdirSync(process.env.TOPIC_SCREENSHOTS,{recursive:true});
    await page.screenshot({path:path.join(process.env.TOPIC_SCREENSHOTS,width+'.png')});
   }
  }
  await page.evaluate(()=>{openSheet('topicsSheet')});
  const grammar=page.locator('#catNav [data-extra="true"] img.topic-art');
  await grammar.scrollIntoViewIfNeeded();
  assert.match(await grammar.evaluate(async i=>{await i.decode();return i.currentSrc}),/grammar(?:-\d+)?\.webp$/);
  await page.evaluate(()=>closeSheet('topicsSheet'));
  // A1.2 has 17 chapters since book 2 (296): «🏠 Wonen en diensten» arrives with modules/book-words/data.js
  for (const [level,count] of [['A1.1',12],['A1.2',17],['A2',9]]) {
   await page.getByRole('button',{name:level,exact:true}).and(page.locator('.fh-level')).click();
   assert.equal(await cards.count(),count);
   for (const img of await cards.locator('.fh-topic-picture img').all()) {
    await img.scrollIntoViewIfNeeded();
    assert.match(await img.evaluate(async i=>{await i.decode();return i.currentSrc}),/\/scenes\/.+\.webp$/);
   }
  }
  await cards.first().click();
  await page.locator('.fh-lesson-row').first().click();
  assert.ok(await page.locator('.fh-lesson-row').count()===0,'left the chapter for its lesson');
  console.log('PASS '+lang+' '+theme+' · 11 widths, 38 images and chapter navigation');
 } finally { await app.close(); }
}

(async()=>{
 for (const [lang,theme] of [['uk','light'],['fr','dark'],['en','light'],['ar','dark']]) await checkMap(lang,theme);
})().catch(error=>{console.error(error);process.exitCode=1});
