// EP13 page: node src/build.mjs
import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
import { buildEpisode } from '../../hospital-series/engine/page.mjs';
import { LINES } from './lines.mjs'; import * as timing from './timing.mjs';
const { at, end, chapter: C } = timing, many = (n, f) => [...Array(n)].map((_, i) => f(i)), T = x => +x.toFixed(3);
const RED = '#C4490E', GREY = '#8896A0', ORG = '#C97A2B', YEL = '#E0A400', BLU = '#2B6FC4', PUR = '#8A63D2', TEA = '#24949B', GRN = '#3FA35B', EMG = '#D9574A';
const notes = [['n0', 'เหตุการณ์สมมติ', at.a2 + .1, C.f - .2]];
buildEpisode({
  ep: 'EP13', id: 'hospital-ep13', lines: LINES, timing,
  checklist: { from: at.b0 - .1, to: C.f - .1, items: [['โทรถาม', end.b1 + .3], ['อาการคงที่', end.b3], ['ข้อมูล', end.c1], ['คนดูแล', end.c3]] },
  labels: [['us', 'โรงพยาบาลเรา', at.a0 + .7, at.a1 - .1, TEA], ['us', 'ทำได้บางอย่าง', at.a1 + .7, at.a2 - .1, TEA], ['to', 'ทำได้อีกแบบ', at.a1 + 1.2, at.a2 - .1, PUR], ['heart', 'ต้องผ่าตัดหัวใจ', at.a2 + 1.5, at.a3 - .1, RED], ['none', 'ไม่มีหมอผ่าตัดหัวใจ', at.a3 + .9, C.b - .1, GREY],
    ['call', 'โทรก่อนออกรถ', at.b0 + 1.6, at.b1 - .1, YEL], ['doc', 'หมอ', at.b1 + .3, at.b2 - .1, TEA], ['bed', 'เตียง', at.b1 + 1.2, at.b2 - .1, BLU], ['tool', 'เครื่องมือ', at.b1 + 2.4, at.b2 - .1, ORG], ['bed', 'เตียงเต็ม', at.b2 + 1.0, at.b3 - .1, RED], ['stable', 'ดูแลให้คงที่ก่อน', at.b3 + 1.4, C.c - .1, GRN],
    ['to', 'รับได้', at.c0 + .4, at.c0 + 2.4, GRN], ['us', 'ข้อมูลไปพร้อมคนไข้', at.c0 + 1.6, at.c1 - .1, YEL], ['ill', 'เป็นอะไร', at.c1 + .2, at.c2 - .1, RED, 87], ['drug', 'ให้ยาอะไร', at.c1 + 1.3, at.c2 - .1, BLU, 133], ['lab', 'ผลตรวจ', at.c1 + 2.6, at.c2 - .1, GRN, 177], ['redo', 'ต้องเริ่มใหม่', at.c2 + 1.5, at.c3 - .1, RED], ['crew', 'คนดูแล', at.c3 + .8, at.c4 - .1, TEA], ['gear', 'เครื่องมือ', at.c3 + 1.8, at.c4 - .1, BLU], ['change', 'อาการเปลี่ยนได้', at.c4 + .6, C.d - .1, RED],
    ['us', 'เราเป็นปลายทาง', at.d0 + .9, at.d2 - .1, GRN], ['phone', 'รับสาย 24 ชั่วโมง', at.d2 + 1.0, at.d3 - .1, YEL], ['bay', 'ที่จอดรถพยาบาล', at.d3 + .5, C.e - .1, TEA], ['free', 'เตียงว่าง', at.d3 + 1.8, C.e - .1, GRN], ['home', 'รักษาต่อใกล้บ้าน', at.e0 + 2.9, at.e1 - .1, YEL], ['team', 'ทีมเดียวกัน', at.e1 + 1.6, C.f - .1, TEA], ['tell', 'ต้องบอกปลายทาง', at.f0 + 1.4, at.f1 - .1, YEL], ['germ', 'มีเชื้อที่แพร่ได้?', at.f1 + 1.4, end.f1 + .8, RED]],
  extraCss: `.note{position:absolute;left:506px;top:236px;opacity:0}.note span{display:inline-block;background:rgba(255,255,255,.94);font-size:28px;font-weight:700;padding:6px 18px 10px;border-radius:30px;white-space:nowrap}#disc{top:1590px}`,
  extraHtml: notes.map(([i, t]) => `<div class="note" id="${i}"><span>${t}</span></div>`).join('\n'),
  extraJs: notes.map(([i, , a, b]) => `tl.fromTo("#${i}",{y:18,opacity:0},{y:0,opacity:1,duration:.3},${T(a)});tl.to("#${i}",{opacity:0,duration:.2},${T(b)});`).join('\n'),
  next: { ep: 'EP14', q: 'ถ้าคนไข้มีเชื้อที่แพร่ได้<br>จะเดินทางไหน?', t: end.f1 + .9 }, disclosure: 'ตัวละครและโรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI',
  cues: { quiet: [], fx: [['low', at.a0 + .6], ...many(8, i => ['dot', at.a0 + 2.1 + i * .22, i % 6]), ...many(2, i => ['pop', at.a1 + .7 + i * .5]), ['whoosh', at.a2 - .1], ...many(4, i => ['tick', at.a2 + 1.5 + i * .45]), ['low', at.a3 + 1.1], ['low', at.b0 + .5], ...many(6, i => ['dot', at.b0 + 1.2 + i * .18, i]), ...many(3, i => ['chime', at.b1 + [.7, 1.75, 2.9][i]]), ['engine', at.b2, 1.4], ['low', at.b2 + 1.6], ...many(5, i => ['tick', at.b3 + .3 + i * .6]),
    ['chime', at.c0 + .3], ['engine', at.c0 + 1.0, 2.6], ...many(3, i => ['pop', at.c1 + [.1, 1.2, 2.5][i]]), ['low', at.c2 + .5], ['whoosh', at.c2 + 1.4], ['engine', at.c3, 3.2], ...many(3, i => ['tick', at.c3 + 1.6 + i * .5]), ...many(6, i => ['tick', at.c4 + .5 + i * .24]), ...many(6, i => ['dot', at.d0 + 1.0 + i * .16, i]), ['engine', at.d1 - .4, 1.8], ['alarm', at.d2 + .4, 1.2], ['cricket', at.d2, 2.6], ['engine', at.d3 + .1, 1.2], ...many(2, i => ['pop', at.d3 + 1.6 + i * .15]), ['engine', at.e0 + 1.0, 3], ['chime', at.e0 + 2.8], ...many(5, i => ['pop', at.e1 + .1 + i * .18]), ['shimmer', at.e1 + 1.4], ['alarm', at.f0 + 1.4, .7], ['low', at.f1 + .7]] },
});
