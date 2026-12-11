// Run only in a clean, isolated worktree of backup/production-284.
// Produces a forward-versioned recovery build. No Git, remote or deployment mutation.
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const path = require('node:path');
function prepare(root, version) {
 if (!Number.isSafeInteger(version) || version <= 290) throw Error('Choose a free version greater than 290 (the integrated release that includes 288)');
 const edits = {
  'app.js': [['RELEASE_VERSION="284"', 'RELEASE_VERSION="'+version+'"']],
  'sw.js': [['leren-be-v284', 'leren-be-v'+version], ['app.js?v=284','app.js?v='+version]],
  'index.html': [['app.js?v=284','app.js?v='+version]],
 };
 const files = Object.entries(edits).map(([name,replacements])=>{
  const file=path.join(root,name);
  let text=fs.readFileSync(file,'utf8');
  for(const [old,next] of replacements){
   if(!text.includes(old)) throw Error('Unexpected base: '+name);
   text=text.replaceAll(old,next);
  }
  return [file,text];
 });
 for(const [file,text] of files) fs.writeFileSync(file,text);
}
if(require.main===module){
 const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
 if(git('rev-parse','HEAD')!=='fddbca97743e0e1f910801c7a2a23b9bd419ee7f'||git('status','--porcelain')) throw Error('Expected a clean production 284 worktree');
 prepare(git('rev-parse','--show-toplevel'),Number(process.argv[2]));
}
module.exports={prepare};
