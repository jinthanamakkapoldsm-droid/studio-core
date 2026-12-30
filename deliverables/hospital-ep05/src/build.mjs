// EP05 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs'; import { Y1, Y2 } from './story.js';
const { at, end, chapter: C } = timing, T = x => +x.toFixed(3), many = (n, f) => [...Array(n)].map((_, i) => f(i));
const GOLD = '#E0A400', RED = '#D9574A', BLUE = '#2B6FC4', VIO = '#8A63D2', TEAL = '#24949B', GREY = '#8896A0', RES = '#4FA3E0';
const notes = [['n0', 'ตัวเลขทั้งตอนเป็นตัวเลขสมมติ', at.b0 + .3, at.f3 - .3]];
buildEpisode({
  ep: 'EP05', id: 'hospital-ep05', lines: LINES, timing,
  checklist: { from: at.c0 - .1, to: at.f3 - .2, items: [['จ่ายทุกวัน', end.c4 + .4], ['คุ้มทุน', end.d4 + .3], ['คืนเงินลงทุน', end.e2 + .3]] },
  labels: [['out', 'เงินไหลออก', at.a0 + 1.9, end.a0 + .5, GOLD], ['few', 'คนไข้ยังน้อย', at.a1 + .5, end.a1 + .5], ['tower', '150 เตียง', at.b1 + .2, at.b1 + 1.5], ['invest', 'ลงทุน 1,200 ล้านบาท', at.b1 + 2.1, C.c - .1, GOLD],
    ['cdoc', 'หมอ', at.c0 + .85, at.c0 + 1.75, BLUE], ['cnur', 'พยาบาล', at.c0 + 1.8, at.c0 + 2.7, RED], ['cpow', 'ไฟ', at.c0 + 2.75, at.c0 + 3.25, VIO], ['cair', 'แอร์', at.c0 + 3.3, end.c0 + .4, TEAL],
    ['one', 'คนไข้ 1 คน', at.c1 + .2, at.c1 + .95], ['full', 'เต็ม 150 เตียง', at.c1 + 1.3, end.c1 + .3], ['cost', 'จ่ายเท่าเดิม', at.c1 + 2.1, end.c1 + .7, RED], ['cost', 'ต้นทุนคงที่', at.c2 + .85, end.c4 + .8, RED], ['inc', 'รายได้น้อย', at.c3 + .5, end.c3 + .7, GOLD], ['inc75', 'เงินสำรอง', at.c4 + 1.5, end.c4 + .9, RES],
    ['cost', 'ค่าใช้จ่าย', at.d0 + .2, C.e - .2, RED], ['inc75', 'รายได้', at.d1 + .3, at.d4 + .8, GOLD], ['half', '75 เตียง', at.d2 + 2.3, end.d2 + .8], ['even', 'จุดคุ้มทุน', at.d3 + .5, at.d4 + .8, '#C4490E'], ['incTop', 'เริ่มเหลือ', at.d4 + 1.6, C.e - .2, GOLD],
    ['l1', 'เหลือปีละ 100 ล้าน', at.e0 + .2, C.f - .2, GOLD], ...many(12, i => ['y1', `ปีที่ ${i + 1}`, Y1(i), i < 11 ? Y1(i + 1) - .15 : Y1(11) + .5, GREY]), ['y1', 'ครบใน 12 ปี', Y1(11) + .7, at.e2 + .2], ['l2', 'ปีละ 200 ล้าน', at.e1 + .2, C.f - .2, GOLD], ...many(6, i => ['y2', `ปีที่ ${i + 1}`, Y2(i), i < 5 ? Y2(i + 1) - .15 : Y2(5) + .3, GREY]), ['y2', 'ครบใน 6 ปี', Y2(5) + .5, at.e2 + .2], ['int', '+ ดอกเบี้ย', at.e2 + .6, C.f - .2, RED], ['loss', '+ ช่วงขาดทุน', at.e2 + 1.6, C.f - .2, RED],
    ['full', 'เต็มทุกเตียง', at.f0 + 1.9, at.f1 + .1], ['amb', 'ไม่มีเตียง?', at.f1 + .4, at.f1 + 1.5, RED], ['free', 'เตียงว่าง', at.f1 + 2.1, end.f1 + 1, GOLD], ['full', 'คนไข้พอ', at.f2 + 2.2, at.f3 - .3], ['free', 'เตียงว่างพอ', at.f2 + 3.5, at.f3 - .3, GOLD], ['plan', 'ยังเป็นที่ดินเปล่า', at.f3 + 1.6, at.f4 + .5, GREY], ['who', 'ใครบ้าง?', at.f4 + 1.9, end.f4 + .3]],
  extraCss: `.note{position:absolute;left:506px;top:236px;opacity:0}.note span{display:inline-block;background:rgba(255,255,255,.94);font-size:28px;font-weight:700;padding:6px 18px 10px;border-radius:30px;white-space:nowrap}#disc{top:1590px}`,
  extraHtml: notes.map(([i, t]) => `<div class="note" id="${i}"><span>${t}</span></div>`).join('\n'),
  extraJs: notes.map(([i, , a, b]) => `tl.fromTo("#${i}",{y:18,opacity:0},{y:0,opacity:1,duration:.3},${T(a)});tl.to("#${i}",{opacity:0,duration:.2},${T(b)});`).join('\n'),
  next: { ep: 'EP06', q: 'ใครบ้างที่ทำให้<br>โรงพยาบาลเกิดขึ้น?', t: end.f4 + .5 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [...many(16, i => ['coin', at.a0 + 2.4 + i * .24]), ['steps', at.a1, 1.6], ['steps', at.a1 + 1, 1.4], ...many(12, i => ['thud', at.b1 + 1.75 + i * .09, .3]), ...[.82, 1.76, 2.73, 3.25].map(x => ['thud', at.c0 + x + .15, .45]), ['roll', at.c1 + .95, .9], ['whoosh', at.c1 + 3], ['low', at.c3 + 1.2], ...many(10, i => ['coin', at.c4 + .9 + i * .08]),
    ['steps', at.d0 + 1.2, 1.5], ...many(16, i => ['coin', at.d0 + 1.6 + i * .42]), ['chime', at.d3 + .3], ...many(5, i => ['coin', at.d4 + 1.1 + i * .2]), ...many(12, i => ['coin', Y1(i) + .1]), ['chime', Y1(11) + .6], ...many(6, i => ['coin', Y2(i) + .1]), ['chime', Y2(5) + .5], ...many(4, i => ['thud', at.e2 + .6 + i * .08, .35]), ...many(4, i => ['thud', at.e2 + 1.6 + i * .08, .35]),
    ['roll', at.f0 + 1.2, 1.3], ['engine', at.f1 - .2, 1.9, .6], ['whoosh', at.f1 + 1.7], ['shimmer', at.f2 + 3.4], ['bird', at.f3 + .3], ...many(6, i => ['pop', at.f4 + .9 + i * .16])] },
});
