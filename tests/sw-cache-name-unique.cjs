// Release 276 (Codex audit 30.11) · one cache name = one build. sw.js installs into CACHE_NAME; if a different build is
// published under the same name, its install writes into the cache the running worker still serves, and an interrupted
// install leaves a mix of both builds (seen: app.js of the new build with core.js/ui.js of the old one, offline). With an
// unchanged sw.js the update never starts at all. So: when the deployed base (BASE, default origin/main) uses the same
// CACHE_NAME as this tree, sw.js and every app-shell file must be byte-identical; otherwise CACHE_NAME must be higher.
// Static, needs git history (CI checks out with fetch-depth 0); SKIP when BASE is missing.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),{execSync}=require('node:child_process');
const repo=path.join(__dirname,'..'),BASE=process.env.BASE||'origin/main';
const git=c=>execSync('git '+c,{cwd:repo,encoding:'utf8',stdio:['ignore','pipe','ignore'],maxBuffer:1e8});
try{git('rev-parse --verify '+BASE)}catch{console.log('SKIP: '+BASE+' not available');process.exit(0)}
const cacheOf=s=>(s.match(/const CACHE_NAME = "(leren-be-v(\d+))"/)||[]);
const sw=fs.readFileSync(path.join(repo,'sw.js'),'utf8'),base=git(`show ${BASE}:sw.js`);
const [,name,num]=cacheOf(sw),[,baseName,baseNum]=cacheOf(base);assert(name&&baseName,'CACHE_NAME found');
assert(+num>=+baseNum,name+' is not lower than '+BASE+' ('+baseName+')');
if(name!==baseName){console.log('PASS: '+name+' is a new cache name (above '+BASE+' '+baseName+')');process.exit(0)}
// Same name: the deployed build and this tree must be the same build.
const c={self:{addEventListener(){},location:{origin:'http://x'}},console,URL};vm.createContext(c);
vm.runInContext(sw.replace(/const (APP_FILES|critical)\b/g,'var $1')+';this.S=shellFiles()',c);
const files=['sw.js',...new Set(c.S.map(f=>f.replace(/^\.\//,'').split('?')[0]).map(f=>f===''?'index.html':f))];
const blob=f=>{try{return git(`rev-parse ${BASE}:${f}`).trim()}catch{return 'missing'}},here=f=>fs.existsSync(path.join(repo,f))?git('hash-object '+JSON.stringify(f)).trim():'missing';
const diff=files.filter(f=>blob(f)!==here(f));
assert.deepEqual(diff,[],name+' is already used by '+BASE+' with different files — raise CACHE_NAME and RELEASE_VERSION');
console.log('PASS: '+name+' equals '+BASE+' and all '+files.length+' shell files are identical (same build)');
