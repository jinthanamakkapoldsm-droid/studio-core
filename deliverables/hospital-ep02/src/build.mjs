// EP02 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode, COLOR as K } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs'; import { STAMP } from './story.js';
const { at, end, chapter: C } = timing, T = x => +x.toFixed(3);
const pulse = i => `tl.fromTo("#ck${i}",{scale:1},{scale:1.1,duration:.18,yoyo:true,repeat:1,immediateRender:false},${T(at.g0 + 1.2 + i * 1.45)});`;
buildEpisode({
  ep: 'EP02', id: 'hospital-ep02', lines: LINES, timing,
  checklist: { from: end.a3 + .1, to: at.g2 - .3, items: [['ใครต้องใช้', end.b3 + .3], ['เดินทางนานไหม', end.c2 + .9], ['ที่เดิมรับไหวไหม', end.d4 + .4]] },
  labels: [['pin', 'คุณยาย', at.b1 + .3, end.b1 + .1, '#E0A21B'], ['old', 'ผู้สูงอายุมาก', at.b3 + 1.2, end.b3 + .3, '#E0A21B'], ['near', 'ทางใกล้ ถนนไม่ดี', at.c1 + .3, end.c2, '#D8A26A'], ['far', 'ทางไกล ถนนดี', at.c1 + .8, end.c1 + .8, '#5B6670'], ['won', 'ถึงก่อน', at.c2 + 1.8, at.d0 + .8, K.green],
    ['van', 'รถรับส่ง', at.d2 + 1.9, at.d3 - .3], ['clinic', 'คลินิก', at.d2 + 3.0, at.d3 - .3], ['gap', 'ช่องว่าง', at.d4 + .6, end.d4 + .9, '#FF8A3D'], ['crowd', 'เล็กไป: คนไข้ล้น', at.e1 + .3, at.e2 - .2, '#FF8A3D'],
    ['empty', 'ใหญ่ไป: เตียงว่าง', at.e2 + 1.4, end.e2 + .4, '#FF8A3D'], ['coin', 'ค่าใช้จ่าย', at.e2 + 1.9, end.e2 + .4, '#E0A400'], ['fit', 'พอดี', end.e2 + 1.1, C.f - .3, K.green],
    ['state', 'ของกระทรวงฯ', at.f1 + .5, end.f1, '#2F4E86'], ['priv', 'เอกชน', at.f2 + .5, at.f2 + 2.2, K.purple], ['sign', 'โครงการโรงพยาบาล', at.g1 + 1.1, at.g3 + .4]],
  extraCss: `#key{position:absolute;left:120px;top:1300px;width:840px;display:flex;justify-content:center;gap:16px;opacity:0}#key span{background:#fff;font-size:34px;font-weight:700;padding:8px 24px 12px;border-radius:32px;white-space:nowrap}#key i{display:inline-block;width:22px;height:22px;border-radius:50%;margin-right:10px;vertical-align:-1px}`,
  extraHtml: '<div id="key"><span><i style="background:#E0A21B"></i>ผู้สูงอายุ</span><span><i style="background:#5C86D6"></i>วัยทำงาน</span><span><i style="background:#5BB58A"></i>เด็ก</span></div>',
  extraJs: `tl.fromTo("#key",{y:20,opacity:0},{y:0,opacity:1,duration:.3},${T(at.b2 + 2.4)});tl.to("#key",{opacity:0,duration:.2},${T(at.c0 - .3)});\n` + [0, 1, 2].map(pulse).join(''),
  next: { ep: 'EP03', q: 'ถ้าต้องมี<br>ต้องใช้เงินเท่าไร?', t: end.g3 + .5 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [['bird', .4], ['shimmer', at.a1 + .1], ['whoosh', at.a2 + .9], ['bird', C.b + .4], ...[...Array(16)].map((_, i) => ['dot', at.b2 + .9 + i * .15, i]), ['engine', at.c1 + .4, at.c2 + 1.9 - at.c1 - .4, .8], ['bump', at.c1 + .6, at.d0 + 2.4 - at.c1 - .6], ['chime', at.c2 + 1.9],
    ...[...Array(7)].map((_, i) => ['dot', at.d1 + .6 + i * .32, i]), ['engine', at.d2 + 1.0, 1.8, .7], ['thud', at.d2 + 3.0, .4], ...[...Array(5)].map((_, i) => ['dot', at.d3 + .15 + i * .28, 7 + i]), ['low', at.d4 - .1],
    ...[at.e0 + .6, at.e0 + 1.2, at.e0 + 1.8, at.e2 + .4, at.e2 + .65, at.e2 + .9, at.e2 + 1.15, at.e2 + 1.4].map(t => ['thud', t, .45]), ['steps', at.e1, 1.6], ...[...Array(12)].map((_, i) => ['coin', at.e2 + 1.7 + i * .22]), ['whoosh', at.f2 + 2.4], ['stamp', STAMP], ['thud', at.g1 + 1.0, .6], ['bird', C.g + .5]] },
});
