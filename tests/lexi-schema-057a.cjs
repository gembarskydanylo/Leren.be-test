// TEST-057A · Lexi 2.0 reply schema (modules/lexi/schema.js): backward compatible with today's Worker reply, length
// limits, allowed error types, at most 3 suggestions and none in exams, escaped rendering, and the engine passes the
// extra fields through normalize(). Pure node, no network, no Worker change.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const ctx=vm.createContext({console});vm.runInContext(read('modules/lexi/schema.js'),ctx);const L=ctx.LerenLexiSchema;
// Today's reply: no new fields → everything empty, nothing invented.
assert.deepEqual(JSON.parse(JSON.stringify(L.extras({reply:'Hallo!',translation:'Привіт!',correction:null}))),{error_type:'',rule:'',example:null,next_question:'',suggestions:[]});
assert.equal(L.render(L.extras({reply:'x'})),'');
// Full v2 reply.
const full={reply:'Goed zo!',error_type:'hebben_zijn',rule:'zijn bij beweging naar een doel. '.repeat(20),example:{nl:'Ik ben naar Gent gegaan.',translation:'Я поїхав до Гента.'},
 next_question:'Waar ben je gisteren naartoe gegaan?',suggestions:['Ik ben naar de markt gegaan.','Ik ben thuis gebleven.','Ik ben naar het werk gegaan.','vierde','vijfde']};
const x=L.extras(full,{lastUser:'Ik heb naar Gent gegaan.'});
assert.equal(x.error_type,'hebben_zijn');assert(x.rule.length<=L.LIM.rule);assert.equal(x.suggestions.length,3,'at most 3 suggestions');assert.equal(x.example.nl,'Ik ben naar Gent gegaan.');
assert.equal(L.extras({...full,error_type:'nonsense'}).error_type,'','unknown error types are dropped');
assert.equal(L.extras({...full,correction:{error_type:'inversion'},error_type:undefined}).error_type,'inversion','error_type may sit inside correction');
assert.deepEqual(JSON.parse(JSON.stringify(L.extras(full,{exam:true}).suggestions)),[],'no suggestions in tests and exams');
assert.equal(L.extras({...full,suggestions:['Ik heb naar Gent gegaan.','Ik ben naar Gent gegaan.']},{lastUser:'Ik heb naar Gent gegaan!'}).suggestions.length,1,'the learner\'s own sentence is not suggested back');
assert.equal(L.extras({...full,suggestions:'not an array',example:'text',rule:42}).suggestions.length,0);
// Rendering escapes everything and keeps suggestions collapsed.
const evil={rule:'<img src=x onerror=alert(1)>',example:{nl:'<script>x</script>',translation:'"\'&'},next_question:'</p><b>',suggestions:['<a href=javascript:1>x</a>']};
const html=L.render(L.extras(evil),{lang:'uk'});assert(!/<img|<script|<a |<\/p><b>/.test(html),'escaped: '+html);assert(/<details class="lexi-sug"><summary>/.test(html)&&!/<details[^>]*open/.test(html),'suggestions stay closed');
assert(/lang="nl" dir="ltr"/.test(html));
// The JSON Schema matches the limits used by extras().
assert.equal(L.SCHEMA.properties.suggestions.maxItems,3);assert.deepEqual([...L.SCHEMA.properties.error_type.enum],[...L.ERROR_TYPES]);
// The engine passes v2 through normalize(), and a v1 reply still normalizes exactly as before.
const eng=read('modules/lexi/engine.js');assert(/const v2 = globalThis\.LerenLexiSchema \? globalThis\.LerenLexiSchema\.extras\(d, \{lastUser, exam\}\) : null;/.test(eng));
// send() marks exam/test conversations (style exam, scene exam11, focus exam11/exam12) so suggestions are dropped there.
assert(/normalize\(b\.mode, data, [^;]*b\.style === 'exam' \|\| b\.scene === 'exam11' \|\| b\.focus === 'exam11' \|\| b\.focus === 'exam12'\)/.test(eng),'send passes the exam flag');
{const c=vm.createContext({console});c.globalThis=c;vm.runInContext(read('modules/lexi/schema.js'),c);vm.runInContext(eng,c);const E=c.LerenLexi;
 const d={reply:'Goed!',translation:'Добре!',correction:null,next_question:'Waar woon je?',suggestions:['Ik woon in Gent.','In Brussel.','Ik woon hier.','Vier']};
 assert.equal(E.normalize('chat',d,'Hallo',false).v2.suggestions.length,3,'chat: up to 3 suggestions');
 assert.equal(E.normalize('chat',d,'Hallo',true).v2.suggestions.length,0,'exam: none');
 assert.equal(E.normalize('chat',d,'Hallo',true).v2.next_question,'Waar woon je?','exam keeps the next question');}
assert(/LerenLexiSchema\.render\(result\.v2/.test(read('modules/lexi/chat.js')),'chat renders the v2 fields');
assert(/modules\/lexi\/schema\.js\?v=\d+" defer><\/script>\s*<script src="\.\/modules\/lexi\/engine\.js/.test(read('index.html')),'schema loads before the engine');
// The production Worker is not changed by TEST-057A.
assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,'tools/ai-worker.js'))).digest('hex'),'26233e201b77274a896740b0d28e4799f606d91fe1dec15000b6e36eb33d5e0e','Worker untouched: byte-identical to release 298 (proposal only: docs/qa/TEST-057A/LEXI-2-SCHEMA.md)');
console.log('PASS lexi-schema-057a: v1 compatible, limits, ≤3 suggestions, none in exams, escaped render, Worker untouched');
