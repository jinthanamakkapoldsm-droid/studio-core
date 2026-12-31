// Renders the 3D scene to JPEG frames plus label positions. node ../hospital-series/engine/render_world.cjs <frames dir> <worker> <workers>
// Resumable: frames already on disk are kept. Then: ffmpeg -framerate 30 -i <dir>/%05d.jpg ... assets/world.mp4 (see README)
const WIDE = !!process.env.WIDE, [W, H] = WIDE ? [1920, 1080] : [1080, 1920];   // WIDE=1 for 16:9
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const [dir, w, n] = [process.argv[2], +process.argv[3], +process.argv[4]], FPS = 30;
(async () => {
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(`<script>window.WIDE=${+WIDE}</script><canvas id="gl" width="${W}" height="${H}"></canvas>`);
  await p.addScriptTag({ path: path.resolve('assets/world.min.js') });
  await p.evaluate(() => { window.c = document.querySelector('#gl'); window.v = World.create(c); });
  const TOTAL = Math.round(await p.evaluate(() => World.TOTAL) * FPS);
  const from = Math.floor(TOTAL * w / n), to = Math.floor(TOTAL * (w + 1) / n);
  for (let f = from; f < to; f++) {
    const id = String(f).padStart(5, '0'), out = `${dir}/${id}`;
    if (fs.existsSync(out + '.json')) continue;
    const r = await p.evaluate(t => { const a = v.draw(t).anchors; return { a, d: c.toDataURL('image/jpeg', .96).slice(23) }; }, f / FPS);
    fs.writeFileSync(out + '.jpg', Buffer.from(r.d, 'base64'));
    fs.writeFileSync(out + '.json', JSON.stringify(Object.fromEntries(Object.entries(r.a).map(([k, q]) => [k, [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10, q[2] ? 1 : 0]]))));
  }
  await b.close(); console.log('worker', w, 'done', from, to);
})();
