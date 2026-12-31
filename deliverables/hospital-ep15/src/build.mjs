// EP15 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C } = timing, many = (n, f) => [...Array(n)].map((_, i) => f(i)), T = x => +x.toFixed(3);
const RED = '#C4490E', GREY = '#8896A0', ORG = '#C97A2B', YEL = '#E0A400', BLU = '#2B6FC4', PUR = '#8A63D2', TEA = '#24949B', GRN = '#3FA35B', EMG = '#D9574A';
const notes = [['n0', 'ที่ดินทั้งสองแปลงเป็นเรื่องสมมติ', .4, at.b0 - .2]];
buildEpisode({
  ep: 'EP15', id: 'hospital-ep15', lines: LINES, timing,
  checklist: { from: at.b0 - .1, to: C.e - .1, items: [['น้ำ', end.b3], ['ถนน', end.c1], ['ไฟ-ประปา', end.c3], ['เสียง', end.c5], ['ที่พอ', end.c6]] },
  labels: [['p1', 'แปลง 1', at.a0 + .3, at.a1 + 1.1, ORG], ['p2', 'แปลง 2', at.a0 + .7, at.a1 - .1, GRN], ['price', 'ราคาเท่ากัน', at.a0 + 1.7, at.a1 - .1, YEL], ['p1', 'เคยน้ำท่วม', at.a1 + 2.6, C.b - .1, BLU], ['house', 'บ้าน', at.b0 + .3, at.b1 - .1, ORG], ['bed', 'ลุกเองไม่ได้', at.b1 + 1.3, at.b2 - .1, RED], ['boat', 'พ.ศ. 2554 ย้ายคนไข้ด้วยเรือ', at.b2 + 2.6, at.b3 - .1, BLU], ['gauge', 'เคยท่วมสูงแค่ไหน', at.b3 + 1.9, C.c - .1, RED],
    ['van', 'ต้องเข้าได้เร็ว', at.c0 + 1.6, at.c1 - .1, TEA], ['shut', 'ปิดแล้ว เข้าไม่ได้', at.c1 + 2.2, at.c2 - .1, RED], ['power', 'ไฟฟ้า', at.c2 + 1.0, at.c3 - .1, YEL], ['water', 'น้ำประปา', at.c2 + 1.8, at.c3 - .1, BLU], ['blk', 'หยุดไม่ได้', at.c3 + .6, at.c4 - .1, YEL], ['train', 'ทางรถไฟ', at.c5 + 1.4, at.c6 - .1, PUR], ['factory', 'โรงงาน', at.c5 + .6, at.c6 - .1, ORG], ['now', 'วันนี้', at.c6 + 2.2, at.c7 - .1, TEA], ['later', 'วันข้างหน้า', at.c6 + 3.3, at.c7 - .1, YEL], ['law', 'กฎหมายให้สร้างได้', at.c7 + .8, C.d - .1, GRN],
    ['up', 'อยู่สูงกว่า', at.d0 + 2.4, at.d1 - .1, GRN], ['roads', 'เข้าได้ 2 ทาง', at.d0 + 4.2, at.d1 - .1, TEA], ['up', 'เลือกแปลง 2', at.d1 + .6, at.d2 - .1, GRN], ['dike', 'ลงทุนกันน้ำเพิ่ม', at.d2 + 2.4, at.d3 - .1, ORG], ['gb', 'ยาย', at.d3 + .3, C.e - .1, YEL], ['flag', 'ได้ที่ดินแล้ว', at.e0 + .4, at.e1 - .1, TEA], ['line', 'เส้นแรกคืออะไร?', at.e1 + 2.0, end.e1 + .3, RED]],
  extraCss: `.note{position:absolute;left:506px;top:236px;opacity:0}.note span{display:inline-block;background:rgba(255,255,255,.94);font-size:28px;font-weight:700;padding:6px 18px 10px;border-radius:30px;white-space:nowrap}#disc{top:1590px}`,
  extraHtml: notes.map(([i, t]) => `<div class="note" id="${i}"><span>${t}</span></div>`).join('\n'),
  extraJs: notes.map(([i, , a, b]) => `tl.fromTo("#${i}",{y:18,opacity:0},{y:0,opacity:1,duration:.3},${T(a)});tl.to("#${i}",{opacity:0,duration:.2},${T(b)});`).join('\n'),
  next: { ep: 'EP16', q: 'ก่อนวาดห้อง<br>ต้องวาดเส้นอะไรก่อน?', t: end.e1 + .4 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [['bird', .3], ...many(2, i => ['coin', at.a0 + 1.7 + i * .25]), ['shimmer', at.a1 + 2.5], ['steps', at.b0 + 1.2, 1.8], ['low', at.b1 + 1.1], ['down', at.b2 + .8], ['whoosh', at.b2 + 2.8], ['pop', at.b3 + .2], ['stamp', at.b3 + 1.9], ['engine', at.c0 + .8, 2.2], ['engine', at.c1 + .4, 1.4], ['stamp', at.c1 + 1.7], ['low', at.c1 + 2.8], ...many(3, i => ['thud', at.c2 + 1.0 + i * .2, .4]), ['chime', at.c2 + 3.1], ['cricket', at.c3, 2.6], ['roll', at.c4 + 1.2, 2.2], ['roll', at.c5 + 1.0, 1.6], ['thud', at.c5 + .3, .6], ['pop', at.c6 + 1.4], ['shimmer', at.c6 + 3.0], ['stamp', at.c7 + 1.3],
    ['engine', at.d0 + 3.2, 2.2], ['thud', at.d1 + .2, .7], ['chime', at.d1 + .8], ...many(5, i => ['thud', at.d2 + 1.2 + i * .2, .35]), ['coin', at.d2 + 3.1], ['whoosh', at.d3 + .2], ['steps', at.e0 + .4, 1.2], ['pop', at.e1 + .2], ...many(8, i => ['dot', at.e1 + 1.2 + i * .22, i % 6]), ['low', at.e1 + 3.7]] },
});
