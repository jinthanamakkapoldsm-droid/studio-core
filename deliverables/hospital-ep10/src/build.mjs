// EP10 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C } = timing, many = (n, f) => [...Array(n)].map((_, i) => f(i)), T = x => +x.toFixed(3);
const RED = '#C4490E', GREY = '#8896A0', ORG = '#C97A2B', YEL = '#E0A400', BLU = '#2B6FC4', PUR = '#8A63D2', TEA = '#24949B', GRN = '#3FA35B', EMG = '#D9574A';
const notes = [['n0', 'เหตุการณ์สมมติ', at.a2 + .1, C.g - .2]];
buildEpisode({
  ep: 'EP10', id: 'hospital-ep10', lines: LINES, timing,
  checklist: { from: at.b0 - .1, to: C.g - .1, items: [['ฉุกเฉิน', end.b2 + .4], ['เอกซเรย์', end.c1 + .6], ['ผ่าตัด', end.e0], ['ไอซียู', end.e3 + .3]] },
  labels: [['van', 'ยังไม่ถึง', at.a0 + .5, end.a0 + .1, ORG], ['er', 'เริ่มทำงานแล้ว', at.a0 + 1.8, at.a1 - .1, TEA], ['call', 'แจ้งอาการมาก่อน', at.a1 + 1.0, at.a2 - .1, YEL], ['van', 'รถล้ม เสียเลือดมาก', at.a2 + 1.4, at.a3 - .2, RED], ['team', 'ทีม', at.a3 + .8, C.b - .1, TEA], ['bedr', 'เตียง', at.a3 + 1.5, C.b - .1, BLU], ['blood', 'เลือด', at.a3 + 2.2, C.b - .1, EMG],
    ['straight', 'ตรงเข้าห้อง', at.b0 + 1.6, at.b1 - .1, RED], ['inside', 'ทำพร้อมกัน', at.b1 + .7, at.b2 - .1, ORG], ['air', 'การหายใจ', at.b2 + .3, C.c - .1, BLU], ['stop', 'ห้ามเลือด', at.b2 + 1.6, C.c - .1, RED], ['draw', 'เจาะเลือด', at.b2 + 2.7, C.c - .1, PUR],
    ['inside', 'มองไม่เห็น', at.c0 + 1.3, at.c1 + .3, RED], ['xray', 'ห้องเอกซเรย์ อยู่ติดกัน', at.c1 + 1.5, C.d - .1, BLU], ['film', 'ต้องผ่าตัดด่วน', at.d0 + .7, at.d1 + .2, RED], ['lift', 'ลิฟต์เตียง', at.d1 + 1.0, end.d1 + .4, EMG], ['vlift', 'ลิฟต์คนเยี่ยม', at.d1 + 2.1, end.d1 + .9, GREY], ['or2', 'ห้องผ่าตัด', at.d1 + 4.0, end.e0 + .1, TEA],
    ['icu', 'ไอซียู', at.e1 + .8, at.e2 - .1, PUR], ['vent', 'เครื่องช่วยหายใจ', at.e2 + .8, at.e2 + 2.2, BLU], ['nur', 'เฝ้าดู 24 ชั่วโมง', at.e2 + 2.3, at.e3 - .1, TEA], ['mon', 'เปลี่ยนได้ในไม่กี่นาที', at.e3 + .8, C.f - .1, RED],
    ['r0', 'ฉุกเฉิน', at.f1 + .1, at.f3 + .1, EMG], ['r1', 'เอกซเรย์', at.f1 + 1.1, at.f3 + .1, BLU], ['r2', 'ห้องผ่าตัด', at.f1 + 2.1, at.f3 + .1, TEA], ['r3', 'ไอซียู', at.f1 + 3.1, at.f3 + .1, PUR], ['mid', 'อยู่ไกลกัน เสียเวลา', at.f3 + 1.2, at.f4 + .3, RED], ['mid', 'คิดเส้นทางตั้งแต่แรก', at.f4 + 1.6, C.g - .1, GRN],
    ['him', 'อาการดีขึ้น', at.g0 + .5, at.g1 - .1, GRN], ['ward', 'ห้องพักทั่วไป', at.g0 + 1.5, at.g1 - .1, TEA], ['empty', 'เตียงว่าง', at.g1 + .6, end.g1 + .8, YEL]],
  extraCss: `.note{position:absolute;left:506px;top:236px;opacity:0}.note span{display:inline-block;background:rgba(255,255,255,.94);font-size:28px;font-weight:700;padding:6px 18px 10px;border-radius:30px;white-space:nowrap}#disc{top:1590px}`,
  extraHtml: notes.map(([i, t]) => `<div class="note" id="${i}"><span>${t}</span></div>`).join('\n'),
  extraJs: notes.map(([i, , a, b]) => `tl.fromTo("#${i}",{y:18,opacity:0},{y:0,opacity:1,duration:.3},${T(a)});tl.to("#${i}",{opacity:0,duration:.2},${T(b)});`).join('\n'),
  next: { ep: 'EP11', q: 'ถ้าต้องนอนโรงพยาบาล<br>ต้องผ่านอะไร?', t: end.g1 + .9 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [['engine', .1, 2.6], ['steps', at.a0 + 1.7, 1.4], ...many(8, i => ['dot', at.a1 + .4 + i * .14, i % 6]), ['low', at.a2 + 1.2], ['steps', at.a3 + .3, 1], ['roll', at.a3 + 1.1, .7], ...many(3, i => ['pop', at.a3 + 2.1 + i * .12]), ['roll', C.b, 1.3], ['roll', at.b0 + 1.5, 1.7], ['steps', at.b1, .8], ...many(3, i => ['pop', at.b2 + .2 + i * 1.3]), ['low', at.c0 + 1.1], ['whoosh', at.c1 + .5], ['roll', at.c1 + 1.1, 1.8],
    ['stamp', C.d + .9], ['roll', at.d1 + .4, 1.4], ['whoosh', at.d1 + 2.1], ['chime', at.d1 + 4.0], ['roll', at.d1 + 4.2, 1.4], ['low', at.e0 + 1.0], ['roll', at.e1, 1.8], ['air', at.e2 + .5, 2.4], ...many(4, i => ['tick', at.e2 + 2.6 + i * .5]), ['low', at.e3 + .5], ['steps', at.e3 + .6, 1.4], ...many(4, i => ['thud', at.f1 + .15 + i, .45]), ...many(6, i => ['dot', at.f2 + .3 + i * .22, i]), ['down', at.f3 + .4], ['whoosh', at.f4 + .5], ['chime', at.f4 + 1.7], ['roll', at.g0 - .1, 2], ['pop', at.g1 + .3], ['steps', at.g1 + .4, 1.6]] },
});
