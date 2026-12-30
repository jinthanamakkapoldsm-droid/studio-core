// Writes index.html and compositions/ for EP01. Run: node src/build.mjs  (then src/build.sh for the 3D bundle)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const TOTAL = 62;
const C = { ink: '#12303A', teal: '#1C8C93', teal2: '#2BA3A8', card: 'rgba(255,255,255,.88)', warn: '#FF8A3D' };
let ff = '';
for (const w of [400, 700]) for (const [s, r] of [['thai', 'U+0E01-0E5B,U+200C-200D,U+25CC'], ['latin', 'U+0000-00FF,U+2000-206F']])
  ff += `@font-face{font-family:'Kanit';font-weight:${w};src:url('assets/fonts/kanit-${s}-${w}-normal.woff2') format('woff2');unicode-range:${r};}\n`;
const base = ff + `#root{position:absolute;inset:0;overflow:hidden;font-family:'Kanit';color:${C.ink}}\n`;
// 3D comes from assets/world.mp4 + anchors.js (src/render_world.cjs) when they exist; --live draws it in the page instead (slow to render, handy while changing the scene)
const BAKED = !process.argv.includes('--live') && fs.existsSync('assets/world.mp4') && fs.existsSync('assets/anchors.js');
const comps = [];
function comp(id, start, dur, css, html, js, pre = '') {
  comps.push([id, start, dur]);
  fs.writeFileSync(`compositions/${id}.html`, `<template>
<style>
${base}${css}</style>
<div id="root" data-composition-id="${id}" data-width="1080" data-height="1920">
${html}
</div>
${pre}<script>
const tl = gsap.timeline({ paused: true });
${js}
window.__timelines["${id}"] = tl;
</script>
</template>
`);
}
// ---- the 3D world, labels, series badge and the project timeline bar (one composition for the whole film)
const PHASES = [['คิดโครงการ', 4.2], ['ออกแบบ', 10.2], ['ก่อสร้าง', 17.2], ['งานระบบ', 21.4], ['ความปลอดภัย', 31.2], ['หลังบ้าน · คน', 43.2], ['เปิดบริการ', 50.2]];
const LABELS = [['sign', 'sign', 'ที่ดินแปลงนี้ จะสร้างโรงพยาบาล', 1.4, 6.8], ['clean', 'clean', 'ทางสะอาด', 12.2, 17.3, '#3B8FE0'], ['dirty', 'dirty', 'ทางสกปรก', 14.0, 17.3, C.warn],
  ['or', 'or', 'ห้องผ่าตัด', 22.0, 25.0], ['hepa', 'hepa', 'ลมผ่านตัวกรอง HEPA', 22.7, 25.0, '#3BA6D8'], ['o2', 'o2', 'ท่อออกซิเจน', 23.4, 25.0, '#3FAE62'],
  ['gen', 'gen', 'เครื่องปั่นไฟสำรอง', 27.0, 30.8, '#E0A400'], ['barrier', 'barrier', 'ผนังกันไฟและควัน', 32.0, 36.8, C.warn],
  ['door0', 'door0', 'สาธารณะ', 37.6, 42.9, '#3B8FE0'], ['door1', 'door1', 'กึ่งจำกัด', 38.75, 42.9, '#E0A400'], ['door2', 'door2', 'จำกัด', 39.9, 42.9, C.warn], ['door3', 'door3', 'ปลอดเชื้อ', 41.05, 42.9, '#E4412B'],
  ['chiller', 'chiller', 'โรงทำน้ำเย็น', 44.2, 46.8], ['wwt', 'wwt', 'บำบัดน้ำเสีย', 44.6, 46.8], ['laundry', 'laundry', 'ซักฟอก', 45.0, 46.8, '#7B5CC4'],
  ['staff', 'lobby', 'ทีมงานซ้อมก่อนเปิด', 48.0, 50.0], ['first', 'entrance', 'คนไข้คนแรก', 56.2, 58.6]];
comp('world', 0, TOTAL, `canvas{position:absolute;left:0;top:0;width:1080px;height:1920px}
.lab{text-align:center;position:absolute;left:0;top:0;opacity:0;white-space:nowrap;font-size:34px;font-weight:700;padding:8px 22px 10px;border-radius:40px;background:#fff;color:${C.ink};box-shadow:0 6px 18px rgba(0,0,0,.18)}
.lab::before{content:'';display:inline-block;width:16px;height:16px;border-radius:50%;margin-right:12px;background:var(--c);vertical-align:2px}
.lab::after{content:'';position:absolute;left:50%;bottom:-26px;width:3px;height:26px;margin-left:-1.5px;background:#fff}
#badge{position:absolute;left:120px;top:246px;font-size:30px;font-weight:700;color:#fff;background:${C.teal};padding:6px 22px 8px;border-radius:30px}
#bar{position:absolute;left:120px;top:314px;width:840px;display:flex;gap:8px;opacity:0}
.ph{flex:1;height:10px;border-radius:6px;background:rgba(255,255,255,.75);position:relative}
.ph i{position:absolute;inset:0;border-radius:6px;background:${C.teal2};transform-origin:left;transform:scaleX(0)}
#phname{position:absolute;right:120px;top:246px;font-size:30px;font-weight:700;color:${C.ink};background:#fff;padding:6px 22px 8px;border-radius:30px;opacity:0}`,
  `${BAKED ? '' : '<canvas id="gl" width="1080" height="1920"></canvas>'}
<div id="labs" data-layout-ignore>${LABELS.map(([id, , txt, , , c]) => `<div class="lab" id="lab-${id}" style="--c:${c || C.teal2}">${txt}</div>`).join('')}</div>
<div id="badge">สร้างโรงพยาบาล · EP01</div>
<div id="bar">${PHASES.map((_, i) => `<div class="ph"><i id="ph${i}"></i></div>`).join('')}</div>
<div id="phname"></div>`,
  `const view = ${BAKED ? '{ draw: t => ({ anchors: ANCHORS[Math.min(Math.round(t * 30), ANCHORS.length - 1)] }) }' : 'World.create(document.querySelector("#gl"))'}, st = { t: 0 };
const LABELS = ${JSON.stringify(LABELS.map(([id, a, txt, t0, t1]) => [id, a, t0, t1, Math.round([...txt].filter(c => !/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(c)).length * 19 + 74)]))}, PH = ${JSON.stringify(PHASES)};
const labs = LABELS.map(l => [document.querySelector("#lab-" + l[0]), ...l.slice(1)]);
const bar = document.querySelector("#bar"), pn = document.querySelector("#phname"), phs = PH.map((_, i) => document.querySelector("#ph" + i));
const clamp = x => Math.min(Math.max(x, 0), 1);
let last = -1;
const draw = () => {
  if (st.t === last) return;   // same frame asked for twice: the canvas already holds it
  const t = last = st.t, v = view.draw(t);
  for (const [el, a, t0, t1, w] of labs) {
    const p = v.anchors[a], o = clamp((t - t0) / .25) * (1 - clamp((t - t1) / .2));
    el.style.opacity = p[2] ? o : 0;
    el.style.transform = "translate(" + Math.min(Math.max(p[0] - w / 2, 60), 960 - w).toFixed(1) + "px," + (p[1] - 98 - (1 - o) * 20).toFixed(1) + "px)";
  }
  const vis = clamp((t - 4.2) / .3) * (1 - clamp((t - 58.6) / .3));
  bar.style.opacity = vis; pn.style.opacity = vis;
  let cur = 0; PH.forEach((p, i) => { if (t >= p[1]) cur = i; });
  phs.forEach((e, i) => { const end = i + 1 < PH.length ? PH[i + 1][1] : 58.6; e.style.transform = "scaleX(" + clamp((t - PH[i][1]) / (end - PH[i][1])).toFixed(3) + ")"; });
  pn.textContent = (cur + 1) + "/" + PH.length + "  " + PH[cur][0];
};
tl.fromTo(st, { t: 0 }, { t: ${TOTAL}, duration: ${TOTAL}, ease: "none", onUpdate: draw }, 0);
draw();`, `<script src="assets/${BAKED ? 'anchors' : 'world.min'}.js"></script>\n`);

// ---- headline cards: small line + big line, one card per beat
const CARD = `.card{position:absolute;left:120px;top:344px;width:840px;padding:26px 36px 30px;border-radius:30px;background:${C.card};box-shadow:0 10px 30px rgba(0,0,0,.12)}
.l{font-size:44px;line-height:1.35}.k{font-size:76px;font-weight:700;line-height:1.3;color:${C.teal}}
.note{position:absolute;left:120px;top:590px;width:840px;font-size:33px;line-height:1.4;padding:18px 30px;border-radius:24px;background:${C.card}}
.note small{display:block;font-size:28px;opacity:.8}`;
const card = (i, l, k) => `<div class="card" id="c${i}"><div class="l">${l}</div><div class="k">${k}</div></div>`;
const inout = (i, a, b, dur) => `tl.fromTo("#c${i}",{y:40,opacity:0},{y:0,opacity:1,duration:.3,ease:"power3.out"},${a});` + (b != null ? `tl.to("#c${i}",{opacity:0,duration:.2},${b});` : '');
const beats = (id, start, dur, list, extraHtml = '', extraJs = '') => comp(id, start, dur, CARD,
  list.map(([l, k], i) => card(i, l, k)).join('') + extraHtml,
  list.map(([, , a, b], i) => inout(i, a, b)).join('\n') + extraJs);
beats('s1', 0, 4.2, [['ที่ดินเปล่าแปลงนี้', 'จะเป็นโรงพยาบาลได้<br>ต้องผ่านอะไรบ้าง?', .12, 3.95]]);
beats('s2', 4.2, 6, [['ก่อนมีตึก ต้องเริ่มจากคำถาม', 'เมืองนี้ขาดอะไร?', .1, 5.75]],
  '<div class="note" id="n0">ตั้งแต่เริ่มคิดจนเปิดบริการ โครงการใหญ่มักใช้ 5–10 ปี*<small>*ตัวเลขจากต่างประเทศ ดูแหล่งที่มาในแคปชัน</small></div>',
  'tl.fromTo("#n0",{y:30,opacity:0},{y:0,opacity:1,duration:.3},2.0);tl.to("#n0",{opacity:0,duration:.2},5.75);');
beats('s3', 10.2, 7, [['แต่ถ้าเชื้อโรคใช้ทางเดียวกับคนไข้', 'จึงต้องแยกทางเดิน', .1, 6.75]]);
beats('s4', 17.2, 8, [['ได้แบบแล้ว', 'ตึกขึ้นทีละชั้น', .1, 4.0], ['แต่ห้องผ่าตัดต้องใช้อากาศสะอาด', 'จึงมีระบบลมของตัวเอง', 4.25, 7.75]]);
beats('s5', 25.2, 6, [['แต่ถ้าไฟดับระหว่างผ่าตัด', 'จึงต้องมีไฟสำรอง', .1, 5.75]]);
beats('s6', 31.2, 6, [['คนไข้ติดเตียงลงบันไดหนีไฟไม่ได้', 'จึงย้ายข้ามโซนกันไฟ', .1, 5.75]]);
beats('s7', 37.2, 6, [['ไม่ใช่ทุกคนเข้าได้ทุกห้อง', 'จึงต้องคุมการเข้าออก', .1, 5.75]]);
beats('s8', 43.2, 7, [['หน้าบ้านจะทำงานได้', 'ต้องมีหลังบ้าน', .1, 3.6], ['แล้วต้องมีคน', 'ที่ซ้อมมาก่อนเปิด', 3.85, 6.75]]);
beats('s9', 50.2, 5, [['ก่อนเปิด ต้องผ่านการตรวจ', 'และได้ใบอนุญาต', .1, 4.75]],
  `<div id="stamp" style="position:absolute;left:290px;top:820px;width:500px;padding:26px 0 30px;text-align:center;border:10px solid ${C.teal};border-radius:34px;color:${C.teal};font-size:86px;font-weight:700;background:rgba(255,255,255,.75);transform:rotate(-8deg)"><div id="stampi">ได้รับอนุญาต</div></div>`,
  'tl.fromTo("#stamp",{scale:2.2,opacity:0},{scale:1,opacity:1,duration:.32,ease:"power4.in"},1.3);tl.to("#stamp",{opacity:0,duration:.25},4.6);');
beats('s10', 55.2, TOTAL - 55.2, [['ทั้งหมดนี้ เพื่อให้คนหนึ่งคน', 'เดินเข้าประตูนี้ได้', .1, 3.3]],
  `<div id="next" style="position:absolute;left:120px;top:344px;width:840px;padding:30px 36px 34px;border-radius:30px;background:${C.teal};color:#fff;opacity:0">
<div style="font-size:40px;font-weight:700;opacity:.85">EP02 →</div><div style="font-size:66px;font-weight:700;line-height:1.3">ใครตัดสินว่า<br>เมืองนี้ต้องมีโรงพยาบาล?</div></div>
<div id="disc" style="position:absolute;left:120px;top:1200px;width:840px;text-align:center;font-size:34px;font-weight:700;color:#fff;opacity:0"><span style="display:inline-block;background:#12303A;padding:10px 30px 14px;border-radius:40px">โรงพยาบาลสมมติ · ภาพและเสียงสร้างด้วย AI</span></div>`,
  'tl.fromTo("#next",{y:40,opacity:0},{y:0,opacity:1,duration:.35,ease:"power3.out"},3.5);tl.to("#disc",{opacity:1,duration:.3},3.7);');

fs.writeFileSync('index.html', `<!doctype html>
<html lang="th">
<head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920">
<script src="assets/gsap.min.js"></script>
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:#CFE7EE}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1080" data-height="1920">
${BAKED ? `<video id="bg" class="clip" src="assets/world.mp4" muted playsinline data-start="0" data-duration="${TOTAL}" data-track-index="2" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></video>\n` : ''}${comps.map(([id, s, d]) => `<div id="${id}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${s}" data-duration="${+d.toFixed(3)}" data-track-index="${id === 'world' ? 0 : 1}" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`).join('\n')}
${fs.existsSync('assets/mix.wav') ? `<audio id="mix" src="assets/mix.wav" data-start="0" data-duration="${TOTAL}" data-track-index="3"></audio>` : ''}
</div>
<script>window.__timelines = window.__timelines || {}; window.__timelines["main"] = gsap.timeline({ paused: true });</script>
</body></html>
`);
console.log('scenes', comps.length, 'total', TOTAL);
