// A LOCAL Firestore emulator for tests (release 281: A-11, B7). Never talks to a real project.
// find() → {jar} or {skip: reason}; start() → {url, docs, setRules, wipe, adminGet, adminPatch, stop}.
// The jar comes from FIRESTORE_EMULATOR_JAR or ~/.cache/firebase/emulators (firebase setup:emulators:firestore).
// Notes: emulator 1.19.8 ignores currentDocument.updateTime on PATCH (always «required base version (0)») but honours it in
// documents:commit; a rules warning in a non-English JVM locale crashes it (missing message bundle), hence -Duser.language=en.
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), net = require('node:net'), cp = require('node:child_process');
function find() {
 const jar = process.env.FIRESTORE_EMULATOR_JAR || (() => { const d = path.join(os.homedir(), '.cache/firebase/emulators'); try { const f = fs.readdirSync(d).filter(n => /^cloud-firestore-emulator-.*\.jar$/.test(n)).sort().pop(); return f && path.join(d, f) } catch { return '' } })();
 if (!jar || !fs.existsSync(jar)) return {skip: 'no Firestore emulator jar (firebase setup:emulators:firestore)'};
 if (cp.spawnSync('java', ['-version']).status !== 0) return {skip: 'no Java runtime for the Firestore emulator'};
 return {jar};
}
const freePort = () => new Promise(r => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => r(p)) }) });
async function start({jar, project = 'leren-be'} = {}) {
 jar = jar || find().jar; if (!jar) throw Error('no emulator jar');
 const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'leren-fs-emu-')), port = await freePort(), url = 'http://127.0.0.1:' + port;
 fs.writeFileSync(path.join(tmp, 'deny.rules'), "rules_version = '2';\nservice cloud.firestore { match /databases/{d}/documents { match /{x=**} { allow read, write: if false; } } }\n");
 const proc = cp.spawn('java', ['-Duser.language=en', '-Duser.country=US', '-jar', jar, '--host', '127.0.0.1', '--port', String(port), '--rules', path.join(tmp, 'deny.rules'), '--project_id', project, '--single_project_mode', 'true'], {stdio: ['ignore', 'pipe', 'pipe']});
 let out = ''; proc.stdout.on('data', d => out += d); proc.stderr.on('data', d => out += d);
 const stop = async () => { proc.kill(); fs.rmSync(tmp, {recursive: true, force: true}) };
 for (let i = 0; ; i++) { if (i > 120) { await stop(); throw Error('Firestore emulator did not start:\n' + out.slice(-800)) } try { if ((await fetch(url + '/')).ok) break } catch {} await new Promise(r => setTimeout(r, 250)) }
 const docs = url + '/v1/projects/' + project + '/databases/(default)/documents', admin = {Authorization: 'Bearer owner', 'content-type': 'application/json'};
 const setRules = async text => { const r = await fetch(url + '/emulator/v1/projects/' + project + ':securityRules', {method: 'PUT', headers: {'content-type': 'application/json'}, body: JSON.stringify({rules: {files: [{name: 'firestore.rules', content: text}]}})}); if (!r.ok) throw Error('rules load: ' + r.status + ' ' + await r.text()) };
 const wipe = async () => { const r = await fetch(url + '/emulator/v1/projects/' + project + '/databases/(default)/documents', {method: 'DELETE'}); if (!r.ok) throw Error('wipe ' + r.status) };
 const adminGet = async p => { const r = await fetch(docs + '/' + p, {headers: admin}); return r.status === 404 ? null : r.json() };
 const adminPatch = async (p, fields) => { const r = await fetch(docs + '/' + p, {method: 'PATCH', headers: admin, body: JSON.stringify({fields})}); if (!r.ok) throw Error('seed ' + p + ' ' + r.status); return r.json() };
 return {url, host: '127.0.0.1:' + port, project, docs, admin, setRules, wipe, adminGet, adminPatch, stop, log: () => out};
}
module.exports = {find, start};
