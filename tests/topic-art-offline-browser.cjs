// Runtime-cached art survives an offline reload. An unvisited scene uses the shell's SVG.
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');
(async()=>{
 const app=await start();
 try {
  const ctx=await app.browser.newContext({viewport:{width:390,height:844}});
  await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
  const seed=await app.tab();
  const storage=await seed.evaluate(()=>({...localStorage}));
  await ctx.addInitScript(s=>{if(!localStorage.length)Object.assign(localStorage,s)},storage);
  const page=await ctx.newPage();
  const open=async()=>{
   await page.goto(app.base);
   await page.waitForFunction(()=>window.learningPath);
   await page.evaluate(()=>setView('path'));
   await page.click('#modeButtons [data-tab=learn]');
   await page.locator('.fh-topic').first().waitFor();
  };
  await open();
  await page.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await open();
  const picture=page.locator('.fh-topic-picture img').first();
  const source=()=>picture.evaluate(async img=>{await img.decode();return img.currentSrc});
  const visited=await source();
  assert.match(visited,/\.webp$/);
  await page.waitForFunction(async url=>!!(await caches.match(url)),visited);
  const cached=await page.evaluate(async()=>{const cache=await caches.open((await caches.keys()).find(k=>k.startsWith('leren-be-v')));return (await cache.keys()).filter(r=>r.url.includes('/topics/scenes/')).length});
  assert.ok(cached<38,'install must not download every illustration');
  await ctx.setOffline(true);
  await open();
  assert.equal(await source(),visited);
  await page.locator('.fh-level').filter({hasText:/^A2$/}).click();
  await page.waitForFunction(()=>document.querySelector('.fh-topic-picture img')?.currentSrc.endsWith('.svg'));
  assert.match(await source(),/\.svg$/);
  await page.locator('.fh-topic').first().click();
  await page.locator('.fh-lesson-row').first().waitFor();
  console.log('PASS: offline reload, cached WebP, unvisited topic SVG and chapter opened; '+cached+' runtime image requests cached');
 } finally {await app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
