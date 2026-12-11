// Builds img/games/afval-v295.webp (600×400, no text) for the games list from the game's own pictures (modules/afval/art.js).
// Run: node tools/afval/tile.cjs
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(__dirname, '../..'), ctx = {globalThis: {}};
vm.runInNewContext(fs.readFileSync(path.join(root, 'modules/afval/art.js'), 'utf8'), ctx);
const {ART, bin} = ctx.globalThis.LerenAfvalArt;
const put = (svg, x, y, w, h, extra = '') => svg.replace('<svg', `<svg x="${x}" y="${y}" width="${w}" height="${h}" ${extra}`);
const bins = ['pmd', 'gft', 'papier', 'rest'].map((b, i) => put(bin(b), 28 + i * 140, 196, 124, 132)).join('');
const scene = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3dc"/><stop offset="1" stop-color="#ffe2b8"/></linearGradient></defs>
<rect width="600" height="400" fill="url(#bg)"/>
<circle cx="520" cy="70" r="46" fill="#ffd37a" opacity=".55"/>
<rect x="0" y="318" width="600" height="82" fill="#f3c98f"/><rect x="0" y="318" width="600" height="6" fill="#e9b877"/>
${bins}
<path d="M150 112 C 120 150, 96 170, 92 196" stroke="#1d5fd0" stroke-width="5" stroke-dasharray="4 10" stroke-linecap="round" fill="none"/>
<path d="M80 184 l12 14 l10 -16" stroke="#1d5fd0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
${put(ART.yoghurt, 120, 6, 132, 132, 'transform="rotate(-12 186 72)"')}
${put(ART.banana, 262, 86, 88, 88, 'transform="rotate(18 306 130)"')}
${put(ART.newspaper, 402, 92, 84, 84)}
${put(ART.diaper, 520, 120, 70, 70)}
</svg>`;
(async () => {
 const {chromium} = require('playwright'); const b = await chromium.launch(); const p = await b.newPage();
 const url = await p.evaluate(async svg => { const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
  const c = document.createElement('canvas'); c.width = 600; c.height = 400; c.getContext('2d').drawImage(img, 0, 0); return c.toDataURL('image/webp', .86) }, scene);
 const out = path.join(root, 'img/games/afval-v295.webp'); fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); await b.close();
 console.log(out, fs.statSync(out).size, 'bytes');
})();
