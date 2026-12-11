// Release 282 · a versioned URL is published once. Learners' browsers, the Cloudflare edge (max-age 14400) and old Service
// Worker caches keep «file?v=N» by its URL, so a file whose content changed must get a new ?v= — otherwise a learner can get
// the previous release's file under the new release (found in the post-281 QA branch: modules/desktop-home/style.css
// changed but kept ?v=281, the URL release 281 had published with other content).
// For every previous release available in this checkout (origin/main — always fetched in CI —, the PR base branch when CI
// fetched it, release-* tags, origin/release/* branches that are ancestors of HEAD): each «path?v=X» this tree references
// in index.html, sw.js and the precached pages must, if that release referenced the very same URL, still have that
// release's bytes. Run: node tests/asset-versions.cjs
const fs = require('node:fs'), path = require('node:path'), cp = require('node:child_process'), assert = require('node:assert/strict');
const repo = path.join(__dirname, '..');
const git = (...a) => cp.spawnSync('git', ['-C', repo, ...a], {encoding: 'buffer', maxBuffer: 1 << 28});
const PAGES = ['index.html', 'sw.js', 'learn-life.html', 'learn-life-story.html', 'reviews.html', 'privacy.html'];
const URL_RE = /["'(]\.?\/?([\w./-]+\.(?:js|css|json|webp|png|svg|woff2?|webmanifest))\?v=([\w.-]+)["')]/g;
const urls = read => { const out = new Map(); for (const p of PAGES) { const s = read(p); if (s) for (const m of s.matchAll(URL_RE)) out.set(m[1] + '?v=' + m[2], m[1]) } return out };
const here = urls(p => fs.existsSync(path.join(repo, p)) ? fs.readFileSync(path.join(repo, p), 'utf8') : null);
assert(here.size > 50, 'expected the app shell to reference many versioned files, found ' + here.size);
const head = git('rev-parse', 'HEAD').stdout.toString().trim();
const refs = new Set();
const base = process.env.GITHUB_BASE_REF; if (base) refs.add('refs/remotes/origin/' + base);
refs.add('refs/remotes/origin/main');
for (const r of git('for-each-ref', '--format=%(refname)', 'refs/tags/release-*', 'refs/remotes/origin/release/').stdout.toString().split('\n').filter(Boolean))
 if (git('merge-base', '--is-ancestor', r, head).status === 0) refs.add(r);
const checked = [], problems = [];
for (const ref of refs) {
 const sha = git('rev-parse', '--verify', '-q', ref + '^{commit}').stdout.toString().trim(); if (!sha) continue;
 const blob = p => { const r = git('show', sha + ':' + p); return r.status === 0 ? r.stdout : null };
 const cache = (String(blob('sw.js') || '').match(/leren-be-v\d+/) || [''])[0];
 const then = urls(p => { const b = blob(p); return b ? b.toString('utf8') : null });
 let same = 0;
 for (const [u, file] of here) {
  if (!then.has(u)) continue; same++;
  const old = blob(file), now = fs.existsSync(path.join(repo, file)) ? fs.readFileSync(path.join(repo, file)) : null;
  if (old && now && !old.equals(now)) problems.push(`${u}: ${ref.replace('refs/', '')} (${cache}) published this URL with other content — give ${file} a new ?v=`);
 }
 checked.push(`${ref.replace(/^refs\/(remotes\/)?/, '')} ${cache} (${same} shared URLs)`);
}
assert(checked.length, 'no previous release in this checkout (CI fetches origin/main)');
assert.deepEqual(problems, [], 'changed files must not reuse a published ?v=');
console.log(`PASS: ${here.size} versioned URLs; none reuses a URL a previous release published with other content — ${checked.join('; ')}`);
