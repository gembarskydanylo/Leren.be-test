// TEST-051 · build the lesson image files from data/image-catalog.json: for every concept with status "ready" and a source
// in img/catalog/src (SVG drawn in tools/images/*.cjs, or a licensed photo saved there with its provenance), write
// img/catalog/<concept>-<width>.webp and .avif at 360 and 720 px wide (4:3). Run: node tools/images/build.cjs
// Needs Playwright's Chromium (SVG → PNG) and Python 3 with Pillow (WebP / AVIF), both present in the dev container.
const fs = require('node:fs'), path = require('node:path'), {execFileSync} = require('node:child_process');
const ROOT = path.join(__dirname, '../..'), SRC = path.join(ROOT, 'img/catalog/src'), OUT = path.join(ROOT, 'img/catalog');
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/image-catalog.json'), 'utf8'));
const WIDTHS = [360, 720];
(async () => {
  const {chromium} = require('playwright'); const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 800, height: 600}});
  const tmp = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'cat-'));
  for (const c of catalog.concepts) {
    if (c.status !== 'ready' || !c.source || !c.source.file) continue;
    const src = path.join(ROOT, c.source.file);
    let html = `<style>html,body{margin:0}</style><img src="data:image/svg+xml;base64,${fs.readFileSync(src).toString('base64')}" width="800" height="600" style="display:block">`;
    if (c.source.overlay) { // the project's own character art on top of the drawn background
      const o = c.source.overlay, data = fs.readFileSync(path.join(ROOT, o.file)).toString('base64');
      html += `<img src="data:image/webp;base64,${data}" style="position:absolute;left:${o.x}px;top:${o.y}px;height:${o.h}px">`;
    }
    await p.setContent(html); await p.waitForTimeout(100);
    const png = path.join(tmp, c.id + '.png'); await p.screenshot({path: png, clip: {x: 0, y: 0, width: 800, height: 600}});
    execFileSync('python3', ['-I', '-c', `
import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB')
for w in map(int,sys.argv[3].split(',')):
  r=im.resize((w,w*3//4),Image.LANCZOS)
  r.save(sys.argv[2]+'-%d.webp'%w,'WEBP',quality=80,method=6)
  r.save(sys.argv[2]+'-%d.avif'%w,'AVIF',quality=55)
`, png, path.join(OUT, c.id), WIDTHS.join(',')]);
    console.log(c.id, WIDTHS.map(w => ['webp', 'avif'].map(e => (fs.statSync(path.join(OUT, `${c.id}-${w}.${e}`)).size / 1024).toFixed(1) + 'KB ' + e + w).join(' ')).join(' · '));
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1) });
