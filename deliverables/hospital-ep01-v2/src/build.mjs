// EP01 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode, COLOR as K } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C, TOTAL } = timing, T = x => +x.toFixed(3);
const beat = (id, a, b) => `tl.fromTo("#${id}",{scale:.9,opacity:0},{scale:1,opacity:1,duration:.3,ease:"back.out(1.6)"},${T(a)});tl.to("#${id}",{opacity:0,duration:.2},${T(b)});`;
buildEpisode({
  ep: 'EP01', id: 'hospital-ep01-v2', lines: LINES, timing,
  checklist: { from: end.c3 + .1, to: at.h0 - .3, items: [['ทางเดิน', end.d2 + .3], ['ห้องผ่าตัด', end.e4 + .3], ['กันไฟ', end.f3 + .3], ['คน', end.g2 + .3]] },
  labels: [['granny', 'คุณยาย', .9, end.a1], ['town', 'โรงพยาบาลในเมือง', end.b1 - .9, at.b2 - .3], ['homeRoof', 'บ้าน', at.c0 + 1.2, end.c0], ['tower', 'โรงพยาบาล', at.c0 + .6, end.c0], ['sign', 'ที่ดินเปล่า', at.c3 + 1.0, end.c3 + .2],
    ['clean', 'ทางคนไข้', at.d0 + 1.2, end.d1 + .3, K.blue], ['dirty', 'ทางของสกปรก', at.d0 + 2.6, end.d1 + .3, '#FF8A3D'], ['air', 'ลมสะอาด', at.e2 + .7, at.e3 - .2, '#3BA6D8'], ['gen', 'เครื่องปั่นไฟสำรอง', at.e4 + 1.0, end.e4 + .8, '#E0A400'],
    ['barrier', 'ผนังกันไฟ', at.f2 + .5, end.f3 + .4, '#FF8A3D'], ['entrance', 'ทีมงาน', at.g1 + .2, end.g2, K.teal2], ['homeEnd', 'บ้านคุณยาย', at.h1 + .3, end.h1 + .8]],
  extraCss: `#special{position:absolute;left:120px;top:1290px;width:840px;text-align:center;opacity:0}#special span{display:inline-block;background:${K.ink};color:#fff;font-size:42px;font-weight:700;padding:14px 38px 20px;border-radius:40px}
#permit{position:absolute;left:300px;top:1240px;width:480px;padding:14px 0 22px;text-align:center;border:9px solid ${K.green};border-radius:30px;color:${K.green};font-size:62px;font-weight:700;background:rgba(255,255,255,.95);opacity:0}`,
  extraHtml: '<div id="special"><span>โรงพยาบาล = อาคารสาธารณะที่พิเศษ</span></div>\n<div id="permit">ใบอนุญาต</div>',
  extraJs: beat('special', at.c2 + 1.0, end.c2 + .3) + `\ntl.fromTo("#permit",{scale:2,opacity:0,rotation:-7},{scale:1,opacity:1,rotation:-7,duration:.28,ease:"power4.in"},${T(end.g2 - .8)});tl.to("#permit",{opacity:0,duration:.2},${T(end.g2 + 1.0)});`,
  next: { ep: 'EP02', q: 'ที่นี่ต้องมี<br>โรงพยาบาลจริงไหม?', t: end.h3 + .5 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [[end.e3 - .5, at.e4 + .7]], fx: [['cricket', C.b, at.b1 + .8 - C.b], ['engine', at.b0 + 1.9, at.b1 - at.b0 - 2.0], ['engine', at.b1 - .1, end.b1 - at.b1 + .5], ['engine', at.b2, 7.2, .6],
    ...[0, 1, 2, 3, 4, 5, 6].map(i => ['thud', at.d2 + .95 + i * .42, .5]), ['air', at.e2 + .2, at.e3 - at.e2], ['down', end.e3 - .55], ['engine', at.e4 + .6, 2.6, 1.1], ['chime', at.e4 + .75],
    ['fire', at.f1 + .35, C.g - at.f1 - .5], ['alarm', at.f1 + .8, at.f2 - at.f1 - .9], ['roll', at.f2 + .6, end.f2 - at.f2 - .3], ['thud', at.f2 + .6, .5], ['steps', at.g1, end.g2 - at.g1 - .8], ['stamp', end.g2 - .53], ['bird', C.h + .3], ['bird', at.h1 + .8], ['bird', .4]] },
});
