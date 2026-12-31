// EP12 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C } = timing, many = (n, f) => [...Array(n)].map((_, i) => f(i)), T = x => +x.toFixed(3);
const RED = '#C4490E', GREY = '#8896A0', ORG = '#C97A2B', YEL = '#E0A400', BLU = '#2B6FC4', PUR = '#8A63D2', TEA = '#24949B', GRN = '#3FA35B', EMG = '#D9574A';
const notes = [['n0', 'หมอเป็นคนประเมินว่าใครทำได้', at.a2 + .1, C.c - .2]];
buildEpisode({
  ep: 'EP12', id: 'hospital-ep12', lines: LINES, timing,
  checklist: { from: at.b0 - .1, to: C.f - .1, items: [['หมอประเมิน', end.b2 + .3], ['เตรียมตัว', end.c2], ['พักฟื้น', end.d3], ['มีคนพากลับ', end.d5]] },
  labels: [['uncle', 'ลุง มาเช้า', at.a0 + .3, at.a0 + 2.2, ORG], ['uncle', 'เย็นกลับบ้าน', at.a0 + 2.5, at.a1 - .1, GRN], ['gran', 'ยายต้องนอนค้าง', at.a1 + .8, at.a2 - .1, YEL], ['doc', 'ประเมินแล้ว เสี่ยงน้อย', at.a2 + 2.0, at.a3 - .1, GRN], ['day', 'ผ่าตัดวันเดียวกลับ', at.a3 + 1.2, C.b - .1, TEA],
    ['g0', 'โรคอะไร', at.b1 + 1.2, at.b1 + 2.35, BLU], ['g1', 'ร่างกายพร้อมไหม', at.b1 + 2.4, at.b2 - .1, ORG], ['g2', 'มีคนดูแลที่บ้าน', at.b2 + .9, C.c - .1, TEA],
    ['before', 'ก่อนวันผ่าตัด', at.c0 + 1.3, at.c1 - .1, YEL], ['clock', 'งดอาหารกี่โมง', at.c1 + 1.7, at.c2 - .1, TEA], ['plate', 'กินมาแล้ว', at.c2 + 1.0, C.d - .1, RED], ['move', 'เลื่อนผ่าตัด', at.c2 + 2.5, C.d - .1, RED],
    ['r0', 'เตรียมตัว', at.d0 + 1.0, at.d1 - .1, BLU], ['notyet', 'ยังกลับไม่ได้', at.d1 + 1.4, at.d2 - .1, RED], ['r2', 'ห้องพักฟื้น', at.d2 + .8, at.d3 - .1, TEA], ['ob', 'ตื่นดี ปวดไม่มาก เดินไหว', at.d3 + 1.0, at.d4 - .1, GRN], ['stay', 'อาจต้องนอนค้าง', at.d4 + 1.4, at.d5 - .1, PUR], ['son', 'มีคนพากลับ', at.d5 + 1.3, at.d6 - .1, BLU], ['paper', 'อาการที่ต้องรีบกลับมา', at.d6 + 1.0, C.e - .1, RED],
    ['r0', 'เตรียมตัว', at.e0 + 1.2, at.e1 - .1, BLU], ['r1', 'ผ่าตัด', at.e0 + 3.0, at.e1 - .1, ORG], ['r2', 'พักฟื้น', at.e0 + 4.0, at.e1 - .1, TEA], ['home', 'ลุงนอนบ้าน', at.e1 + .4, C.f - .1, GRN], ['free', 'เตียงว่างให้คนที่ต้องใช้', at.e1 + 2.4, C.f - .1, YEL], ['hard', 'โรคยากกว่านี้', at.f0 + .9, at.f1 - .1, RED], ['cant', 'ที่นี่รักษาไม่ได้', at.f1 + .9, end.f1 + .8, RED]],
  extraCss: `.note{position:absolute;left:506px;top:236px;opacity:0}.note span{display:inline-block;background:rgba(255,255,255,.94);font-size:28px;font-weight:700;padding:6px 18px 10px;border-radius:30px;white-space:nowrap}#disc{top:1590px}`,
  extraHtml: notes.map(([i, t]) => `<div class="note" id="${i}"><span>${t}</span></div>`).join('\n'),
  extraJs: notes.map(([i, , a, b]) => `tl.fromTo("#${i}",{y:18,opacity:0},{y:0,opacity:1,duration:.3},${T(a)});tl.to("#${i}",{opacity:0,duration:.2},${T(b)});`).join('\n'),
  next: { ep: 'EP13', q: 'ถ้าที่นี่รักษาไม่ได้<br>จะเกิดอะไรขึ้น?', t: end.f1 + .9 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [['bird', .3], ['steps', at.a0 + 2.4, 1.6], ['pop', at.a1 + .6], ['stamp', at.a2 + 3.1], ['steps', at.a3 + .5, 1.6], ...many(2, i => ['low', at.b0 + .6 + i * .3]), ['whoosh', at.b1 + 1.5], ['chime', at.b1 + 1.9], ['whoosh', at.b1 + 2.7], ['chime', at.b1 + 3.1], ['whoosh', at.b2 + 1.0], ['chime', at.b2 + 1.4], ...many(4, i => ['pop', at.c0 + 1.3 + i * .22]), ...many(5, i => ['tick', at.c1 + 1.8 + i * .34]), ['low', at.c2 + 1.4], ['stamp', at.c2 + 2.4],
    ['steps', at.d0 + .1, 1.6], ['roll', at.d1 - 1.2, 1.1], ['low', at.d1 + 1.6], ['roll', at.d2 + .1, 1.4], ['pop', at.d3 + .7], ['pop', at.d3 + 2.2], ['pop', at.d3 + 3.4], ...many(5, i => ['dot', at.d4 + .6 + i * .18, i]), ['engine', at.d5 + .3, 1.2], ['low', at.d5 + 2.9], ['stamp', at.d6 + .5], ...many(9, i => ['dot', at.e0 + 1.0 + i * .4, i % 6]), ['shimmer', at.e1 + .1], ['steps', at.e1 + 1.8, 1.6], ['chime', at.e1 + 3.4], ['roll', at.f0 + .1, 1.6], ['engine', at.f0 + .4, 1.8], ['low', at.f1 + .8]] },
});
