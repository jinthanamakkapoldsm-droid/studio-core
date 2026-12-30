// EP09 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C } = timing, many = (n, f) => [...Array(n)].map((_, i) => f(i)), T = x => +x.toFixed(3);
const RED = '#C4490E', GREY = '#8896A0', ORG = '#C97A2B', YEL = '#E0A400', BLU = '#2B6FC4', PUR = '#8A63D2', TEA = '#24949B', GRN = '#3FA35B', EMG = '#D9574A';
const notes = [['n0', 'ลำดับต่างกันได้แต่ละโรงพยาบาล', at.b0 + .1, C.e - .2]];
const COL = ['#2B6FC4', '#24949B', '#1C8C93', '#8A63D2', '#E0A400', '#D9574A'];
buildEpisode({
  ep: 'EP09', id: 'hospital-ep09', lines: LINES, timing,
  checklist: { from: at.b0 - .1, to: at.d3 - .1, items: [['1', end.b0], ['2', end.b1], ['3', end.b3], ['4', end.c1], ['5', end.d0], ['6', end.d1]] },
  labels: [['m2', 'ตรวจไม่กี่นาที', at.a0 + .5, at.a0 + 2.2, TEA], ['clock', 'เกือบทั้งเช้า', at.a0 + 3.2, at.a1 - .1, RED], ['gran', 'ตามยายไป', at.a1 + .7, C.b - .1, YEL],
    ['n0', '1 ลงทะเบียน', at.b0 + .9, at.b0 + 2.6, COL[0]], ['n0', 'ยายคือใคร ใช้สิทธิอะไร', at.b0 + 2.7, at.b1 - .1, COL[0]], ['n1', '2 พยาบาล', at.b1 + .9, at.b1 + 1.9, COL[1]], ['bp', 'วัดความดัน', at.b1 + 1.9, end.b1 + .3, COL[1]], ['n1', 'รู้เรื่องก่อนตรวจ', at.b2 + .4, at.b3 - .1, COL[1]], ['n2', '3 พบหมอ', at.b3 + .9, C.c - .1, COL[2]],
    ['n2', 'ยังตอบไม่ได้', at.c0 + .4, at.c0 + 1.9, GREY], ['n2', 'ขอดูเลือดกับภาพเข่า', at.c0 + 2, at.c1 - .1, PUR], ['blood', '4 เจาะเลือด', at.c1 + 1.7, at.c2 - .1, COL[3]], ['ray', 'เอกซเรย์', at.c1 + 2.4, at.c2 - .1, COL[3]], ['wait', 'รอผล', at.c2 + .6, at.c3 + .3, ORG], ['back', 'กลับมาหาหมอ', at.c3 + 1.4, C.d - .2, RED],
    ['n4', '5 จ่ายเงิน', at.d0 + .9, at.d1 - .1, COL[4]], ['n5', '6 รับยา', at.d1 + .8, at.d1 + 1.9, COL[5]], ['n5', 'เภสัชกรอธิบาย', at.d1 + 2, at.d2 - .1, COL[5]],
    ...many(6, i => ['n' + i, String(i + 1), at.d2 + .3 + i * .12, C.e - .1, COL[i]]), ['back', 'หาหมอ 2 รอบ', at.d2 + 2.8, at.d3 - .1, RED], ['wait2', 'ต้องรอ', at.d3 + 1.0, C.e - .1, ORG],
    ['far', 'คนละชั้น', at.e0 + .9, at.e1 - .1, RED], ['knee', 'เข่าไม่ดี', at.e0 + 2.3, at.e1 - .1, YEL], ['near', 'วางใกล้กัน', at.e1 + 1.9, at.e2 - .2, GRN], ['wait2', 'ที่นั่งพอ', at.e2 + .5, at.e2 + 1.7, TEA], ['screen', 'เห็นคิวตัวเอง', at.e2 + 1.8, at.e3 - .2, YEL], ['blood', 'เจาะเลือดก่อนวันนัด', at.e3 + 2.4, at.e4 - .1, PUR], ['res', 'ผลมารอแล้ว', at.e4 + 1.1, at.e4 + 2, GRN], ['m2', 'รอบเดียว', at.e4 + 2.1, C.f - .1, GRN],
    ['gran', 'เหนื่อยน้อยลง', at.f0 + 1.4, at.f1 - .1, GRN], ['amb', 'รถพยาบาล', at.f2 + 1.8, end.f2 + .8, EMG]],
  extraCss: `.note{position:absolute;left:506px;top:236px;opacity:0}.note span{display:inline-block;background:rgba(255,255,255,.94);font-size:28px;font-weight:700;padding:6px 18px 10px;border-radius:30px;white-space:nowrap}#disc{top:1590px}`,
  extraHtml: notes.map(([i, t]) => `<div class="note" id="${i}"><span>${t}</span></div>`).join('\n'),
  extraJs: notes.map(([i, , a, b]) => `tl.fromTo("#${i}",{y:18,opacity:0},{y:0,opacity:1,duration:.3},${T(a)});tl.to("#${i}",{opacity:0,duration:.2},${T(b)});`).join('\n'),
  next: { ep: 'EP10', q: 'ถ้ามา<br>ด้วยรถพยาบาลล่ะ?', t: end.f2 + .9 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [['bird', .2], ['steps', at.a0 + 1.5, .9], ...many(6, i => ['tick', at.a0 + 2 + i * .35]), ['steps', at.a1, 1.4], ['steps', C.b, 1.2], ['chime', at.b0 + 1.1], ['steps', at.b1 - .3, 1.2], ['air', at.b1 + 1.9, 1], ['steps', at.b3 - .2, 1.1], ['chime', at.b3 + 1.0], ['low', at.c0 + .5], ['steps', at.c1 - .1, 1.7], ['pop', at.c1 + 1.8], ['whoosh', at.c1 + 2.4], ...many(3, i => ['tick', at.c2 + .8 + i * .4]), ['steps', at.c3 + .4, 1.9],
    ['steps', at.d0 - .2, 1.4], ['coin', at.d0 + 1.2], ['coin', at.d0 + 1.35], ['steps', at.d1 - .2, 1.1], ['pop', at.d1 + 1.1], ...many(6, i => ['dot', at.d2 + .3 + i * .12, i]), ['low', at.d2 + 2.6], ...many(4, i => ['tick', at.d3 + .9 + i * .4]), ...many(6, i => ['dot', C.e + .4 + i * .4, 5 - i]), ['whoosh', at.e1 + .5], ['chime', at.e1 + 1.8], ['pop', at.e2 + 1.2], ['chime', at.e2 + 1.7], ['steps', at.e3, 1.1], ['whoosh', at.e4 + .1], ['chime', at.e4 + 2.1], ['steps', C.f + .1, 2.2], ['roll', at.f2 + .2, 2]] },
});
