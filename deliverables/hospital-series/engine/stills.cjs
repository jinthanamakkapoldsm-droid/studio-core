// Draws single 3D frames to check the look. node ../hospital-series/engine/stills.cjs <out dir> <time or line id[+offset]> ...
const WIDE = !!process.env.WIDE, [W, H] = WIDE ? [1920, 1080] : [1080, 1920];   // WIDE=1 for 16:9
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const [dir, ...ts] = process.argv.slice(2); fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log(m.text()));
  await p.setContent(`<script>window.WIDE=${+WIDE}</script><canvas id="gl" width="${W}" height="${H}"></canvas>`);
  await p.addScriptTag({ path: path.resolve('assets/world.min.js') });
  await p.evaluate(() => { window.c = document.querySelector('#gl'); window.v = World.create(c); });
  for (const s of ts) {
    const [id, off] = s.split('+'), d = await p.evaluate(([id, off]) => { v.draw((World.at[id] ?? +id) + (+off || 0)); return c.toDataURL('image/jpeg', .95).slice(23); }, [id, off]);
    fs.writeFileSync(`${dir}/${s}.jpg`, Buffer.from(d, 'base64'));
  }
  console.log('total', await p.evaluate(() => World.TOTAL)); await b.close();
})();
