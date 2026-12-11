// Emergency rollback of release 292 (Conversation Engine 2.0): a FORWARD release that ships production 290's files under a
// new number, so every browser gets a new Service Worker cache and no cache key of 292 is reused with other bytes.
// Run only in a clean, isolated worktree of tag release-290 (or backup/production-290). No Git, remote or deployment mutation.
//   git worktree add ../rollback-293 release-290 && cd ../rollback-293 && node <path to 292>/tools/release-292/rollback.cjs 293
// Then: a separate PR from that worktree; merging it deploys the site (GitHub Pages) and, because tools/ai-worker.js changes,
// the 290 Worker (deploy-worker.yml). Never move main back to an old commit: learners' caches (leren-be-v292) would not change.
const fs = require('node:fs'), path = require('node:path'), {execFileSync} = require('node:child_process');
const BASE_290 = 'aad902b6ed1822f53a3b2ed66f708873f8dc31d2';
function prepare(root, version) {
 if (!Number.isSafeInteger(version) || version <= 292) throw Error('Choose a free version greater than 292 (291 was reserved for the rollback of 290 and never published; do not reuse it)');
 const edits = {
  'app.js': [['RELEASE_VERSION="290"', 'RELEASE_VERSION="' + version + '"']],
  'sw.js': [['leren-be-v290', 'leren-be-v' + version], ['app.js?v=290', 'app.js?v=' + version]],
  'index.html': [['app.js?v=290', 'app.js?v=' + version]],
  // the 290 Worker under its own version label, so the live header shows the rollback, not an old build
  'tools/ai-worker.js': [['WORKER_VERSION = "2026-11-21-lexi-3.0-proposed"', 'WORKER_VERSION = "rollback-' + version + '-of-292"']],
 };
 const out = Object.entries(edits).map(([name, reps]) => { const file = path.join(root, name); let text = fs.readFileSync(file, 'utf8');
  for (const [a, b] of reps) { if (!text.includes(a)) throw Error('Unexpected base: ' + name); text = text.replaceAll(a, b) } return [file, text] });
 for (const [file, text] of out) fs.writeFileSync(file, text);
 // the docs copy of the Worker must stay identical (tests/exam-dates.cjs)
 const docs = path.join(root, 'docs/integration-3.0/ai-worker.lexi-proposed.js'); if (fs.existsSync(docs)) fs.copyFileSync(path.join(root, 'tools/ai-worker.js'), docs);
}
if (require.main === module) {
 const git = (...a) => execFileSync('git', a, {encoding: 'utf8'}).trim();
 if (git('status', '--porcelain')) throw Error('Expected a clean worktree');
 if (git('diff', '--name-only', BASE_290, 'HEAD', '--', '.', ':!docs', ':!tests', ':!BETA-TESTING.md')) throw Error('Expected the production 290 tree (tag release-290)');
 prepare(git('rev-parse', '--show-toplevel'), Number(process.argv[2]));
 console.log('Prepared rollback ' + process.argv[2] + ': app.js, sw.js, index.html, tools/ai-worker.js. Run the tests, then open a PR.');
}
module.exports = {prepare};
