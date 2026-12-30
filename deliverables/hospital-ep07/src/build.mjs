// EP07 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C } = timing, many = (n, f) => [...Array(n)].map((_, i) => f(i)), T = x => +x.toFixed(3);
const RED = '#C4490E', GREY = '#8896A0', ORG = '#C97A2B', YEL = '#E0A400', BLU = '#2B6FC4', PUR = '#8A63D2', TEA = '#24949B', GRN = '#3FA35B', EMG = '#D9574A';
buildEpisode({
  ep: 'EP07', id: 'hospital-ep07', lines: LINES, timing,
  checklist: { from: at.b0 - .1, to: at.f0 - .2, items: [['มีนัด', end.b1 + .5], ['ไม่ได้นัด', end.b4 + .4], ['ฉุกเฉิน', end.c3 + .5], ['ส่งต่อ', end.d2 + .5]] },
  labels: [['crowd', '4 คน', at.a0 + 2.0, end.a0 + 1.0, ORG], ['door1', 'ประตูเดียว?', at.a1 + 1.0, at.a2 - .1, RED], ['crowd', 'รอได้ไม่เท่ากัน', at.a2 + .8, C.b - .1, ORG],
    ['gran', '1 ยาย มีนัด', at.b0 + .9, at.b1 - .1, YEL], ['chart', 'ประวัติ', at.b1 + 1.5, end.b1 + .2, BLU], ['docw', 'หมอรออยู่แล้ว', end.b1 + .2, at.b2 - .1, TEA], ['door1', '2 เป็นไข้ ไม่ได้นัด', at.b2 + .8, at.b3 - .1, BLU], ['ask', 'ถามอาการก่อน', at.b3 + 1.5, at.b3 + 2.9, YEL], ['dep', 'แผนกไหน?', at.b3 + 2.9, end.b3 + 1.1, PUR], ['door1', 'ประตูหน้า', at.b4 + 2.1, C.c - .1, TEA],
    ['amb', '3 รถพยาบาล', at.c0 + .6, end.c0 + .6, EMG], ['pat', 'รอไม่ได้', at.c1 + .4, at.c2 - .1, RED], ['er', 'ประตูฉุกเฉิน', at.c2 + .5, end.c2 + .8, EMG], ['block', 'ห้ามขวาง', at.c3 + .7, end.c3 + .3, RED],
    ['hosA', 'โรงพยาบาลเดิม', at.d0 + .9, end.d0 + .5, BLU], ['call', 'คุยกันก่อน', at.d1 + .7, at.d1 + 2, YEL], ['ready', 'หมอและเตียงพร้อม', at.d1 + 2.3, at.d2 - .1, TEA], ['bad', 'อาการหนัก', at.d2 + .5, at.d2 + 2.2, EMG], ['ok', 'อาการคงที่', at.d2 + 2.4, C.e - .1, TEA],
    ['gblock', 'ประตูเดียว', at.e0 + .2, at.e0 + 2.0, YEL], ['bblock', 'รอไม่ได้', at.e0 + 2.3, at.e1 - .2, RED], ['k0', 'มีนัด', at.e1 + .7, at.e2 - .2, YEL], ['k1', 'ไม่ได้นัด', at.e1 + 1.2, at.e2 - .2, BLU], ['k2', 'ฉุกเฉิน', at.e1 + 1.7, at.e2 - .2, EMG], ['k3', 'ส่งต่อ', at.e1 + 2.2, at.e2 - .2, TEA], ['door1', 'ประตูหน้า', at.e2 + 1.2, C.f - .1, TEA], ['er', 'ประตูฉุกเฉิน', at.e2 + 1.5, C.f - .1, EMG], ['park', 'ที่จอดรถ', at.e2 + 3.4, C.f - .1, GREY],
    ['five', 'มาพร้อมกัน', at.f0 + 1.9, at.f1 - .1, ORG], ['five', 'ใครก่อน?', at.f1 + .1, end.f1 + .8, RED]],
  extraCss: '#disc{top:1590px}',
  next: { ep: 'EP08', q: 'ถ้ามาพร้อมกัน<br>ใครได้ตรวจก่อน?', t: end.f1 + .9 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [['bird', .3], ['steps', at.a0 + .3, 1.8], ['roll', at.a0 + 1.2, 1.6], ['low', at.a1 + .8], ['steps', C.b + .2, 2], ['pop', at.b1 + 1.4], ['steps', at.b2, 2], ...many(3, i => ['dot', at.b3 + 1.5 + i * .3, 2 + i]), ['chime', at.b4 + 1.2],
    ['roll', at.c0 - .1, 1.9], ['roll', at.c2 + .4, 1.8], ['whoosh', at.c2 + .1], ['thud', at.c3 + .5, .6], ['roll', at.c3 + 1.5, 1], ['roll', at.d0, 1.2], ...many(7, i => ['dot', at.d1 + .3 + i * .12, i]), ['roll', at.d1 + 1.6, 1.8], ['chime', at.d1 + 2.5], ['roll', at.d2 + .9, 1.2], ['roll', at.d2 + 2.8, 1.4],
    ['roll', at.e0, 2], ['thud', at.e0 + 2.3, .5], ...many(8, i => ['pop', at.e1 + .5 + i * .25]), ['chime', at.e2 + 1.1], ...many(4, i => ['thud', at.e2 + 1.95 + i * .14, .35]), ['steps', at.f0 + .3, 2], ['low', at.f1 - .1]] },
});
