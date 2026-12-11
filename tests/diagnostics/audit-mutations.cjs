// Post-281 QA · mutation self-check of the audits: each audit must FAIL when the defect it claims to find is planted.
// A check that keeps passing on a broken build proves nothing (the 279 crawl passed for weeks while its layout checks never ran).
//   A · the shared page checks (tests/lib/ui-checks.cjs): each check is switched off, or made over-eager, in a copy, and
//       tests/audit-canary-browser.cjs must fail;
//   B · the audit tests themselves: a copy of this tree gets one real defect (CSS, a script error, Arabic without RTL, an
//       uncounted stylesheet…), and the audit that owns that defect must fail;
//   C · every fix of the post-281 QA round (and D-4 of release 282) is undone one at a time, and its guard test must fail;
//       release 283: each part of the on-demand loading is undone or broken, and tests/lazy-loading-browser.cjs must fail.
// Mutations are applied to a temporary copy only (audio is linked, not copied); this tree is never changed. A mutation that
// no longer applies (its source line moved) is reported as an error, not skipped.
//   NODE_PATH=... node tests/diagnostics/audit-mutations.cjs [name filter] [--heavy]   (--heavy adds the 10-minute FULL_MATRIX run)
// Exit 1 if a mutant survives (the audit passed on a broken build) or cannot be applied. Diagnostic: not part of tests/*.cjs.
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '../..'), args = process.argv.slice(2), heavy = args.includes('--heavy'), filter = new RegExp(args.find(a => !a.startsWith('--')) || '.');
const LAST_CSS = 'modules/design-system/engagement.css'; // the last stylesheet of index.html: appended rules win
const canary = 'tests/audit-canary-browser.cjs', UC = 'tests/lib/ui-checks.cjs', SCR = 'tests/ui-checks-screens-browser.cjs';
const M = [
 // A · shared checks off → the canary must notice
 ['checks: overflow off', canary, UC, 'res.overflow = Math.max(0, se.scrollWidth - W, Math.abs(a), Math.abs(b));', 'res.overflow = 0;'],
 ['checks: offscreen off', canary, UC, "push('offscreen',", "void ('offscreen',"],
 ['checks: clipped off', canary, UC, "if (cut > o.clipTolerance) push('clipped'", "if (false) push('clipped'"],
 ['checks: small off', canary, UC, '(q.width < o.minTarget || q.height < o.minTarget)', '(false)'],
 ['checks: overlap off', canary, UC, "if (ix > 2 && iy > 2) push('overlap'", "if (false) push('overlap'"],
 ['checks: badText off', canary, UC, 'const BAD = /\\b(NaN|undefined|Infinity)\\b|\\[object \\w+\\]|\\{\\{?\\w+\\}?\\}/;', 'const BAD = /(?!)/;'],
 ['checks: cyr off', canary, UC, '/[а-яіїєґ]/i.test(t)', 'false'],
 ['checks: rtl (Arabic) off', canary, UC, "if (o.lang === 'ar' && dir !== 'rtl')", 'if (false)'],
 ['checks: rtl (others) off', canary, UC, "if (o.lang !== 'ar' && dir === 'rtl')", 'if (false)'],
 ['checks: names off', canary, UC, 'if (!String(lab).trim())', 'if (false)'],
 ['checks: alt off', canary, UC, "vis(i) && !i.hasAttribute('alt')", 'vis(i) && false'],
 ['checks: contrast off', canary, UC, 'if (ratio < (large ? 3 : 4.5))', 'if (false)'],
 ['checks: JS errors not collected', canary, UC, "const errors = []; page.on('pageerror'", "const errors = []; if (0) page.on('pageerror'"],
 ['checks: blank screen accepted', canary, UC, 'if (!(r.seen > 0)) throw', 'if (false) throw'],
 ['checks: undefined result accepted', canary, UC, "if (r === null || typeof r !== 'object' || Array.isArray(r)) throw", 'if (false) throw'],
 // over-eager checks → the clean control page must notice
 ['checks: tap target 60 px (over-eager)', canary, UC, 'minTarget: 24,', 'minTarget: 60,'],
 ['checks: no exemption for links in text', canary, UC, "inline = e.matches('a') && css(e).display === 'inline'", "inline = false && css(e).display === 'inline'"],
 ['checks: no exemption for scrolling rows', canary, UC, 'if (sx || sy) { inScroll = true; break }', 'if (false) { inScroll = true; break }'],
 ['checks: no exemption for «…» truncation', canary, UC, "ellipsis = s => s.textOverflow === 'ellipsis' && clips(s.overflowX);", 'ellipsis = s => false;'],
 ['checks: text boxes instead of glyphs', canary, UC, "if (e.matches(CONTROL)) return [e.getBoundingClientRect()];", 'return [e.getBoundingClientRect()];'],
 // B · real defects in a copy of the app → the audit that owns them must fail
 ['contrast-browser: grey text', 'tests/contrast-browser.cjs', LAST_CSS, null, '\nmain p,main span,main h2,main h3,main small{color:#d6d6d6!important}\n'],
 ['layout-overflow-audit: page wider than a phone', 'v3:layout-overflow-audit', LAST_CSS, null, '\nmain{min-width:430px!important}\n'],
 ['layout-overflow-audit: page error', 'v3:layout-overflow-audit', 'app.js', null, "\n;setTimeout(()=>{throw new Error('mutation: page error')},400);\n"],
 ['header-mobile: brand too big', 'tests/header-mobile.cjs', LAST_CSS, null, '\n#appTitle{font-size:44px!important}\n'],
 ['header-mobile: Arabic not right-to-left', 'tests/header-mobile.cjs', 'app.js', 'if(uiLang==="ar")document.documentElement.setAttribute("dir","rtl");', 'if(false)document.documentElement.setAttribute("dir","rtl");'],
 ['ui-audit-browser: small back button', 'tests/ui-audit-browser.cjs', LAST_CSS, null, '\n.g-back{min-height:0!important;height:30px!important;padding-top:0!important;padding-bottom:0!important}\n'],
 ['csp-browser: page error', 'tests/csp-browser.cjs', 'app.js', null, "\n;setTimeout(()=>{throw new Error('mutation: page error')},1500);\n"],
 ['csp-browser: lesson cannot be started', 'tests/csp-browser.cjs', 'modules/today/ui.js', "'td-btn td-primary td-start'", "'td-btn td-primary td-begin'"],
 // 5000 rules ≈ 53 KB gzip: over the 45 KB style limit on its own, whatever headroom a release has (283 left 12 KB; 900 rules no longer did it)
 ['perf-budget: stylesheet with href before rel', 'v3:perf-budget', 'index.html', '</head>', '<link href="./mutation-budget.css" rel="stylesheet">\n</head>', {'mutation-budget.css': () => Array.from({length: 5000}, (_, i) => `.m${i.toString(36)}${(i * 7919 % 9973).toString(36)}{margin:${i % 37}px ${i % 13}px;color:#${(i * 2654435761 % 16777216).toString(16).padStart(6, '0')}}`).join('\n')}],
 ['perf-budget: external blocking script', 'v3:perf-budget', 'index.html', '</head>', "<script src='https://cdn.example.com/x.js'></script>\n</head>"],
 ['topic-cards-desktop: button wider than the card', 'tests/topic-cards-desktop-browser.cjs', LAST_CSS, null, '\n.fh-topic .fh-topic-cta{min-width:340px!important}\n'],
 // C · each fix of this QA round undone → tests/ui-checks-screens-browser.cjs must fail
 ['fix undone S-2: settings links untranslated', SCR, 'app.js', 'if(s)s.textContent=f[0];if(g)g.textContent=f[1]', ''],
 // 290: the S-3 fix is both tablet rules (the 13 px title and the hidden «Мова» caption); either one alone keeps the title
 // whole at 768 px, so «undone» removes both, and R-7 removes the caption rule alone (the title then ends in «…»).
 ['fix undone S-3: header title cut at 768 px', SCR, 'modules/desktop-home/style.css', ';padding-inline:8px}main>header .comp-header-route strong{max-width:100%;overflow:hidden;text-overflow:ellipsis;font-size:13px}}\n@media(min-width:761px) and (max-width:1000px){main>header .header-language label{display:none}}', '}}'],
 ['fix undone R-7: «Мова» caption back in the tablet header', SCR, 'modules/desktop-home/style.css', '\n@media(min-width:761px) and (max-width:1000px){main>header .header-language label{display:none}}', ''],
 ['fix undone S-4: reviews brand link 17 px', SCR, 'reviews.css', ';display:inline-flex;align-items:center;min-height:44px}', '}'],
 ['fix undone D-1: «Увійти» white on white', SCR, 'modules/desktop-home/style.css', 'background:transparent;color:var(--lb-ink);font:800 16px', 'background:transparent;color:#fff;font:800 16px'],
 ['fix undone D-2: lesson mode tabs white on white', SCR, 'modules/desktop-home/style.css', 'border-radius:14px;color:var(--lb-muted);font-size:14px', 'border-radius:14px;color:rgba(255,255,255,.8);font-size:14px'],
 ['fix undone D-3: LIFE badge yellow on white', SCR, 'modules/design-system/life.css', '.ll-hero-badge strong{color:var(--lb-brand)}', ''],
 ['fix undone D-5: reviews label 3.2:1', SCR, 'reviews.css', '.eyebrow{margin:0 0 8px;color:#b45309;', '.eyebrow{margin:0 0 8px;color:var(--orange);'],
 ['fix undone D-6: sentence-builder labels 2.8:1', SCR, 'index.html', '--role-s:#A46800;', '--role-s:#D98A00;'],
 ['fix undone D-4: privacy date and note 2.85:1', 'tests/privacy-contrast-browser.cjs', 'privacy.html', '.mut{color:var(--on-oranje);font-size:14px;margin:0}', '.mut{color:rgba(255,255,255,.9);font-size:14px;margin:0}'],
 ['fix undone D-4: white privacy title 3.2:1', 'tests/privacy-contrast-browser.cjs', 'privacy.html', '.hero{background:var(--oranje);color:var(--on-oranje);', '.hero{background:var(--oranje);color:#fff;'],
 // release 283 · on-demand files: each part of the optimisation undone or broken, tests/lazy-loading-browser.cjs must fail
 ['lazy 283: Dutch exam rules only in the lazy course-player stylesheet', 'tests/lazy-loading-browser.cjs', 'modules/learning-path/style.css', '.ex-tile{width:auto;min-height:46px;font-weight:700}', ''],
 ['lazy 283: home width rule lost in the move', 'tests/lazy-loading-browser.cjs', 'modules/desktop-home/style.css', '.learning-path[data-screen="home"]{max-width:1240px}', ''],
 ['lazy 283: a rule of the plain home left in the showcase stylesheet', 'tests/lazy-loading-browser.cjs', 'modules/home-showcase/style.css', null, '\n.learning-path[data-screen="home"]{max-width:1000px}\n'],
 ['lazy 283: Kamer shown before its stylesheet', 'tests/lazy-loading-browser.cjs', 'app.js', 'if(window.LerenLazy)LerenLazy.gate($("card"),"kamer"); // release 283: the game\'s stylesheet loads with the game\n gState={kamer1:1};', ' gState={kamer1:1};'],
 ['lazy 283: a lazy stylesheet not disabled', 'tests/lazy-loading-browser.cjs', 'index.html', 'data-lazy="kamer" disabled>', 'data-lazy="kamer">'],
 ['lazy 283: English lessons block the first screen again', 'tests/lazy-loading-browser.cjs', 'index.html', '<script src="./app.js?v=', '<script src="./modules/courses/en.js?v=3"></script>\n<script src="./app.js?v='],
 ['lazy 283: player opens English without waiting for its lessons', 'tests/lazy-loading-browser.cjs', 'modules/course-player/ui.js', 'if(!pack&&R.FILES?.[lang]&&R.load){', 'if(false){'],
 ['lazy 283: English learner gets the Dutch home while English loads', 'tests/lazy-loading-browser.cjs', 'modules/learning-path/ui.js', 'if(oc&&!globalThis.LerenCourseData?.[oc]&&', 'if(false&&oc&&!globalThis.LerenCourseData?.[oc]&&'],
 ['privacy hero loses the brand orange', 'tests/privacy-contrast-browser.cjs', 'privacy.html', '.hero{background:var(--oranje);', '.hero{background:#7a3b00;'],
 ['screen crawl: checks return nothing', 'crawl', UC, '\n return res;\n}', '\n return;\n}'],
 ...(heavy ? [['mobile-matrix-264: tiny settings button', 'v3:mobile-matrix-264', LAST_CSS, null, '\n#settingsBtn{width:18px!important;height:18px!important;min-width:0!important;min-height:0!important;padding:0!important}\n']] : []),
].map(([name, test, file, from, to, extra]) => ({name, test, file, from, to, extra})).filter(m => filter.test(m.name));

function copyTree() {
 const T = fs.mkdtempSync(path.join(os.tmpdir(), 'lerenbe-mutants-'));
 for (const e of fs.readdirSync(root)) {
  if (e === '.git' || e === 'node_modules') continue;
  if (e === 'audio') { fs.symlinkSync(path.join(root, e), path.join(T, e)); continue }
  fs.cpSync(path.join(root, e), path.join(T, e), {recursive: true});
 }
 return T;
}
function run(T, test, outDir) {
 const env = {...process.env, FULL_MATRIX: test.includes('matrix') ? '1' : process.env.FULL_MATRIX};
 if (test === 'crawl') return spawnSync(process.execPath, [path.join(T, 'tests/diagnostics/audit-279-screens.cjs'), outDir], {cwd: T, env: {...env, LANGS: 'en', WIDTHS: '360'}, encoding: 'utf8', timeout: 10 * 60000, maxBuffer: 1 << 26});
 if (test.startsWith('v3:')) return spawnSync(process.execPath, [path.join(T, 'tests/v3/run.cjs'), test.slice(3)], {cwd: T, env, encoding: 'utf8', timeout: 20 * 60000, maxBuffer: 1 << 26});
 return spawnSync(process.execPath, [path.join(T, test)], {cwd: T, env, encoding: 'utf8', timeout: 10 * 60000, maxBuffer: 1 << 26});
}
(async () => {
 const T = copyTree(), res = [];
 try {
  // the unmutated copy must pass first, or a «caught» mutant would mean nothing
  const tests = [...new Set(M.map(m => m.test))];
  for (const t of tests) { const r = run(T, t, path.join(T, '.crawl-base')); const ok = r.status === 0 && !/^SKIP/m.test(r.stdout || '');
   console.log((ok ? 'BASE PASS ' : 'BASE FAIL ') + t); if (!ok) { console.log(((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-8).join('\n')); res.push(['BASE FAIL', t]) } }
  if (res.length) throw new Error('the unmutated copy does not pass — fix that first');
  for (const m of M) {
   const f = path.join(T, m.file), orig = fs.readFileSync(f, 'utf8');
   let mutated;
   if (m.from === null) mutated = orig + m.to;
   else { const n = orig.split(m.from).length - 1; if (n !== 1) { res.push(['NOT APPLIED', m.name, `«${m.from.slice(0, 50)}» found ${n}×`]); console.log('NOT APPLIED ' + m.name); continue } mutated = orig.replace(m.from, m.to) }
   const extra = Object.entries(m.extra || {});
   try {
    fs.writeFileSync(f, mutated); for (const [p, c] of extra) fs.writeFileSync(path.join(T, p), c());
    const t0 = Date.now(), r = run(T, m.test, path.join(T, '.crawl-' + res.length)), out = (r.stdout || '') + (r.stderr || '');
    const st = /^SKIP/m.test(out) && !/^(PASS|FAIL)/m.test(out) ? 'SKIPPED' : r.status === 0 ? 'SURVIVED' : 'CAUGHT';
    const why = out.split('\n').find(l => /AssertionError|Error:|FAIL|NOT CHECKED|problem|must be/.test(l)) || out.trim().split('\n').pop() || '';
    res.push([st, m.name, why.trim().slice(0, 170)]); console.log(st + ' ' + m.name + ' (' + Math.round((Date.now() - t0) / 1000) + ' s) — ' + why.trim().slice(0, 170));
   } finally { fs.writeFileSync(f, orig); for (const [p] of extra) fs.rmSync(path.join(T, p), {force: true}) }
  }
 } finally {
  fs.unlinkSync(path.join(T, 'audio')); fs.rmSync(T, {recursive: true, force: true});
 }
 const n = s => res.filter(r => r[0] === s).length;
 console.log(`\nmutants ${res.length}: caught ${n('CAUGHT')}, survived ${n('SURVIVED')}, not applied ${n('NOT APPLIED')}, skipped ${n('SKIPPED')}`);
 if (n('SURVIVED') || n('NOT APPLIED') || n('SKIPPED')) { for (const r of res.filter(r => r[0] !== 'CAUGHT')) console.log(r.join(' · ')); process.exit(1) }
})().catch(e => { console.error(e.message || e); process.exit(1) });
