// EP14 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C } = timing, many = (n, f) => [...Array(n)].map((_, i) => f(i)), T = x => +x.toFixed(3);
const RED = '#C4490E', GREY = '#8896A0', ORG = '#C97A2B', YEL = '#E0A400', BLU = '#2B6FC4', PUR = '#8A63D2', TEA = '#24949B', GRN = '#3FA35B', EMG = '#D9574A';
const notes = [['n0', 'อ้างอิงแนวทาง CDC สหรัฐฯ', at.d0 + .1, at.d2 - .1]];
buildEpisode({
  ep: 'EP14', id: 'hospital-ep14', lines: LINES, timing,
  checklist: { from: at.b0 - .1, to: C.e - .1, items: [['รู้ให้เร็ว', end.b1], ['ทางแยก', end.b2 + .3], ['ความดันลบ', end.c6 + .2], ['ลมปลอดภัย', end.d1 + .2]] },
  labels: [['cough', 'ไอไม่หยุด', at.a0 + 1.4, at.a1 - .1, ORG], ['gran', 'ยายกับเด็กๆ', at.a1 + .7, at.a2 - .1, YEL], ['cough', 'โรคที่แพร่ทางอากาศ', at.a2 + 2.1, C.b - .1, RED], ['door', 'รู้ตั้งแต่ทางเข้า', at.b0 + 1.5, at.b1 - .1, TEA], ['mask', 'ใส่หน้ากาก', at.b1 + 1.4, at.b1 + 2.8, BLU], ['other', 'อีกทาง', at.b1 + 3.0, at.b2 - .1, PUR], ['room', 'ห้องรอรวม', at.b2 + .5, C.c - .1, TEA], ['iso', 'ห้องแยกโรค', at.b2 + 1.2, C.c - .1, PUR],
    ['rr', 'ห้องแยกโรค', at.c0 + 1.2, at.c2 - .1, PUR], ['rl', 'ห้องทั่วไป', at.c0 + 2.9, at.c2 - .1, GREY], ['outL', 'ลมไหลออก', at.c2 + 2.7, at.c3 - .1, BLU], ['germ', 'เชื้อออกมาด้วย', at.c3 + 1.5, at.c4 - .1, RED], ['duct', 'ดูดออก มากกว่าเติมเข้า', at.c4 + 1.0, at.c5 - .1, RED], ['inR', 'ลมไหลเข้า', at.c5 + 1.6, at.c6 - .1, BLU], ['rr', 'ห้องความดันลบ', at.c6 + .7, C.d - .1, PUR],
    ['stack', 'จุดที่ปลอดภัย', at.d0 + 1.5, at.d1 - .1, TEA], ['filt', 'ตัวกรอง', at.d0 + 3.1, at.d1 - .1, PUR], ['count', 'อย่างน้อย 12 รอบต่อชั่วโมง', at.d1 + 1.7, at.d2 - .1, BLU], ['shut', 'ปิดไว้', at.d2 + .5, at.d2 + 1.9, GRN], ['shut', 'เปิดค้าง คุมไม่อยู่', at.d2 + 2.3, at.d3 - .1, RED], ['planl', 'คิดตั้งแต่ในแบบ', at.d3 + 2.3, C.e - .1, BLU],
    ['w0', 'คนนัด', at.e0 + 1.9, at.e2 - .1, BLU], ['w1', 'ฉุกเฉิน', at.e0 + 3.4, at.e2 - .1, EMG], ['w2', 'นอนค้าง', at.e0 + 4.8, at.e2 - .1, TEA], ['w3', 'แยกโรค', at.e0 + 6.3, at.e2 - .1, PUR], ['land', 'ที่ดินแบบไหน?', at.e2 + .2, end.e2 + .8, RED]],
  extraCss: `.note{position:absolute;left:506px;top:236px;opacity:0}.note span{display:inline-block;background:rgba(255,255,255,.94);font-size:28px;font-weight:700;padding:6px 18px 10px;border-radius:30px;white-space:nowrap}#disc{top:1590px}`,
  extraHtml: notes.map(([i, t]) => `<div class="note" id="${i}"><span>${t}</span></div>`).join('\n'),
  extraJs: notes.map(([i, , a, b]) => `tl.fromTo("#${i}",{y:18,opacity:0},{y:0,opacity:1,duration:.3},${T(a)});tl.to("#${i}",{opacity:0,duration:.2},${T(b)});`).join('\n'),
  next: { ep: 'EP15', q: 'ที่ดินราคาเท่ากัน<br>แปลงไหนควรเป็นโรงพยาบาล?', t: end.e2 + .9 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [...many(5, i => ['low', at.a0 + 1.4 + i * 1.6]), ['whoosh', at.a2 + 2.2], ['steps', at.b0, 1.4], ['pop', at.b0 + 1.7], ['stamp', at.b1 + 1.4], ['steps', at.b1 + 2.7, 2.4], ['low', at.b2 + .9], ['chime', at.b2 + 2.2], ['pop', at.c0 + 1.2], ['pop', at.c0 + 2.8], ['air', at.c1 + .6, 1.2], ['whoosh', at.c2 + 1.6], ['air', at.c2 + 2.6, 1.6], ['low', at.c3 + 1.2], ['thud', at.c4 + .3, .5], ['air', at.c4 + 1.0, 2.2], ['whoosh', at.c5 + .3], ['air', at.c5 + 1.3, 1.4], ['chime', at.c6 + .5],
    ['air', at.d0 + .5, 2.6], ['pop', at.d0 + 3.0], ...many(12, i => ['tick', at.d1 + 1.6 + i * .17]), ['stamp', at.d2 + .8], ['low', at.d2 + 2.6], ['whoosh', at.d3 + 1.3], ...many(4, i => ['pop', at.e0 + [1.84, 3.3, 4.77, 6.31][i]]), ['down', at.e1 + .5], ['thud', at.e1 + 2.0, .6], ['low', at.e2 + .2]] },
});
