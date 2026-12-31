// EP11 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C } = timing, many = (n, f) => [...Array(n)].map((_, i) => f(i)), T = x => +x.toFixed(3);
const RED = '#C4490E', GREY = '#8896A0', ORG = '#C97A2B', YEL = '#E0A400', BLU = '#2B6FC4', PUR = '#8A63D2', TEA = '#24949B', GRN = '#3FA35B', EMG = '#D9574A';
const notes = [['n0', 'แต่ละโรงพยาบาลจัดหอผู้ป่วยต่างกันได้', at.a3 + .4, C.b - .2]];
buildEpisode({
  ep: 'EP11', id: 'hospital-ep11', lines: LINES, timing,
  checklist: { from: at.a4 + .2, to: C.e - .1, items: [['หอที่ใช่', end.a4], ['ใช่ตัวจริง', end.b1], ['เรียกพยาบาล', end.c3], ['กลับบ้าน', end.d2]] },
  labels: [['gran', 'ยาย ผ่าเข่า', at.a0 + .5, at.a1 - .1, YEL], ['empty', 'เตียงว่าง', at.a1 + .4, at.a1 + 2.0, TEA], ['notbed', 'ไม่ใช่เตียงนี้', at.a1 + 2.1, at.a2 - .1, RED], ['ward', 'แต่ละโรคดูแลต่างกัน', at.a2 + .6, at.a3 - .1, ORG], ['ward', 'หอผู้ป่วย', at.a3 + 2.8, at.a4 - .1, TEA], ['knee', 'หอหลังผ่าตัด', at.a4 + 1.6, at.a5 - .1, TEA], ['z0', 'เด็ก', at.a5 + .4, C.b - .1, YEL], ['z2', 'แยกคนติดเชื้อ', at.a5 + 1.2, C.b - .1, PUR],
    ['band', 'สายรัดข้อมือ มีชื่อยาย', at.b0 + 1.5, at.b1 - .1, YEL], ['pill', 'ก่อนให้ยา', at.b1 + .8, at.b2 - .1, ORG], ['door', 'ก่อนผ่าตัด', at.b1 + 1.9, at.b2 - .1, TEA], ['allergy', 'แพ้ยาอะไร', at.b2 + 1.2, C.c - .1, RED], ['using', 'กินยาอะไรอยู่', at.b2 + 2.4, C.c - .1, BLU],
    ['btn', 'ปุ่มเรียกพยาบาล', at.c0 + 1.3, at.c1 - .1, RED], ['toilet', 'อย่าลุกไปคนเดียว', at.c1 + 1.5, at.c2 - .1, BLU], ['days', 'อาจนอนนานขึ้น', at.c2 + 1.6, at.c3 - .1, RED], ['station', 'โต๊ะพยาบาล', at.c4 + .3, C.d - .1, TEA],
    ['walk', 'หัดเดิน', at.d0 + 1.2, at.d1 - .1, GRN], ['care', 'ใครดูแล', at.d2 + .2, at.d3 - .1, TEA], ['pbox', 'กินยายังไง', at.d2 + 1.5, at.d3 - .1, ORG], ['steps', 'มีบันไดไหม', at.d2 + 2.6, at.d3 - .1, RED], ['bedg', 'ต้องทำความสะอาดก่อน', at.d3 + 2.7, at.d4 - .1, PUR], ['queue', 'คนต่อไปรออยู่', at.d4 + 1.3, C.e - .1, ORG],
    ['uncle', 'ลุงข้างบ้าน', at.e0 + .5, at.e1 - .1, ORG], ['clock', 'วันเดียว', at.e1 + .6, end.e1 + .8, TEA]],
  extraCss: `.note{position:absolute;left:506px;top:236px;opacity:0}.note span{display:inline-block;background:rgba(255,255,255,.94);font-size:28px;font-weight:700;padding:6px 18px 10px;border-radius:30px;white-space:nowrap}#disc{top:1590px}`,
  extraHtml: notes.map(([i, t]) => `<div class="note" id="${i}"><span>${t}</span></div>`).join('\n'),
  extraJs: notes.map(([i, , a, b]) => `tl.fromTo("#${i}",{y:18,opacity:0},{y:0,opacity:1,duration:.3},${T(a)});tl.to("#${i}",{opacity:0,duration:.2},${T(b)});`).join('\n'),
  next: { ep: 'EP12', q: 'ผ่าตัดเสร็จ<br>กลับบ้านวันเดียว ได้ยังไง?', t: end.e1 + .9 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [['steps', .3, 1.2], ...many(2, i => ['pop', at.a1 + 1.9 + i * .2]), ['low', at.a2 + .4], ...many(3, i => ['thud', at.a3 + .9 + i * .25, .5]), ['steps', at.a4 + .5, 1.6], ['chime', at.a4 + 2.6], ...many(2, i => ['pop', at.a5 + .3 + i * .8]), ['whoosh', C.b], ['stamp', at.b0 + 1.4], ['pop', at.b1 + 1.0], ['chime', at.b1 + 2.6], ...many(2, i => ['tick', at.b2 + 1.0 + i * 1.1]),
    ['alarm', at.c0 + 1.3, .7], ['low', at.c1 + 1.4], ...many(7, i => ['dot', at.c2 + 1.4 + i * .13, i % 6]), ['steps', at.c3 + 1.2, 1.6], ...many(6, i => ['dot', at.c4 + 1.4 + i * .2, i]), ['steps', at.d0 + .8, 1.6], ['whoosh', at.d1 - .1], ['pop', at.d2 + .2], ['pop', at.d2 + 1.4], ['low', at.d2 + 2.5], ['steps', at.d3 + .3, 1], ['shimmer', at.d3 + 2.6], ['steps', at.d4 + .1, 1.2], ['steps', at.e0 + .6, 2], ['bird', at.e0 + .2], ['chime', at.e1 + .4]] },
});
