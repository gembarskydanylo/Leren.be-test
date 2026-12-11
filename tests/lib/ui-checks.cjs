// Shared page checks for the screen audits (post-281 QA). One real function runs inside the page; `inspect()` calls it and
// refuses a result it did not expect. The audit crawl of releases 279 and 281 passed a function *source* to page.evaluate,
// got `undefined` back and reported «no defects» for every layout check. Here a check that did not run, ran on an empty
// page or returned an unexpected shape throws, so it can never be read as «0 defects».
// Every check is proven on a page with deliberate defects and on a clean page: tests/audit-canary-browser.cjs.
//
// Checks (each a list of findings, except `overflow` in px):
//   overflow  — the page scrolls sideways
//   offscreen — something visible sticks out of the window (not inside a sideways-scrolling row)
//   clipped   — text or a control is partly visible but cut by an ancestor with overflow hidden / clip (a deliberate «…»,
//               text-overflow: ellipsis on the element or on the clipping box, is a truncation, not a cut; screen-reader-only
//               text — a box of at most 1 × 1 px that clips its own text — is seen by nobody, so it is neither cut nor
//               off screen, but its language and name are still checked)
//   small     — a tap target smaller than `minTarget` px (24 = WCAG 2.5.8 AA; links inside running text are exempt)
//   overlap   — two controls overlap each other
//   badText   — NaN / undefined / [object Object] / {placeholder} / Infinity in visible text or labels
//   cyr       — Ukrainian (Cyrillic) text in a non-Ukrainian interface, unless the element is marked lang="uk"
//   rtl       — <html> lang/dir do not match the interface language (Arabic must be rtl, others must not)
//   names     — a control without an accessible name; an image without an alt attribute
//   contrast  — text below 4.5:1 (3:1 for large text) against its solid background
// JS errors are collected outside the page: watch(page).
const VERSION = 1, LISTS = ['offscreen', 'clipped', 'small', 'overlap', 'badText', 'cyr', 'rtl', 'names', 'contrast'];

function uiChecks(o) {
 o = Object.assign({lang: null, scope: 'body', minTarget: 24, clipTolerance: 2, contrast: true, max: 20}, o || {});
 const W = document.documentElement.clientWidth, H = innerHeight, res = {version: 1, seen: 0, overflow: 0};
 for (const k of ['offscreen', 'clipped', 'small', 'overlap', 'badText', 'cyr', 'rtl', 'names', 'contrast']) res[k] = [];
 const root = document.querySelector(o.scope);
 if (!root) { res.error = 'scope ' + o.scope + ' not found'; return res }
 const css = e => getComputedStyle(e);
 const vis = e => { if (!e || !e.getClientRects().length) return false; const s = css(e); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity !== 0 };
 const hiddenTree = e => !!e.closest('script,style,noscript,template,[hidden],[aria-hidden=true],[inert]');
 const nm = e => { const c = typeof e.className === 'string' ? e.className.trim().split(/\s+/)[0] : ''; return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (c ? '.' + c : '') };
 const ownText = e => [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join('').trim();
 const CONTROL = 'button,a[href],[role=button],[role=link],[role=tab],[role=checkbox],[role=switch],input:not([type=hidden]),select,textarea,summary';
 const scrolls = v => /auto|scroll/.test(v), clips = v => /hidden|clip/.test(v), ellipsis = s => s.textOverflow === 'ellipsis' && clips(s.overflowX);
 const srOnly = e => { const s = css(e), q = e.getBoundingClientRect(); return q.width <= 1 && q.height <= 1 && (clips(s.overflowX) || clips(s.overflowY) || (/^(absolute|fixed)$/.test(s.position) && /^rect\(0(px)?,? 0(px)?,? 0(px)?,? 0(px)?\)$/.test(s.clip))) };
 const box = (a, s) => { const q = a.getBoundingClientRect(); return {l: q.left + parseFloat(s.borderLeftWidth), r: q.right - parseFloat(s.borderRightWidth), t: q.top + parseFloat(s.borderTopWidth), b: q.bottom - parseFloat(s.borderBottomWidth)} };
 // the rectangles a person sees: the glyphs of the element's own text (a tall line box is not text), or the whole box of a control
 const rects = e => { if (e.matches(CONTROL)) return [e.getBoundingClientRect()]; const out = [];
  for (const n of e.childNodes) if (n.nodeType === 3 && n.nodeValue.trim()) { const r = document.createRange(); r.selectNodeContents(n); out.push(...[...r.getClientRects()].filter(q => q.width > 1 && q.height > 1)) }
  return out };
 const push = (k, v) => { if (res[k].length < o.max && !res[k].includes(v)) res[k].push(v) };

 // overflow: the page itself scrolls sideways
 const se = document.scrollingElement || document.documentElement, x0 = se.scrollLeft; se.scrollLeft = -1e5; const a = se.scrollLeft; se.scrollLeft = 1e5; const b = se.scrollLeft; se.scrollLeft = x0;
 res.overflow = Math.max(0, se.scrollWidth - W, Math.abs(a), Math.abs(b));

 const els = [...root.querySelectorAll('*')].filter(e => !hiddenTree(e) && vis(e));
 res.seen = els.length;
 const controls = [];
 for (const e of els) {
  const isControl = e.matches(CONTROL), text = ownText(e);
  if (!isControl && !text) continue;
  const rs = rects(e); if (!rs.length) continue;
  // clipped / offscreen: walk up to the first ancestor that clips or scrolls
  let cut = 0, inScroll = false, trunc = false, by = null; const unseen = srOnly(e);
  if (!unseen && !ellipsis(css(e))) for (let p = e.parentElement; p && p !== document.documentElement; p = p.parentElement) {
   const s = css(p), sx = scrolls(s.overflowX), sy = scrolls(s.overflowY), cx = clips(s.overflowX), cy = clips(s.overflowY);
   if (!sx && !sy && !cx && !cy) continue;
   if (sx || sy) { inScroll = true; break } // a scrolling row or panel: content is reachable, not cut
   by = p; if (ellipsis(s)) { trunc = true; break } // the box draws «…» itself
   const q = box(p, s);
   for (const r of rs) { const ix = Math.min(r.right, q.r) - Math.max(r.left, q.l), iy = Math.min(r.bottom, q.b) - Math.max(r.top, q.t);
    if (ix <= 0 || iy <= 0) continue; // fully hidden (a collapsed panel), not «cut»
    cut = Math.max(cut, cx ? Math.max(q.l - r.left, r.right - q.r) : 0, cy ? Math.max(q.t - r.top, r.bottom - q.b) : 0) }
   by = p; break }
  if (cut > o.clipTolerance) push('clipped', nm(e) + ' in ' + nm(by) + ' ' + Math.round(cut) + 'px');
  if (!unseen && !inScroll && !cut && !trunc) { const q = e.getBoundingClientRect(); if (q.width && (q.left < -1 || q.right > W + 1)) push('offscreen', nm(e) + ' ' + Math.round(q.left) + '…' + Math.round(q.right) + ' of ' + W) }
  if (!isControl) continue;
  controls.push(e);
  // small: links inside running text are exempt (WCAG 2.5.8 «inline»)
  const q = ((e.matches('input[type=checkbox],input[type=radio]') && e.labels?.[0]) || e).getBoundingClientRect(), inline = e.matches('a') && css(e).display === 'inline' && (ownText(e.parentElement) || '').length > 0;
  if (!inline && q.width >= 1 && (q.width < o.minTarget || q.height < o.minTarget)) push('small', nm(e) + ' ' + Math.round(q.width) + 'x' + Math.round(q.height));
  // names
  const lab = e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') || '').split(/\s+/).map(id => document.getElementById(id)?.textContent || '').join('') || e.textContent || e.getAttribute('title') || e.getAttribute('placeholder') || (e.matches('input') ? (e.labels && [...e.labels].map(l => l.textContent).join('')) || (/^(button|submit|reset)$/.test(e.type) ? e.value : '') : '') || [...e.querySelectorAll('img[alt]')].map(i => i.alt).join('');
  if (!String(lab).trim()) push('names', nm(e) + ' has no accessible name');
 }
 for (const i of root.querySelectorAll('img')) if (!hiddenTree(i) && vis(i) && !i.hasAttribute('alt')) push('names', nm(i) + ' ' + (i.getAttribute('src') || '').split('/').pop().slice(0, 30) + ' has no alt');
 // overlap: two visible controls of the same layer cover each other (one inside the other is a nested control; content that
 // scrolls under a fixed bar is another layer)
 const layer = e => { for (let p = e; p; p = p.parentElement) if (/fixed|sticky/.test(css(p).position)) return p; return null };
 for (let i = 0; i < controls.length; i++) for (let j = i + 1; j < controls.length; j++) { const A = controls[i], B = controls[j]; if (A.contains(B) || B.contains(A) || layer(A) !== layer(B)) continue;
  const p = A.getBoundingClientRect(), q = B.getBoundingClientRect(), ix = Math.min(p.right, q.right) - Math.max(p.left, q.left), iy = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top);
  if (ix > 2 && iy > 2) push('overlap', nm(A) + ' × ' + nm(B) + ' ' + Math.round(ix) + 'x' + Math.round(iy)) }
 // text: placeholders that leaked, Ukrainian in another interface language
 const BAD = /\b(NaN|undefined|Infinity)\b|\[object \w+\]|\{\{?\w+\}?\}/;
 const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
 for (let n; (n = tw.nextNode());) { const t = n.nodeValue.trim(), p = n.parentElement; if (!t || !p || hiddenTree(p) || !vis(p) || p.closest('select,option,code,pre,kbd')) continue;
  if (BAD.test(t)) push('badText', nm(p) + ': ' + t.slice(0, 60));
  if (o.lang && o.lang !== 'uk' && /[а-яіїєґ]/i.test(t) && !/^uk/.test(p.closest('[lang]')?.getAttribute('lang') || '')) push('cyr', nm(p) + ': ' + t.slice(0, 50)) }
 for (const e of controls) for (const at of ['aria-label', 'title', 'placeholder', 'alt']) { const v = e.getAttribute(at); if (v && BAD.test(v)) push('badText', nm(e) + ' [' + at + ']: ' + v.slice(0, 60)) }
 // rtl: Arabic reads right to left, the other languages left to right
 if (o.lang) { const h = document.documentElement, dir = (h.getAttribute('dir') || css(h).direction || 'ltr').toLowerCase(), lang = (h.getAttribute('lang') || '').slice(0, 2);
  if (o.lang === 'ar' && dir !== 'rtl') push('rtl', 'Arabic interface but dir=' + dir);
  if (o.lang !== 'ar' && dir === 'rtl') push('rtl', o.lang + ' interface but dir=rtl');
  if (lang && lang !== o.lang) push('rtl', 'html lang=' + lang + ' for a ' + o.lang + ' interface') }
 // contrast: own text against the first solid background behind it (backgrounds with pictures or gradients are skipped and counted)
 res.contrastUnknown = 0;
 if (o.contrast) {
  const rgba = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1] };
  const lum = ([r, g, b]) => { const f = x => (x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b) };
  const mix = (f, bg) => [0, 1, 2].map(i => f[i] * f[3] + bg[i] * (1 - f[3]));
  for (const e of els) { if (!ownText(e) || e.closest(':disabled,[aria-disabled=true]')) continue; const s = css(e), fg = rgba(s.color); if (!fg) continue;
   const layers = []; let unknown = false;
   for (let p = e; p; p = p.parentElement) { const ps = css(p); if (ps.backgroundImage && ps.backgroundImage !== 'none') { unknown = true; break } const c = rgba(ps.backgroundColor); if (c && c[3] > 0) { layers.push(c); if (c[3] >= 1) break } }
   if (unknown) { res.contrastUnknown++; continue }
   let base = [255, 255, 255]; for (const c of layers.reverse()) base = mix(c, base); // the page canvas is white unless a layer covers it
   const f = mix(fg, base), L1 = lum(f), L2 = lum(base), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
   const size = parseFloat(s.fontSize), large = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700);
   if (ratio < (large ? 3 : 4.5)) push('contrast', nm(e) + ' ' + ratio.toFixed(2) + ':1 «' + ownText(e).slice(0, 24) + '»') }
 }
 return res;
}

// Runs the checks in a Playwright page and refuses anything but a complete result.
async function inspect(page, opts = {}) {
 let r;
 try { r = await page.evaluate(uiChecks, opts) } catch (e) { throw new Error('ui-checks did not run: ' + String(e.message || e).split('\n')[0]) }
 return validate(r);
}
function validate(r) {
 if (r === null || typeof r !== 'object' || Array.isArray(r)) throw new Error('ui-checks returned ' + (r === null ? 'null' : typeof r) + ' instead of a result: the checks did not run');
 if (r.version !== VERSION) throw new Error('ui-checks returned a result of version ' + r.version + ', expected ' + VERSION);
 if (r.error) throw new Error('ui-checks: ' + r.error);
 for (const k of LISTS) if (!Array.isArray(r[k])) throw new Error('ui-checks: «' + k + '» is ' + typeof r[k] + ', not a list');
 if (typeof r.overflow !== 'number' || !Number.isFinite(r.overflow)) throw new Error('ui-checks: overflow is ' + r.overflow);
 if (!(r.seen > 0)) throw new Error('ui-checks looked at 0 visible elements: the screen is blank or the scope is wrong');
 return r;
}
// JS errors of a page (uncaught exceptions and console.error), collected from now on.
function watch(page, ignore = /ERR_FAILED|net::|Failed to load resource/) {
 const errors = []; page.on('pageerror', e => errors.push('pageerror: ' + String(e.message).slice(0, 160)));
 page.on('console', m => { if (m.type() === 'error' && !ignore.test(m.text())) errors.push('console: ' + m.text().slice(0, 160)) });
 return errors;
}
// The findings of a result as «check: item» lines (overflow only when over 1 px).
const findings = r => [...(r.overflow > 1 ? ['overflow: ' + Math.round(r.overflow) + 'px'] : []), ...LISTS.flatMap(k => r[k].map(v => k + ': ' + v))];
module.exports = {uiChecks, inspect, validate, watch, findings, LISTS, VERSION};
