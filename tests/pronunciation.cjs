// Exercise real playback routing: bom and boom must keep their own clip and teacher.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=require(__dirname+'/lib/app-source.cjs')(),script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let voice='peter',last;
class Audio {constructor(src){last=this;this.src=src}pause(){}play(){return Promise.resolve()}}
// TEST-051: playback goes through the shared audio manager (one reused element); app.js only picks the clip.
const {create}=require('../modules/audio-manager/audio.js');
const ctx=vm.createContext({Audio,targetLang:'nl',window:{speechSynthesis:{cancel(){}}},updateSpeechState(){},lsGet:(k,f)=>k==='leren_rec_voice'?(voice==='dafna'?'f':'m'):k==='leren_voice_migrated'?true:f,lsSet(){}}); // v264: the voice comes from the voice setting (Peter = m, Dafna = f), not from a teacher choice
ctx.LerenAudio=create({global:{Audio},storage:{get:(k,d)=>d,set(){}}});
vm.runInContext('let speechToken=0;\n'+script.slice(script.indexOf('const audioNorm='),script.indexOf('// Device speech')),ctx);
ctx.LerenAudio.configure({recorded:(t,l)=>l==='nl'?ctx.recordedClip(t):null});
vm.runInContext('audioSets={m:new Set([audioHash("bom"),audioHash("boom"),audioHash("kat")]),f:new Set([audioHash("bom"),audioHash("boom"),audioHash("kat")])}',ctx);
assert.equal(ctx.audioHash('bom'),'7dc692a9');assert.equal(ctx.audioHash('boom'),'c79493aa');assert.notEqual(ctx.audioHash('bom'),ctx.audioHash('boom'));
for(const [teacher,folder] of [['peter','nl'],['dafna','nl-f']]){
 voice=teacher;
 for(const [word,hash] of [['bom','7dc692a9'],['boom','c79493aa']]){
  assert.equal(ctx.playRecorded(word),true);assert.equal(last.src,`audio/${folder}/pronunciation-v105/${hash}.m4a`);assert.equal(last.preservesPitch,true);
  const bytes=fs.readFileSync(last.src);assert(bytes.length>5000);assert.equal(bytes.toString('ascii',4,8),'ftyp');
 }
 ctx.playRecorded('kat');assert.equal(last.src,`audio/${folder}/${ctx.audioHash('kat')}.m4a`,'Other words retain their existing clips');
}
const files=JSON.parse(fs.readFileSync('sw.js','utf8').match(/const APP_FILES = (\[[^;]+\]);/)[1]);
for(const folder of ['nl','nl-f'])for(const h of ['7dc692a9','c79493aa'])assert(files.includes(`./audio/${folder}/pronunciation-v105/${h}.m4a`));
console.log('PASS: distinct bom/boom hashes, corrected Peter/Dafna routing, pitch preserved, existing words unchanged, four valid M4A assets and offline preloading');
