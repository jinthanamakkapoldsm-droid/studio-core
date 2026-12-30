// EP04 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode, COLOR as K } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C } = timing, T = x => +x.toFixed(3), many = (n, f) => [...Array(n)].map((_, i) => f(i));
const GOLD = '#E0A400', ROOM = '#2B6FC4', MED = '#FF8A3D', TREAT = '#24949B', LAB = '#8A63D2', SSO = '#3FA35B', GREY = '#8896A0';
const notes = [['n0', 'จำนวนครั้ง: ทั้งประเทศ ปี 2564', at.a0 + .8, at.a2 - .1], ['n1', 'รายได้: ตัวอย่างหนึ่งเครือ ปี 2568', at.a2 + .2, at.a3 - .1], ['n2', 'รายได้: ตัวอย่างหนึ่งเครือ ปี 2568', at.c4 + .2, C.d - .2], ['n3', 'รายงานอุตสาหกรรมปี 2563 ปัดเศษ', at.d1 + .3, end.d4 + .4], ['n4', 'สัดส่วนสมมติ วาดให้เห็นภาพ', at.e2 + .2, end.e2 + .5], ['n5', 'จำนวนเหรียญวาดให้เห็นภาพ', at.f0 + .4, end.f3 + .2]];
buildEpisode({
  ep: 'EP04', id: 'hospital-ep04', lines: LINES, timing,
  checklist: { from: at.b0 - .1, to: C.f - .2, items: [['ใครมา', end.c4 + .4], ['จ่ายค่าอะไร', end.d4 + .3], ['ใครจ่าย', end.e2 + .2]] },
  labels: [['hundred', '100 ครั้ง', at.a0 + 1.5, at.a1 + .6], ['beds', 'นอนค้าง ~4 ครั้ง', at.a1 + 1.9, at.a2 + .3, K.teal], ['outpile', 'ไม่นอนค้าง', at.a2 + 1.2, end.a2 + .8, GOLD], ['inpile', 'นอนค้าง ~ครึ่งหนึ่ง', at.a2 + 2.4, end.a2 + .8, GOLD],
    ['opd', 'คนไข้นอก', at.b1 + .7, at.b2 - .1], ['doc', 'ค่าหมอ', at.b2 + .3, end.b2 + .4, ROOM], ['test', 'ค่าตรวจ', at.b2 + 1.3, end.b2 + .4, LAB], ['med', 'ค่ายา', at.b2 + 2.1, end.b2 + .4, MED], ['coins', 'ใบเล็ก แต่มาทั้งวัน', at.b3 + 1.9, C.c - .2, GOLD],
    ['ipd', 'คนไข้ใน', at.c1 + .9, at.c2 - .1], ['oper', 'ห้องผ่าตัด', at.c2 + .9, end.c2 + .3, TREAT], ['team', 'ทีมหมอ', at.c2 + 2.1, at.c2 + 3.7], ['nurse', 'พยาบาล', at.c2 + 2.95, at.c2 + 4.3, '#D9574A'], ['wmed', 'ยา', at.c2 + 4.0, end.c2 + .3, MED], ['wbed', 'เตียง', at.c2 + 4.6, end.c2 + .3, ROOM],
    ['small', 'วันตรวจ', at.c3 + .7, end.c3 + .7, GOLD], ['big', 'วันผ่าตัด', at.c3 + 1.0, end.c3 + .7, GOLD], ['outpile', 'คนมาก บิลเล็ก', at.c4 + .9, C.d - .2, GOLD], ['inpile', 'คนน้อย บิลใหญ่', at.c4 + 2.0, C.d - .2, GOLD],
    ['ten', 'รายได้ = 10 ส่วน', at.d1 + .2, at.d1 + 1.9, GOLD], ['room', 'ห้อง ไม่ถึง 1', at.d1 + 2.5, end.d3 + .7, ROOM], ['meds', 'ยา ~3.5', at.d2 + 1.6, end.d3 + .7, MED], ['treat', 'รักษา ~2', at.d3 + 1.1, end.d3 + .7, TREAT], ['lab', 'แล็บ 1+', at.d3 + 2.7, end.d3 + .7, LAB], ['rest', 'อื่นๆ', at.d3 + 3.2, end.d3 + .7, GOLD],
    ['self', 'จ่ายเอง', at.e1 + .1, end.e1 + .7, GOLD], ['ins', 'ประกัน', at.e1 + 1.25, end.e1 + .7, ROOM], ['sso', 'ประกันสังคม', at.e1 + 2.7, end.e1 + .7, SSO], ['here', 'คนแถวนี้จ่ายแบบไหน?', at.e2 + 4.4, C.f - .2, GREY],
    ['income', 'รายได้', at.f0 + .7, end.f0 + .4, GOLD], ['fmed', 'ยา', at.f1 + 1.2, end.f1 + .8, MED], ['fppl', 'คน', at.f1 + 2.6, end.f1 + .8], ['fpow', 'ไฟ', at.f1 + 3.6, end.f1 + .8, GOLD], ['debt', 'เงินสร้างตึก', at.f2 + .8, end.f3 + .3, GREY], ['keep', 'เหลือ', at.f2 + 1.9, end.f3 + .3, GOLD]],
  extraCss: `.note{position:absolute;left:506px;top:236px;opacity:0}.note span{display:inline-block;background:rgba(255,255,255,.94);font-size:28px;font-weight:700;padding:6px 18px 10px;border-radius:30px;white-space:nowrap}#disc{top:1590px}`,
  extraHtml: notes.map(([i, t]) => `<div class="note" id="${i}"><span>${t}</span></div>`).join('\n'),
  extraJs: notes.map(([i, , a, b]) => `tl.fromTo("#${i}",{y:18,opacity:0},{y:0,opacity:1,duration:.3},${T(a)});tl.to("#${i}",{opacity:0,duration:.2},${T(b)});`).join('\n'),
  next: { ep: 'EP05', q: 'ต้องใช้กี่ปี<br>ถึงจะคืนทุน?', t: end.f3 + .5 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [['roll', at.a0, 1.6], ...many(4, i => ['pop', at.a1 + 1.0 + i * .12]), ...many(10, i => ['coin', at.a2 + .6 + i * .07]), ...many(10, i => ['coin', at.a2 + 1.6 + i * .09]), ['steps', at.a3 - .3, .9], ['steps', C.b + .1, 1.2], ['steps', at.b0 + 1.8, 1.0], ...[.4, 1.3, 2.1].map(x => ['dot', at.b2 + x, 2]), ...many(10, i => ['coin', at.b3 + .8 + i * .3]),
    ['steps', C.c + .1, 1], ['low', at.c0 + 1.5], ...[.6, 1.9, 2.75, 3.75, 4.5].map(x => ['thud', at.c2 + x, .45]), ['whoosh', at.c3 + .2], ...many(12, i => ['coin', at.c4 + .5 + i * .08]), ...many(4, i => ['thud', at.c4 + 1.5 + i * .16, .5]), ...many(10, i => ['coin', C.d + .4 + i * .12]),
    ...many(3, i => ['coin', at.d1 + 2.5 + i * .1]), ...many(14, i => ['coin', at.d2 + 1.1 + i * .07]), ...many(8, i => ['coin', at.d3 + .9 + i * .07]), ...many(6, i => ['coin', at.d3 + 2.6 + i * .07]), ['shimmer', at.d4 + 1.6], ['bird', C.e + .4], ...[.1, 1.25, 2.7].flatMap(x => many(7, i => ['coin', at.e1 + x + .8 + i * .3])), ...many(8, i => ['coin', at.e2 + .5 + i * .13]), ...many(7, i => ['pop', at.e2 + 4.0 + i * .12]),
    ...many(10, i => ['coin', C.f + .4 + i * .1]), ...[1.1, 2.6, 3.6].flatMap(x => many(6, i => ['coin', at.f1 + x + .5 + i * .06])), ...many(6, i => ['thud', at.f2 + .2 + i * .1, .3]), ['coin', at.f2 + 1.7]] },
});
