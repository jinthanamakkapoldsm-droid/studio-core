// EP06 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C } = timing, many = (n, f) => [...Array(n)].map((_, i) => f(i)), fix = end.d2 + .45;
const OWN = '#7B5CC4', NUR = '#24949B', ARC = '#2B6FC4', ENG = '#E0A400', PLA = '#C45A95', GOV = '#2F4E86', CON = '#C97A2B', SUP = '#3FA35B', RED = '#C4490E', GREY = '#8896A0', WAT = '#4FA3E0';
buildEpisode({
  ep: 'EP06', id: 'hospital-ep06', lines: LINES, timing,
  checklist: { from: at.b0 - .1, to: at.f2 - .2, items: [['บอกความต้องการ', end.b4 + .4], ['ออกแบบ', end.d2 + 1.2], ['สร้าง', end.e3 + .4]] },
  labels: [['solo', 'คนเดียวพอไหม?', at.a0 + 1.9, end.a0 + .3, CON], ['solo', 'ไม่รู้ครบทุกเรื่อง', at.a1 + .8, at.a2 - .1, CON], ['all', 'ทีมใหญ่', at.a2 + 1.9, C.b - .1],
    ['owner', 'เจ้าของโครงการ', at.b0 + .8, at.b1 + .8, OWN], ['cure', 'รักษาอะไร', at.b1 + 1.1, end.b1 + .5], ['money', 'มีเงินเท่าไร', at.b1 + 2.1, end.b1 + .5, ENG], ['q', 'ห้องแบบไหน?', at.b2 + 1.6, at.b3 - .1, GREY], ['doc', 'หมอ', at.b3 + 1.5, at.b4 - .1, GREY], ['nur', 'พยาบาล', at.b3 + 1.7, at.b4 - .1, NUR], ['way', 'เข็นเตียงทางนี้', at.b4 + 1.6, end.b4 + .7, ENG], ['stand', 'ใครยืนตรงไหน', at.b4 + 3.1, end.b4 + .8, RED],
    ['arch', 'สถาปนิก', at.c0 + .9, at.c0 + 2.4, ARC], ['q', 'ห้อง', at.c0 + 2.1, end.c0 + .6, ARC], ['hall', 'ทางเดิน', at.c0 + 2.9, end.c0 + .6, ARC], ['noair', 'ไม่มีลม', at.c1 + .95, end.c1 + .4, GREY], ['nofire', 'ไม่มีไฟ', at.c1 + 1.8, end.c1 + .4, GREY], ['eng', 'วิศวกร', at.c2 + .7, at.c2 + 2.1, ENG], ['col', 'โครงสร้าง', at.c2 + 1.1, at.c2 + 2.9, GREY], ['pow', 'ไฟฟ้า', at.c2 + 2.25, end.c2 + .9, ENG], ['wat', 'น้ำ', at.c2 + 3.15, end.c2 + .9, WAT], ['air', 'ลมสะอาด', at.c2 + 4.2, end.c2 + .9, NUR],
    ['mach', 'เครื่องเอกซเรย์', at.d0 + .5, at.d1 + .1], ['plan', 'คนวางแผนเครื่องมือ', at.d1 + .2, at.d1 + 1.7, PLA], ['size', 'ขนาด', at.d1 + 1.9, end.d1 + .4, RED], ['heavy', 'น้ำหนัก', at.d1 + 2.6, end.d1 + .4, GREY], ['sag', 'พื้นรับไม่ไหว', at.d2 + 1.6, fix, RED], ['narrow', 'ประตูแคบไป', at.d2 + 2.8, fix, RED], ['sag', 'พื้นหนาพอ', fix + .4, C.e - .1, SUP], ['narrow', 'ประตูกว้างพอ', fix + .7, C.e - .1, SUP],
    ['sheet', 'แบบเสร็จ แต่ยังสร้างไม่ได้', at.e0 + .4, at.e1 + .2, GREY], ['gov', 'หน่วยงานรัฐ', at.e1 + .4, at.e1 + 1.7, GOV], ['stamp', 'อนุญาต', at.e1 + 1.8, at.e2 - .2, SUP], ['con', 'ผู้รับเหมา', at.e2 + .9, end.e2 + .8, CON], ['sup', 'ผู้ควบคุมงาน', at.e3 + .8, C.f - .1, SUP],
    ['one', 'แบบชุดเดียวกัน', at.f0 + 2.1, at.f1 - .2, ARC], ['oroom', 'ย้ายห้องผ่าตัด', at.f1 + 1.2, at.f1 + 2.3, RED], ['duct', 'ท่อลม', at.f1 + 2.4, at.f2 - .2, NUR], ['wire', 'สายไฟ', at.f1 + 3.05, at.f2 - .2, ENG], ['door', 'ประตู', at.f1 + 3.65, at.f2 - .2, ARC], ['gap', 'ยังขาดใคร?', at.f2 + 1.5, at.f4 + .1, RED]],
  extraCss: '#disc{top:1590px}',
  next: { ep: 'EP07', q: 'คนไข้ที่เดินเข้ามา<br>มีกี่แบบ?', t: end.f4 + .7 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [['bird', at.a0 + .3], ...many(9, i => ['pop', at.a2 + .3 + i * .17]), ['steps', C.b + .1, 1.1], ['thud', at.b1 + 1.2, .4], ...many(10, i => ['coin', at.b1 + 2.1 + i * .06]), ['steps', at.b3 + .2, 1.6], ['roll', at.b4 + .1, 2.3], ...many(3, i => ['dot', at.b4 + 2.95 + i * .25, 2 + i]),
    ['steps', at.c0, 1], ['whoosh', at.c0 + 1], ['roll', at.c0 + 2, .7], ['low', at.c1 + .8], ['steps', at.c2, .9], ...many(4, i => ['thud', at.c2 + 1.2 + i * .12, .4]), ['tick', at.c2 + 3.0], ['thud', at.c2 + 3.3, .35], ['air', at.c2 + 4.0, 1.8],
    ['thud', at.d0 + .5, .9], ['steps', at.d1 - .6, .9], ['dot', at.d1 + 1.8, 3], ['thud', at.d1 + 2.55, .5], ['down', at.d2 + 1.5], ['thud', at.d2 + 3.0, .7], ['chime', fix + .2], ['roll', fix + .8, .8],
    ['steps', at.e1 - .3, .8], ['stamp', at.e1 + 1.45], ['steps', at.e2, .9], ...many(7, i => ['thud', at.e2 + 1.0 + i * .28, .5]), ['steps', at.e3 - .2, .9],
    ...many(9, i => ['pop', C.f + .1 + i * .1]), ['roll', at.f1 + 1, .8], ['whoosh', at.f1 + 2.3], ['whoosh', at.f1 + 2.95], ['thud', at.f1 + 4.1, .5], ['chime', at.f1 + 4.9], ['low', at.f2 + 1.2], ...many(5, i => ['pop', at.f4 + .3 + i * .22])] },
});
