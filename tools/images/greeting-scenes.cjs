// TEST-051 · original scene illustrations for Dutch A1.1, chapter 1, lesson 1 (greetings by time of day).
// Drawn here as SVG (project-owned, no third-party material), then rasterised by tools/images/build.cjs into
// img/catalog/<concept>-<w>.{avif,webp}. Run: node tools/images/greeting-scenes.cjs  → writes img/catalog/src/*.svg
// Lexi (greeting.hello) is the project's own character art, img/lexi/states/greeting.webp, composed on the street.
const fs = require('node:fs'), path = require('node:path');
const OUT = path.join(__dirname, '../../img/catalog/src');
const W = 800, H = 600;

// A row of Flemish stepped-gable houses: deterministic, so the scenes rebuild byte-identical.
function rand(seed) { let s = seed >>> 0; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296 }
function houses({seed, base, fill, roof, win, lit = 0, litColor = '#ffd36b', glow = false}) {
  const r = rand(seed); let x = -20, out = '';
  while (x < W + 20) {
    const w = 90 + Math.round(r() * 60), h = 150 + Math.round(r() * 110), top = base - h, steps = 3 + Math.round(r() * 2), step = w / (2 * steps + 1);
    // stepped gable: up-and-across steps to a flat top, mirrored down the other side
    const sh = 16, left = [[x, top]];
    for (let i = 0; i < steps; i++) left.push([x + i * step, top - (i + 1) * sh], [x + (i + 1) * step, top - (i + 1) * sh]);
    const right = left.map(([px, py]) => [2 * x + w - px, py]).reverse();
    const d = `M${x} ${base} ` + left.concat(right).map(([px, py]) => `L${px.toFixed(1)} ${py}`).join(' ') + ` L${x + w} ${base} Z`;
    out += `<path d="${d}" fill="${fill[Math.floor(r() * fill.length)]}" stroke="${roof}" stroke-width="2"/>`;
    // windows: two columns, rows down the facade
    for (let row = 0; row < Math.floor((h - 50) / 55); row++) for (const c of [0.28, 0.62]) {
      const on = r() < lit, wx = x + w * c, wy = top + 26 + row * 55;
      out += `<rect x="${wx.toFixed(1)}" y="${wy}" width="${(w * 0.16).toFixed(1)}" height="30" rx="3" fill="${on ? litColor : win}"${on && glow ? ' filter="url(#glow)"' : ''}/>`;
    }
    out += `<rect x="${(x + w * 0.42).toFixed(1)}" y="${base - 44}" width="${(w * 0.16).toFixed(1)}" height="44" rx="4" fill="${roof}"/>`;
    x += w + 6;
  }
  return out;
}
const defs = extra => `<defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>${extra}</defs>`;
const svg = (body, title) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img"><title>${title}</title>${body}</svg>\n`;
const street = (y, c1, c2) => `<rect x="0" y="${y}" width="${W}" height="${H - y}" fill="${c1}"/>` + Array.from({length: 14}, (_, i) => `<rect x="${i * 60 - 10}" y="${y + 18 + (i % 2) * 8}" width="44" height="10" rx="3" fill="${c2}" opacity=".55"/>`).join('');

const scenes = {
  // goedemorgen — sunrise over the rooftops, warm light, a cup of coffee on the window sill in front
  'time.morning': svg(defs(`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb4e6"/><stop offset=".55" stop-color="#f9c58d"/><stop offset="1" stop-color="#ffdca8"/></linearGradient><radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c9"/><stop offset=".6" stop-color="#ffd36b"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>`) +
    `<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="560" cy="330" r="170" fill="url(#sun)"/><circle cx="560" cy="330" r="62" fill="#ffe28a"/>` +
    `<g opacity=".9"><ellipse cx="190" cy="140" rx="90" ry="20" fill="#fff" opacity=".7"/><ellipse cx="250" cy="125" rx="60" ry="18" fill="#fff" opacity=".6"/></g>` +
    houses({seed: 11, base: 470, fill: ['#c98b6b', '#b8745a', '#d9a07c', '#a86a52'], roof: '#6b3f31', win: '#f4e3c8', lit: .15}) + street(470, '#8d7b6e', '#a8978a') +
    // window sill + coffee cup (foreground)
    `<rect x="0" y="520" width="${W}" height="80" fill="#e8d7c3"/><rect x="0" y="512" width="${W}" height="14" fill="#d4bfa6"/>` +
    `<g transform="translate(110 448)"><path d="M0 0 h70 v46 a18 18 0 0 1 -18 18 h-34 a18 18 0 0 1 -18 -18z" fill="#fff" stroke="#c9b8a4" stroke-width="3"/><path d="M70 12 a16 16 0 0 1 0 30" fill="none" stroke="#fff" stroke-width="9"/><ellipse cx="35" cy="4" rx="32" ry="6" fill="#6b4226"/>` +
    `<path d="M22 -12 q-8 -14 0 -28 M38 -10 q-8 -16 0 -32 M54 -12 q-8 -14 0 -28" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></g>`,
    'Ранок: схід сонця над фламандськими будинками, чашка кави на підвіконні'),
  // goedemiddag — high sun, blue sky, a market square with café umbrellas
  'time.afternoon': svg(defs(`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8fd8"/><stop offset="1" stop-color="#bfe1fb"/></linearGradient>`) +
    `<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="640" cy="90" r="46" fill="#fff3b0"/><circle cx="640" cy="90" r="70" fill="#fff3b0" opacity=".3"/>` +
    `<ellipse cx="180" cy="120" rx="80" ry="22" fill="#fff" opacity=".9"/><ellipse cx="240" cy="108" rx="58" ry="20" fill="#fff" opacity=".9"/><ellipse cx="460" cy="170" rx="70" ry="16" fill="#fff" opacity=".7"/>` +
    houses({seed: 23, base: 420, fill: ['#e2b48c', '#d49a72', '#f0c9a0', '#c8875f', '#e9d4b5'], roof: '#7a4a33', win: '#5b7fa3', lit: 0}) + street(420, '#c9b49a', '#b39e84') +
    // café umbrellas, tables and the shadow straight below (midday)
    [[150, '#d9433b'], [360, '#2f7d5b'], [570, '#d9433b']].map(([x, c]) => `<ellipse cx="${x}" cy="560" rx="70" ry="10" fill="#000" opacity=".15"/><rect x="${x - 3}" y="455" width="6" height="100" fill="#5a4636"/><path d="M${x - 80} 470 Q${x} 400 ${x + 80} 470 Z" fill="${c}"/><path d="M${x - 80} 470 Q${x - 40} 455 ${x} 470 Q${x + 40} 455 ${x + 80} 470" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><rect x="${x - 34}" y="520" width="68" height="8" rx="3" fill="#6b5442"/><rect x="${x - 4}" y="528" width="8" height="30" fill="#6b5442"/>`).join(''),
    'День: площа з кафе під високим сонцем'),
  // goedenavond — dusk, orange-violet sky, street lamps on, lit windows
  'time.evening': svg(defs(`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d2a6e"/><stop offset=".5" stop-color="#a24d7a"/><stop offset=".85" stop-color="#f08a4b"/><stop offset="1" stop-color="#f7b267"/></linearGradient><radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe29a" stop-opacity=".9"/><stop offset="1" stop-color="#ffe29a" stop-opacity="0"/></radialGradient>`) +
    `<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="200" cy="420" r="40" fill="#ffb15c" opacity=".8"/>` +
    houses({seed: 37, base: 470, fill: ['#5b3a52', '#4a3148', '#6a4459', '#3f2b40'], roof: '#24172a', win: '#3a2a44', lit: .55, litColor: '#ffcf70', glow: true}) + street(470, '#3b2c3d', '#55425a') +
    [140, 420, 690].map(x => `<circle cx="${x}" cy="390" r="60" fill="url(#lamp)"/><rect x="${x - 4}" y="392" width="8" height="150" fill="#1d1420"/><path d="M${x - 16} 380 h32 l-6 16 h-20z" fill="#1d1420"/><circle cx="${x}" cy="392" r="9" fill="#ffe7a8"/>`).join(''),
    'Вечір: сутінки, вуличні ліхтарі та світло у вікнах'),
  // goedenacht — night, moon and stars, a bedroom window with a sleeping cat silhouette on the sill
  'time.night': svg(defs(`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1330"/><stop offset="1" stop-color="#1d2b5c"/></linearGradient>`) +
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>` +
    (() => { const r = rand(5); let s = ''; for (let i = 0; i < 70; i++) s += `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * 300).toFixed(0)}" r="${(0.8 + r() * 1.8).toFixed(1)}" fill="#fff" opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`; return s })() +
    `<circle cx="620" cy="120" r="52" fill="#f6f1d0"/><circle cx="645" cy="105" r="48" fill="#0f1a3e"/>` +
    houses({seed: 41, base: 480, fill: ['#1b2447', '#222c52', '#18203f'], roof: '#0b1024', win: '#141b38', lit: .06, litColor: '#f5d78a', glow: true}) + street(480, '#121831', '#1e2647') +
    // foreground: the bedroom window frame
    `<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#0a0f22" stroke-width="36"/><rect x="392" y="0" width="16" height="${H}" fill="#0a0f22"/><rect x="0" y="548" width="${W}" height="52" fill="#0a0f22"/>`,
    'Ніч: місяць і зорі над сонним містом'),
  // greeting.hello — background street for Lexi waving (composited in build.cjs)
  'greeting.hello.bg': svg(defs(`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd0f2"/><stop offset="1" stop-color="#e9f5fd"/></linearGradient>`) +
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>` +
    houses({seed: 3, base: 460, fill: ['#e7c3a0', '#d6a684', '#f1d8bb', '#cf9a78'], roof: '#7a4a33', win: '#8fb3d1', lit: 0}) + street(460, '#d7c6b0', '#c3b09a') +
    // an open green front door (an arrival) in the middle
    `<rect x="330" y="300" width="140" height="160" rx="8" fill="#5c3d2e"/><rect x="342" y="312" width="116" height="148" rx="4" fill="#2f6b4f"/><circle cx="440" cy="390" r="5" fill="#e3c26c"/>`,
    'Привітання: вулиця і відчинені двері'),
};

fs.mkdirSync(OUT, {recursive: true});
for (const [id, s] of Object.entries(scenes)) fs.writeFileSync(path.join(OUT, id + '.svg'), s);
console.log('scenes:', Object.keys(scenes).join(', '));
