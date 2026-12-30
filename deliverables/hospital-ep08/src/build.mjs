// EP08 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C } = timing, many = (n, f) => [...Array(n)].map((_, i) => f(i)), T = x => +x.toFixed(3);
const RED = '#C4490E', GREY = '#8896A0', ORG = '#C97A2B', YEL = '#E0A400', BLU = '#2B6FC4', PUR = '#8A63D2', TEA = '#24949B', GRN = '#3FA35B', EMG = '#D9574A';
const notes = [['n0', 'เกณฑ์กระทรวงสาธารณสุข ธ.ค. 2569', at.a3 + .1, C.d - .2]];
buildEpisode({
  ep: 'EP08', id: 'hospital-ep08', lines: LINES, timing,
  checklist: { from: at.b0 - .1, to: C.d - .1, items: [['1 ทันที', end.b1 + .4], ['2 10 นาที', end.b3 + .4], ['3 20–30 นาที', end.b5 + .4], ['4–5 ไม่เร่งเท่า', end.c2 + .4]] },
  labels: [['first', 'มาก่อน', at.a0 + 1.0, at.a1 - .1, YEL], ['last', 'มาทีหลัง', at.a0 + 2.0, at.a1 + .4, EMG], ['over', 'ได้เข้าก่อน', at.a1 + 2.6, at.a2 - .1, RED], ['five', 'มาพร้อมกัน 5 คน', at.a2 + 1.3, at.a3 - .1, ORG], ['tri', 'คัดแยกใน 4 นาที', at.a3 + .9, C.b - .1, TEA],
    ['s0', 'หมดสติ ไม่หายใจ', at.b0 + 1.0, at.b1 - .1, RED], ['s0', 'พบหมอทันที', at.b1 + .3, at.b2 - .1, RED], ['s1', 'พูดไม่ชัด แขนขาอ่อนแรง', at.b2 + 1.0, at.b3 - .1, '#D9673A'], ['s1', 'ใน 10 นาที', at.b3 + .7, at.b4 - .1, '#D9673A'], ['s2', 'ปวดท้อง กระดูกหัก', at.b4 + 1.0, at.b5 - .1, ORG], ['s2', 'ใน 20–30 นาที', at.b5 + .8, C.c - .1, ORG],
    ['s3', 'ข้อเท้าแพลง', at.c0 + .9, end.c0 + .3, YEL], ['s4', 'รับยา ทำแผล', at.c1 + 1.1, end.c1 + .3, GRN], ['clinic', 'คลินิกนอกเวลา', at.c2 + 2.1, C.d - .1, TEA],
    ['came', 'ยายมาก่อน', at.d0 + .7, at.d1 + .1, YEL], ['came', 'หมดสติ', at.d1 + 1.9, at.d2 + .3, RED], ['wait', 'ยายรอ', at.d2 + 2.9, end.d3 + .3, YEL], ['nur', 'บอกพยาบาลทันที', at.d4 + 2.3, C.e - .1, TEA],
    ['point', 'จุดคัดแยก', at.e0 + 1.3, at.e1 + .2, RED], ['zoneA', 'อาการหนัก', at.e1 + .9, at.e2 - .1, EMG], ['zoneB', 'รอได้', at.e1 + 2.3, at.e2 - .1, TEA], ['appt', 'มาตามนัด', at.f0 + 1.0, at.f1 - .1, YEL], ['appt', 'เดินกี่จุด?', at.f1 + 1.0, end.f1 + .7, ORG]],
  extraCss: `.note{position:absolute;left:506px;top:236px;opacity:0}.note span{display:inline-block;background:rgba(255,255,255,.94);font-size:28px;font-weight:700;padding:6px 18px 10px;border-radius:30px;white-space:nowrap}#disc{top:1590px}
.tel{position:absolute;left:210px;top:1450px;width:660px;display:flex;align-items:center;justify-content:center;gap:28px;opacity:0;text-align:center;background:#C4490E;color:#fff;border-radius:44px;padding:6px 0 16px;box-shadow:0 12px 30px rgba(0,0,0,.25)}.tel p{margin:0;font-size:46px;font-weight:700;line-height:1.2}.tel b{display:block;font-size:120px;line-height:1.05;letter-spacing:6px}`,
  extraHtml: notes.map(([i, t]) => `<div class="note" id="${i}"><span>${t}</span></div>`).join('\n') + '\n<div class="tel" id="tel"><p>ฉุกเฉิน โทร</p><b>1669</b></div>',
  extraJs: notes.map(([i, , a, b]) => `tl.fromTo("#${i}",{y:18,opacity:0},{y:0,opacity:1,duration:.3},${T(a)});tl.to("#${i}",{opacity:0,duration:.2},${T(b)});`).join('\n') + `\ntl.fromTo("#tel",{scale:.7,opacity:0},{scale:1,opacity:1,duration:.35,ease:"back.out(1.6)"},${T(at.e2 + 2.9)});tl.to("#tel",{opacity:0,duration:.25},${T(C.f - .1)});`,
  next: { ep: 'EP09', q: 'คนไข้ทั่วไป<br>ต้องเดินกี่จุด?', t: end.f1 + .8 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [...many(4, i => ['pop', .2 + i * .1]), ['roll', .7, 1], ['roll', at.a1 + .6, 2], ['steps', at.a2, 1.2], ...many(5, i => ['tick', at.a3 + 1.1 + i * .33]), ...many(5, i => ['thud', C.b + .1 + i * .08, .3]), ['low', at.b0 + .8], ['steps', at.b1 - .1, .6], ['pop', at.b2 - .1], ['chime', at.b3 + .8], ['pop', at.b4 - .1], ['chime', at.b5 + 1.2],
    ['pop', at.c0 - .1], ['pop', at.c1 - .1], ['thud', at.c2 + 1.5, .5], ...many(4, i => ['dot', at.c2 + 1.9 + i * .2, i]), ['steps', at.d0 - .1, 1.5], ['roll', at.d1 + .2, 2], ['roll', at.d2 + .8, 1.8], ['steps', at.d2 + .8, 2.2], ['low', at.d4 + 1.0], ['steps', at.d4 + 1.7, 1.2],
    ['thud', at.e0 + 1.0, .6], ['whoosh', at.e1 + .8], ['whoosh', at.e1 + 2.2], ['chime', at.e2 + 2.9], ['roll', at.e2 + 1, 2.4], ['steps', at.f0, 2], ...many(6, i => ['dot', at.f1 + .4 + i * .35, i])] },
});
