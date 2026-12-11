// Pause one tab after reading the previous best, then finish the same lesson in another tab.
const assert=require('node:assert/strict');
const {start}=require('./lib/local-app.cjs');
(async()=>{const s=await start();try{
 const a=await s.tab(),b=await s.tab();
 const id='comm:phrases:0';
 const cdp=await s.ctx.newCDPSession(a);await cdp.send('Debugger.enable');
 const paused=new Promise(r=>cdp.once('Debugger.paused',r));
 const first=a.evaluate(id=>{const original=Storage.prototype.getItem;Storage.prototype.getItem=function(k){
 const value=original.call(this,k);
 if(k==='leren_path_rewards_v1'){Storage.prototype.getItem=original;debugger}
 return value};return recordPathResult(id,5,5)},id);
 await paused;assert.equal(await b.evaluate(id=>recordPathResult(id,5,5),id),25);await cdp.send('Debugger.resume');assert.equal(await first,0);
 await b.waitForTimeout(300);const total=await b.evaluate(()=>LerenMerge.xpTotal(xpStored()));console.log('same lesson, stale best and current ledger: '+total);assert.equal(total,25);
}finally{await s.close()}})().catch(e=>{console.error(e.message);process.exitCode=1});
