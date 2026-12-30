// EP03 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode, COLOR as K } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C } = timing, T = x => +x.toFixed(3);
const LANDC = '#6DB84F', EQ = '#FF8A3D', GOLD = '#E0A400', many = (n, f) => [...Array(n)].map((_, i) => f(i));
const notes = [['n0', '1 เหรียญ = 1 ล้านบาท', at.a0 + 1.6, end.a1], ['n1', 'ตัวเลขจากแผนลงทุนปี 2565 ปัดเศษ', at.c1 + .4, at.d2 - .2], ['n1b', 'ตัวเลขจากแผนลงทุนปี 2565 ปัดเศษ', at.e1 + .4, C.f - .2], ['n2', '1 เหรียญ = 1 ล้านบาท ต่อ 1 เตียง', at.f1 + .6, C.g - .3], ['n3', 'คำนวณให้เห็นภาพ ไม่ใช่ราคาประเมิน', at.g1 + .3, end.g2 + .3]];
buildEpisode({
  ep: 'EP03', id: 'hospital-ep03', lines: LINES, timing,
  checklist: { from: at.c1 - .1, to: C.f - .2, items: [['ที่ดิน', end.c2 + .3], ['ตึกและระบบ', end.d3 + .2], ['เครื่องมือ', end.e1 + .3]] },
  labels: [['stack', 'เกือบ 11 ล้านบาท', at.a0 + 2.6, end.a0 + .3, GOLD], ['exam', 'ห้องตรวจ', at.b0 + 1.9, at.b1 - .1], ['surg', 'ห้องผ่าตัด', at.b0 + 2.8, at.b1 + .3], ['shell', 'ตึก', at.b1 + 1.0, end.b1 + .8], ['plot', 'ที่ดิน', at.b1 + 2.4, end.b1 + .8, EQ],
    ['heap', 'เงินทั้งโครงการ', at.b2 + .3, at.b2 + 1.7, GOLD], ['per', 'เงินลงทุนต่อเตียง', at.b3 + 1.0, C.c - .2, GOLD], ['ten', 'เงินทั้งหมด = 10 ส่วน', at.c1 + 1.9, end.c1 + .9, GOLD], ['land', 'ที่ดิน ~2 ส่วน', at.c2 + 1.4, at.d1 + .1, LANDC],
    ['build', 'ตึก เกินครึ่ง', at.d1 + 1.7, end.d1 + 1.0], ['air', 'ลมสะอาด', at.d3 + .4, end.d3 + .5], ['gen', 'ไฟสำรอง', at.d3 + 1.4, end.d3 + .5, GOLD], ['barrier', 'ผนังกันไฟ', at.d3 + 2.4, end.d3 + .5, EQ],
    ['tools', 'เครื่องมือ เกือบ 2 ส่วน', at.e1 + 1.6, end.e1 + 1.0, EQ], ['rest', 'ค่าใช้จ่ายอื่น', at.e2 + .7, C.f - .3, '#8896A0'], ['lo', 'ราว 6 ล้าน', at.f1 + 3.0, end.f2 + .3, GOLD], ['hi', 'เกือบ 11 ล้าน', at.f1 + 4.7, end.f2 + .3, GOLD],
    ['tower2', '150 เตียง (สมมติ)', at.g0 + 1.0, at.g1 + .1], ['money', '900–1,600 ล้านบาท', at.g1 + 2.0, at.g2 + .3, GOLD], ['door', 'ยังไม่มีคนไข้', at.g2 + 1.6, end.g2 + .5, EQ]],
  extraCss: `.note{position:absolute;left:120px;top:1300px;width:840px;text-align:center;opacity:0}.note span{display:inline-block;background:rgba(255,255,255,.94);font-size:32px;font-weight:700;padding:8px 26px 12px;border-radius:30px;white-space:nowrap}`,
  extraHtml: notes.map(([i, t]) => `<div class="note" id="${i}"><span>${t}</span></div>`).join('\n'),
  extraJs: notes.map(([i, , a, b]) => `tl.fromTo("#${i}",{y:18,opacity:0},{y:0,opacity:1,duration:.3},${T(a)});tl.to("#${i}",{opacity:0,duration:.2},${T(b)});`).join('\n'),
  next: { ep: 'EP04', q: 'เงินก้อนนี้<br>จะได้คืนจากไหน?', t: end.g3 + .5 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [...many(11, i => ['coin', .5 + i * .2]), ...[1.9, 2.8].map(x => ['thud', at.b0 + x, .4]), ['thud', at.b1 + 1.1, .6], ['thud', at.b1 + 2.4, .4], ...many(12, i => ['coin', at.b2 + 2.1 + i * .11]), ['shimmer', at.b3 + 1.0], ...many(10, i => ['coin', at.c0 + .4 + i * .14]), ...many(6, i => ['coin', at.c2 + 1.2 + i * .07]),
    ...many(5, i => ['thud', at.d0 + 1.2 + i * .3, .4]), ...many(10, i => ['coin', at.d1 + .9 + i * .12]), ['air', at.d3 + .1, 1.4], ['engine', at.d3 + 1.1, 1.8, .6], ['thud', at.d3 + 2.4, .5], ['low', at.e0 + .4], ...[.7, 1.15, 1.6].map(x => ['thud', at.e1 + x, .45]), ...many(7, i => ['coin', at.e1 + .5 + i * .16]),
    ...many(6, i => ['coin', at.f1 + 2.5 + i * .13]), ...many(11, i => ['coin', at.f1 + 3.7 + i * .12]), ['bird', C.g + .4], ...many(12, i => ['coin', at.g1 + .5 + i * .14]), ...many(12, i => ['coin', at.g2 + .5 + i * .24])] },
});
