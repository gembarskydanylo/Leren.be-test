// Text contrast of the main screens in the light and the dark theme (phone 360×740): every visible text meets WCAG AA
// (4.5:1, large text 3:1) against its own background. Caught in release 276: the main «Today» button («Почати навчання»,
// «Продовжити навчання») had white text on the light peach of the dark theme (1.5:1); the guides' skip link and LIFE's
// «Швидка фраза ↗» were light or dark green text on a background of the same lightness in the dark theme.
// Needs Playwright with Chromium; skipped otherwise. Run: node tests/contrast-browser.cjs
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');const assert=require('node:assert/strict');let chromium;try{({chromium}=require('playwright'))}catch{console.log('SKIP: Playwright is not installed');process.exit(0)}const root=path.join(__dirname,'..');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{const file=path.join(root,decodeURIComponent(new URL(req.url,'http://x').pathname));if(!file.startsWith(root)||!fs.existsSync(file)||fs.statSync(file).isDirectory()){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res)});
const release=fs.readFileSync(path.join(root,'app.js'),'utf8').match(/const RELEASE_VERSION="(\d+)"/)[1];
const audit=()=>{const lum=c=>{const m=c.match(/[\d.]+/g),k=/^color\(srgb/.test(c)?1:255;/* 285: color-mix() backgrounds compute to color(srgb 0–1) */const [r,g,bb]=m.slice(0,3).map(Number).map(v=>{v/=k;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*bb};
 const alpha=c=>{const m=c.match(/[\d.]+/g);return m.length>3?Number(m[3]):1}; // color(srgb r g b / a) and rgba() both put alpha 4th
 const bgOf=e=>{for(let x=e;x;x=x.parentElement){const c=getComputedStyle(x).backgroundColor;if(c&&alpha(c)>.5)return c;if(getComputedStyle(x).backgroundImage!=='none')return null}return getComputedStyle(document.body).backgroundColor};
 const out=[];for(const e of document.querySelectorAll('body *')){if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')continue;const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!own)continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity<.5)continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2||r.bottom<0||r.top>innerHeight)continue;
  const bg=bgOf(e);if(!bg)continue;const a=lum(cs.color),c=lum(bg),ratio=(Math.max(a,c)+.05)/(Math.min(a,c)+.05);const big=parseFloat(cs.fontSize)>=24||(parseFloat(cs.fontSize)>=18.6&&+cs.fontWeight>=700);if(ratio<(big?3:4.5))out.push({t:e.textContent.trim().slice(0,40),tag:e.tagName+'.'+String(e.className).slice(0,40),fg:cs.color,bg,ratio:+ratio.toFixed(2)})}return out};
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let b;try{b=await chromium.launch()}catch(e){console.log('SKIP: no Chromium');server.close();return}const report={};
for(const theme of ['light','dark']){const ctx=await b.newContext({viewport:{width:360,height:740},colorScheme:theme,serviceWorkers:'block'});const page=await ctx.newPage();await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 await page.addInitScript(([r,t])=>{if(sessionStorage.getItem('s'))return;localStorage.clear();for(const [k,v] of Object.entries({leren_release_seen:JSON.stringify(r),poly_ui:'uk',poly_theme:t,leren_home_v1:'path',leren_welcome_seen:'true'}))localStorage.setItem(k,v);sessionStorage.setItem('s','1')},[release,theme]);
 await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');await page.waitForFunction(()=>window.learningPath);await page.waitForTimeout(900);
 const run=async name=>{await page.waitForTimeout(500);report[theme+'/'+name]=await page.evaluate(audit)};
 await run('today');
 await page.evaluate(()=>openLearn());await run('learn-map');
 await page.evaluate(()=>openMore());await run('more');await page.keyboard.press('Escape');await page.evaluate(()=>document.querySelector('dialog[open]')?.close());
 await page.evaluate(()=>openProfile());await run('profile');await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
 await page.evaluate(()=>setView('progress'));await run('progress');
 await page.evaluate(()=>setView('games'));await run('games');
 await page.evaluate(()=>setView('dict'));await run('dict');
 await page.evaluate(()=>setView('toets'));await run('toets');
 await page.evaluate(()=>{const m=learningPath.model,l=LerenLearningPath.catalog(DATA,LerenCurriculum).lessons[0];setView('path');m.begin(l.id);m.save();learningPath.open()});await page.locator('.td-start').first().click().catch(()=>{});await run('lesson-study');
 // Static pages (guides, LIFE): the skip link («До змісту», shown on keyboard focus) and the top bar links.
 for(const p of ['guides/index.html','guides/nt2-dlia-pochatkivtsiv.html','guides/niderlandska-dlia-ukraintsiv-belhiia.html','learn-life.html']){
  await page.goto('http://127.0.0.1:'+server.address().port+'/'+p);await page.waitForTimeout(300);await page.evaluate(()=>{const k=document.querySelector('.skip');if(k)k.focus()});report[theme+'/'+p]=await page.evaluate(audit)}
 await ctx.close()}
await b.close();server.close();const bad=Object.entries(report).filter(([,v])=>v.length);assert.deepEqual(bad,[],'low contrast: '+JSON.stringify(bad));console.log('PASS: contrast ≥ WCAG AA on '+Object.keys(report).length+' screens ('+Object.keys(report).join(', ')+')')})().catch(e=>{console.error(e);server.close();process.exit(1)});
