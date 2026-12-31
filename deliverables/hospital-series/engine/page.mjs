// Writes index.html and compositions/ for one episode, plus src/cues.json for audio.py. Used by each episode's src/build.mjs.
import fs from 'node:fs';
export const COLOR = { ink: '#12303A', teal: '#1C8C93', teal2: '#2BA3A8', warn: '#C4490E', blue: '#2B6FC4', green: '#22804A', gold: '#9A6A00', purple: '#6E4BB0' };
const vis = s => [...s].filter(c => !/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(c)).length;      // Thai marks take no width
export function buildEpisode({ ep, id, lines, timing: { at, end, chapter, TOTAL }, checklist, labels, extraHtml = '', extraJs = '', extraCss = '', next, disclosure, cues, key = /^(จึง|เลย)/ }) {
  const C = COLOR; let ff = '';
  for (const w of [400, 700]) for (const [s, r] of [['thai', 'U+0E01-0E5B,U+200C-200D,U+25CC'], ['latin', 'U+0000-00FF,U+2000-206F']])
    ff += `@font-face{font-family:'Kanit';font-weight:${w};src:url('assets/fonts/kanit-${s}-${w}-normal.woff2') format('woff2');unicode-range:${r};}\n`;
  const base = ff + `#root{position:absolute;inset:0;overflow:hidden;font-family:'Kanit';color:${C.ink}}\n`, comps = [];
  fs.rmSync('compositions', { recursive: true, force: true }); fs.mkdirSync('compositions');
  const comp = (cid, start, dur, css, html, js, pre = '') => { comps.push([cid, start, dur]);
    fs.writeFileSync(`compositions/${cid}.html`, `<template>\n<style>\n${base}${css}</style>\n<div id="root" data-composition-id="${cid}" data-width="1080" data-height="1920">\n${html}\n</div>\n${pre}<script>\nconst tl = gsap.timeline({ paused: true });\n${js}\nwindow.__timelines["${cid}"] = tl;\n</script>\n</template>\n`); };
  const T = x => +x.toFixed(3);

  // ---- labels that follow the 3D scene (positions baked in assets/anchors.js)
  const L = labels.map(([a, text, t0, t1, c, dy], i) => ({ i, a, text, dy: dy || 0, t0: T(t0), t1: T(t1), c: c || C.teal2, w: Math.round(vis(text) * 20 + 78) }));
  comp('labels', 0, TOTAL, `.lab{position:absolute;left:0;top:0;opacity:0;white-space:nowrap;font-size:36px;font-weight:700;padding:8px 24px 11px;border-radius:40px;background:#fff;box-shadow:0 6px 18px rgba(0,0,0,.2)}
.lab::before{content:'';display:inline-block;width:16px;height:16px;border-radius:50%;margin-right:12px;background:var(--c);vertical-align:2px}
.lab::after{content:'';position:absolute;left:50%;bottom:-26px;width:4px;height:26px;margin-left:-2px;background:#fff}`,
    `<div data-layout-ignore>${L.map(l => `<div class="lab" id="lab${l.i}" style="--c:${l.c}">${l.text}</div>`).join('')}</div>`,
    `const L = ${JSON.stringify(L.map(({ text, c, ...l }) => l))}, els = L.map(l => document.querySelector("#lab" + l.i)), st = { t: 0 }, clamp = x => Math.min(Math.max(x, 0), 1);
const draw = () => { const t = st.t, A = ANCHORS[Math.min(Math.round(t * 30), ANCHORS.length - 1)];
  L.forEach((l, i) => { const p = A[l.a], o = clamp((t - l.t0) / .25) * (1 - clamp((t - l.t1) / .2)); els[i].style.opacity = p[2] ? o : 0;
    els[i].style.transform = "translate(" + Math.min(Math.max(p[0] - l.w / 2, 60), 1020 - l.w).toFixed(1) + "px," + Math.max(p[1] - 100 + (l.dy || 0) - (1 - o) * 20, 690).toFixed(1) + "px)"; }); };
tl.fromTo(st, { t: 0 }, { t: ${TOTAL}, duration: ${TOTAL}, ease: "none", onUpdate: draw }, 0); draw();`, `<script src="assets/anchors.js"></script>\n`);

  // ---- badge, checklist, narration captions
  const tEnd = next.t;
  const caps = lines.map(([lid, text], i) => { const a = Math.max(0, at[lid] - .08), nx = lines[i + 1] ? at[lines[i + 1][0]] - .1 : tEnd; return { lid, text, a: T(a), b: T(Math.min(nx, end[lid] + 1.1, tEnd)) }; });
  const phrase = p => `<span class="p${key.test(p) ? ' k' : ''}">${p.replace(/โรงพยาบาล|ลมสะอาด|ทางเดียวกับ|ของสกปรก|กระทรวงสาธารณสุข|การอนุมัติ|ผู้สูงอายุ|ใกล้บ้าน|ค่าใช้จ่าย|คนไข้คนแรก|คนไข้นอก|คนไข้ใน|เอกซเรย์|ประกันสังคม|ห้องผ่าตัด|รอบๆ เตียง/g, '<span class="nb">$&</span>')}</span>`;   // .nb: words that must not split across rows
  comp('captions', 0, TOTAL, `#badge{position:absolute;left:120px;top:232px;font-size:32px;font-weight:700;color:#fff;background:${C.teal};padding:6px 24px 9px;border-radius:30px}
.cap{position:absolute;left:120px;top:${checklist ? 392 : 316}px;width:840px;padding:22px 34px 30px;border-radius:30px;background:rgba(255,255,255,.94);box-shadow:0 10px 30px rgba(0,0,0,.14);opacity:0;font-size:56px;line-height:1.38;font-weight:700}
.p{display:inline-block;margin-right:14px;text-wrap:balance}.k{color:${C.teal}}.nb{white-space:nowrap}
#check{position:absolute;left:120px;top:308px;width:840px;display:flex;gap:12px;opacity:0}
.ck{flex:auto;display:flex;align-items:center;justify-content:center;gap:10px;height:62px;border-radius:31px;background:#fff;font-size:30px;font-weight:700;white-space:nowrap;padding:0 14px 4px;box-shadow:0 4px 12px rgba(0,0,0,.1);position:relative}
.dot{position:relative;width:32px;height:32px;border-radius:50%;border:4px solid #A9BCC2;flex:none;top:2px}
.dot i{position:absolute;inset:-4px;border-radius:50%;background:${C.green};transform:scale(0)}.dot svg{position:absolute;inset:-4px;width:32px;height:32px;opacity:0}
#next{position:absolute;left:120px;top:316px;width:840px;padding:28px 36px 36px;border-radius:30px;background:${C.teal};color:#fff;opacity:0}
#next small{display:block;font-size:42px;font-weight:700}#next b{display:block;font-size:68px;line-height:1.3}
#disc{position:absolute;left:120px;top:1290px;width:840px;text-align:center;font-size:32px;font-weight:700;color:#fff;opacity:0}#disc span{display:inline-block;background:${C.ink};padding:10px 28px 14px;border-radius:30px}
${extraCss}`,
    `<div id="badge">สร้างโรงพยาบาล · ${ep}</div>
${checklist ? `<div id="check">${checklist.items.map(([txt], i) => `<div class="ck" id="ck${i}"><span class="dot"><i></i><svg viewBox="0 0 32 32"><path d="M9 17l5 5 9-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${txt}</div>`).join('')}</div>` : ''}
${caps.map(c => `<div class="cap" id="cap-${c.lid}">${c.text.replace('ใครๆ ก็', 'ใครๆ\u00A0ก็').replace('โทร หนึ่ง หก หก เก้า', 'โทร\u00A01669').split(' ').map(phrase).join('')}</div>`).join('\n')}
${extraHtml}
<div id="next"><small>${next.ep} →</small><b>${next.q}</b></div>
<div id="disc"><span>${disclosure}</span></div>`,
    caps.map(c => `tl.fromTo("#cap-${c.lid}",{y:26,opacity:0},{y:0,opacity:1,duration:.22,ease:"power3.out"},${c.a});tl.to("#cap-${c.lid}",{opacity:0,duration:.12},${T(Math.max(c.a + .3, c.b - .12))});`).join('\n') + '\n' +
    (checklist ? `tl.fromTo("#check",{y:-20,opacity:0},{y:0,opacity:1,duration:.35,ease:"power3.out"},${T(checklist.from)});tl.to("#check",{opacity:0,duration:.25},${T(checklist.to)});\n` + checklist.items.map(([, t], i) => `tl.to("#ck${i} i",{scale:1,duration:.3,ease:"back.out(2)"},${T(t)});tl.to("#ck${i} svg",{opacity:1,duration:.15},${T(t + .1)});tl.fromTo("#ck${i}",{scale:1},{scale:1.06,duration:.16,yoyo:true,repeat:1,immediateRender:false},${T(t)});`).join('\n') : '') +
    `\n${extraJs}\ntl.fromTo("#next",{y:40,opacity:0},{y:0,opacity:1,duration:.35,ease:"power3.out"},${T(next.t)});tl.to("#disc",{opacity:1,duration:.3},${T(next.t + .2)});`);

  fs.writeFileSync('index.html', `<!doctype html>
<html lang="th">
<head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920">
<script src="assets/gsap.min.js"></script>
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:#CFE7EE}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1080" data-height="1920">
<video id="bg" class="clip" src="assets/world.mp4" muted playsinline data-start="0" data-duration="${TOTAL}" data-track-index="2" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></video>
${comps.map(([cid, s, d], i) => `<div id="${cid}" data-composition-id="${cid}" data-composition-src="compositions/${cid}.html" data-start="${s}" data-duration="${d}" data-track-index="${i}" data-track-kind="${cid === 'captions' ? 'captions' : 'graphics'}" data-width="1080" data-height="1920"></div>`).join('\n')}
${fs.existsSync('assets/mix.wav') ? `<audio id="mix" src="assets/mix.wav" data-start="0" data-duration="${TOTAL}" data-track-index="3"></audio>` : ''}
</div>
<script>window.__timelines = window.__timelines || {}; window.__timelines["main"] = gsap.timeline({ paused: true });</script>
</body></html>
`);
  const ticks = checklist ? checklist.items.map(([, t]) => ['tick', t]) : [];
  fs.writeFileSync('src/cues.json', JSON.stringify({ total: TOTAL, at, end, chapters: Object.values(chapter), fx: [...cues.fx, ...ticks, ...L.map(l => ['pop', l.t0]), ['end', next.t]].map(([n, t, ...r]) => [n, T(t), ...r]), quiet: (cues.quiet || []).map(q => q.map(T)) }));
  // a plain subtitle file for platforms and for anyone who wants to restyle the captions
  const ts = s => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace('.', ',');
  fs.writeFileSync(`${id}.th.srt`, caps.map((c, i) => `${i + 1}\n${ts(c.a)} --> ${ts(c.b)}\n${c.text}\n`).join('\n'));
  console.log(ep, 'total', TOTAL, 's', lines.length, 'lines', L.length, 'labels');
}
