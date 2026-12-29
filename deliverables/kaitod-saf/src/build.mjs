// Writes index.html and compositions/. Run: node src/build.mjs   (copy lives in the HTML it writes too)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const C = { ink: '#2A1A12', cream: '#FFF1D6', gold: '#FFB21A', deep: '#D97A00', red: '#E4412B', green: '#1E6B4E', sky: '#7FD0E8', night: '#0B2436', skin: '#F2B98A', skin2: '#FFD9BC' };
let ff = '';
for (const w of [400, 700]) for (const [s, r] of [['thai', 'U+0E01-0E5B,U+200C-200D,U+25CC'], ['latin', 'U+0000-00FF,U+2000-206F']])
  ff += `@font-face{font-family:'Kanit';font-weight:${w};src:url('assets/fonts/kanit-${s}-${w}-normal.woff2') format('woff2');unicode-range:${r};}\n`;
const base = ff + `#root{position:absolute;inset:0;overflow:hidden;font-family:'Kanit';color:${C.ink}}
svg.art,canvas.art{position:absolute;left:0;top:0;width:1080px;height:1920px}
svg text{font-family:'Kanit';font-weight:700}
.l,.k{position:absolute;left:120px;white-space:nowrap;line-height:1.35}
.l{top:306px;font-size:58px;font-weight:400}
.k{top:378px;font-size:100px;font-weight:700}
.src{position:absolute;left:120px;font-size:30px;line-height:1.4;white-space:nowrap}
`;
const scenes = [];
// Narrated cut (default): each scene's own clock is bent so picture changes land on the spoken line. Pairs are [scene time, film time].
// node src/build.mjs --no-voice gives the 66 s version without narration.
const VOICE = !process.argv.includes('--no-voice');
const WARP = VOICE ? {
  ask: [[1.2, 2.6], [2.6, 4.1], [3.6, 5]], hero: [[2.3, 2.75], [2.7, 3.15]], stall: [[2.75, 2.95], [5.6, 6.1]], sell: [[1.7, 2.15], [4.3, 4.85], [4.8, 5.35]],
  refine: [[3.05, 3.6], [5.36, 6.1], [5.8, 6.54]], fuel: [[3, 3.35], [5.8, 7.1]], eat: [[2.1, 2.85], [4.3, 5.3], [5.9, 7]], loop: [[2.7, 3], [5.76, 5.95], [6.2, 6.39]],
  pct: [[.48, .48], [.5, 1.7], [1.05, 2.25], [1.1, 2.6], [4.8, 6.4]], end: [[3.9, 3.9], [6.2, 7.2]],
} : {};
function scene(id, dur, css, html, js, pre = '') {
  const w = [[0, 0], ...(WARP[id] || [[dur, dur]])];
  scenes.push([id, w.at(-1)[1], w]);
  fs.writeFileSync(`compositions/${id}.html`, `<template>
<style>
${base}${css}</style>
<div id="root" data-composition-id="${id}" data-width="1080" data-height="1920">
${html}
</div>
${pre}<script>
const tl = gsap.timeline({ paused: true });
const up = (s, at) => tl.fromTo(s, { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: "power4.out" }, at);
const out = (s, at) => tl.to(s, { opacity: 0, duration: 0.16, ease: "power1.in" }, at);
const pop = (s, o, at) => tl.fromTo(s, { scale: 0, svgOrigin: o }, { scale: 1, duration: 0.45, ease: "back.out(1.7)" }, at);
${js}
${WARP[id] ? `const film = gsap.timeline({ paused: true });
${w.slice(1).map((p, i) => `film.fromTo(tl, { time: ${w[i][0]} }, { time: ${p[0]}, duration: ${+(p[1] - w[i][1]).toFixed(3)}, ease: "none", immediateRender: false }, ${w[i][1]});`).join("\n")}
window.__timelines["${id}"] = film;` : `window.__timelines["${id}"] = tl;`}
</script>
</template>
`);
}
const svg = (id, body) => `<svg class="art" id="${id}" viewBox="0 0 1080 1920" data-layout-ignore>${DEFS(id)}${body}</svg>`;
const DEFS = p => `<defs><linearGradient id="${p}-oil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD463"/><stop offset="1" stop-color="#F29200"/></linearGradient>
<linearGradient id="${p}-old" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A65A12"/><stop offset="1" stop-color="#5A2A08"/></linearGradient>
<linearGradient id="${p}-hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCE6EA"/></linearGradient></defs>`;
const g = (tf, body, id = '') => `<g transform="${tf}"><g${id ? ` id="${id}"` : ''}>${body}</g></g>`;
// ---- props (all original drawings; no real brands) ----
const drop = (p, fill = 'oil', id = 'drop') => `<path d="M0-150C48-70 100-20 100 45A100 100 0 1 1-100 45C-100-20-48-70 0-150Z" fill="url(#${p}-${fill})"/><path d="M-62 40A62 62 0 0 0-20 100" fill="none" stroke="#FFF6DA" stroke-width="16" stroke-linecap="round" opacity=".85"/>
<g id="${id}-eyes"><ellipse cx="-30" cy="30" rx="13" ry="17" fill="${C.ink}"/><ellipse cx="34" cy="30" rx="13" ry="17" fill="${C.ink}"/><circle cx="-26" cy="24" r="5" fill="#fff"/><circle cx="38" cy="24" r="5" fill="#fff"/></g><path d="M-14 62Q2 78 18 62" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`;
const leg = `<path d="M-20 60L-46 150" stroke="#FFF6E6" stroke-width="26" stroke-linecap="round"/><circle cx="-56" cy="150" r="17" fill="#FFF6E6"/><circle cx="-38" cy="162" r="17" fill="#FFF6E6"/><path d="M-62 40C-92-40-40-122 34-112C104-102 108-14 62 30C30 62-28 92-62 40Z" fill="#C9701A"/><path d="M-40 10C-52-40-10-84 34-80" fill="none" stroke="#F2A541" stroke-width="18" stroke-linecap="round"/><circle cx="30" cy="-20" r="9" fill="#8E470B"/><circle cx="-6" cy="22" r="8" fill="#8E470B"/><circle cx="54" cy="-52" r="7" fill="#8E470B"/>`;
const chicken = (id) => `<g id="${id}-wl"><path d="M-120 20C-230-30-280 30-250 90C-200 120-150 110-110 80Z" fill="#FFE3B0"/></g><g id="${id}-wr"><path d="M120 20C230-30 280 30 250 90C200 120 150 110 110 80Z" fill="#FFE3B0"/></g>
<path d="M-40-170C-60-230-10-240-6-200C0-250 50-240 40-196C80-226 96-180 56-150Z" fill="${C.red}"/><ellipse cx="0" cy="20" rx="150" ry="180" fill="#FFF8E8"/><path d="M-50 200v50m-24 0h48M50 200v50m-24 0h48" stroke="${C.deep}" stroke-width="14" stroke-linecap="round" fill="none"/>
<rect x="-128" y="-82" width="256" height="30" rx="8" fill="#6B3B17"/><circle cx="-52" cy="-62" r="46" fill="#BFE9F5" stroke="#6B3B17" stroke-width="14"/><circle cx="52" cy="-62" r="46" fill="#BFE9F5" stroke="#6B3B17" stroke-width="14"/><circle cx="-46" cy="-58" r="15" fill="${C.ink}"/><circle cx="46" cy="-58" r="15" fill="${C.ink}"/><path d="M-26-10L26-10L0 34Z" fill="${C.gold}"/><path d="M-10 36Q0 66 12 36" fill="${C.red}"/>`;
const plane = (p, extra = '') => `<path d="M-300 10L-420-150L-340-150L-200-20Z" fill="${C.gold}"/><path d="M-330 40C-300-50-180-70 0-70H230C330-70 400-20 400 20C400 60 330 80 230 80H-180C-260 80-330 70-330 40Z" fill="url(#${p}-hull)"/><path d="M300-52C350-42 384-18 394 4H290Z" fill="#23506B"/>${[...Array(7)].map((_, i) => `<circle cx="${-170 + i * 62}" cy="-14" r="15" fill="#23506B"/>`).join('')}<path d="M-330 44C-200 60 200 60 398 28C392 62 330 80 230 80H-180C-260 80-326 72-330 44Z" fill="${C.gold}"/>${extra}<path d="M60 50L-120 230L-30 230L190 50Z" fill="#C7D5DB"/>`;
const person = (id, o) => `${o.back || ''}<path d="M-170 420C-170 230-110 170 0 170C110 170 170 230 170 420Z" fill="${o.shirt}"/>${o.apron || ''}<rect x="-38" y="96" width="76" height="96" rx="34" fill="${o.shade}"/><circle cx="-122" cy="10" r="26" fill="${o.skin}"/><circle cx="122" cy="10" r="26" fill="${o.skin}"/><rect x="-122" y="-120" width="244" height="256" rx="112" fill="${o.skin}"/>
<g id="${id}-eyes"><ellipse cx="-48" cy="6" rx="15" ry="20" fill="${C.ink}"/><ellipse cx="48" cy="6" rx="15" ry="20" fill="${C.ink}"/><circle cx="-43" cy="-1" r="6" fill="#fff"/><circle cx="53" cy="-1" r="6" fill="#fff"/></g><circle cx="-80" cy="52" r="20" fill="#F2836B" opacity=".55"/><circle cx="80" cy="52" r="20" fill="#F2836B" opacity=".55"/><path d="M-70-34Q-48-50-26-36M26-36Q48-50 70-34" stroke="${o.hairc}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-34 62Q0 104 34 62Z" fill="#8A2C1C"/>${o.hair}`;
const nuan = id => person(id, { skin: C.skin, shade: '#DE9E6E', shirt: '#F7F1E4', hairc: '#3B2A22', apron: `<path d="M-96 420V260Q0 300 96 260V420Z" fill="${C.green}"/><text x="0" y="350" font-size="38" fill="${C.cream}" text-anchor="middle">เจ๊นวล</text>`, back: '<circle cx="0" cy="-190" r="66" fill="#3B2A22"/><rect x="-146" y="-110" width="292" height="230" rx="100" fill="#3B2A22"/>', hair: `<path d="M-126-20C-130-140-60-160 0-160C60-160 130-140 126-20C96-60 60-84 0-84C-60-84-96-60-126-20Z" fill="#3B2A22"/><path d="M-132-66Q0-140 132-66L128-112Q0-190-128-112Z" fill="${C.red}"/><path d="M116-100l58-34-8 44 34 26-64-4Z" fill="${C.red}"/><circle cx="-124" cy="50" r="13" fill="${C.gold}"/><circle cx="124" cy="50" r="13" fill="${C.gold}"/>` });
const may = id => person(id, { skin: C.skin2, shade: '#EDBD9A', shirt: '#4E8FD0', hairc: '#22201F', apron: '<rect x="-170" y="410" width="340" height="560" fill="#4E8FD0"/><path d="M-110 200L-60 420M110 200L60 420" stroke="#C65A1E" stroke-width="26"/>', back: '<rect x="-138" y="-90" width="276" height="300" rx="80" fill="#22201F"/>', hair: `<path d="M-122 0C-120-90-50-104 0-104C50-104 120-90 122 0C100-40 60-60 0-60C-60-60-100-40-122 0Z" fill="#22201F"/><ellipse cx="0" cy="-88" rx="206" ry="34" fill="#F2D08A"/><path d="M-112-92C-108-200 108-200 112-92Z" fill="#F2D08A"/><path d="M-113-98Q0-66 113-98L112-124Q0-92-112-124Z" fill="${C.red}"/>` });
const arm = (id, col, skin, tf, extra = '') => g(tf, `<path d="M0 0L0 150" stroke="${col}" stroke-width="62" stroke-linecap="round"/><path d="M0 130L0 210" stroke="${skin}" stroke-width="46" stroke-linecap="round"/><circle cx="0" cy="222" r="34" fill="${skin}"/>${extra}`, id);
const sign = (id, x, y, a, b, w = 400) => g(`translate(${x} ${y})`, `<rect width="${w}" height="${b ? 118 : 84}" rx="14" fill="${C.green}"/><rect x="7" y="7" width="${w - 14}" height="${b ? 104 : 70}" rx="9" fill="none" stroke="${C.cream}" stroke-width="3"/><text x="${w / 2}" y="${b ? 58 : 57}" font-size="44" fill="${C.cream}" text-anchor="middle">${a}</text>${b ? `<text x="${w / 2}" y="98" font-size="29" style="font-weight:400" fill="${C.cream}" text-anchor="middle">${b}</text>` : ''}`, id);
const stars = n => [...Array(n)].map((_, i) => `<circle cx="${(i * 397) % 1080}" cy="${(i * 683) % 1900}" r="${1.5 + i % 3}" fill="#FFE9BE" opacity="${.3 + (i % 4) * .15}"/>`).join('');
const cloud = (x, y, s, id) => g(`translate(${x} ${y}) scale(${s})`, '<path d="M-150 40a55 55 0 0 1 20-106a85 85 0 0 1 160-20a70 70 0 0 1 110 60a40 40 0 0 1 0 66Z" fill="#fff" opacity=".92"/>', id);
// oil wave that floods the frame at chapter changes
const wave = id => `<svg class="art" id="${id}" viewBox="0 0 1080 1920" data-layout-ignore><path d="M0 0Q135-90 270 0T540 0T810 0T1080 0V2100H0Z" fill="${C.gold}"/><path d="M0 60Q135-30 270 60T540 60T810 60T1080 60V2100H0Z" fill="#F29200"/></svg>`;
const flood = (id, at) => `tl.fromTo("#${id}",{y:2020},{y:-20,duration:0.42,ease:"power3.in"},${at});`;
const drain = id => `tl.fromTo("#${id}",{y:-20},{y:2060,duration:0.45,ease:"power3.out"},0);`;
const cap = (l, k, i = '') => `<div class="l" id="l${i}">${l}</div><div class="k" id="k${i}">${k}</div>`;
const GL = '<script src="assets/globe.min.js"></script>\n';

// 1 HOOK
const tank = p => `<path d="M-250 6H150V66H-190C-230 66-250 50-250 30Z" transform="translate(30 0)" fill="${C.night}"/><path d="M-220 30H180V66H-160C-200 66-220 50-220 30Z" fill="url(#${p}-oil)"/>`;
scene('hook', 3.2, `#root{background:${C.night};color:${C.cream}}#k{color:${C.gold}}`,
  `<canvas class="art" id="gl" width="1080" height="1920"></canvas>` + cap('ในถังเครื่องบินลำนี้', 'มีน้ำมันทอดไก่') +
  svg('hk', g('translate(500 1010) rotate(-9) scale(1.05)', `<g id="hk-pl">${plane('hk', `<rect x="-190" y="-40" width="400" height="112" rx="42" fill="${C.night}"/><clipPath id="hk-c"><rect x="-190" y="-40" width="400" height="112" rx="42"/></clipPath><g clip-path="url(#hk-c)"><g id="hk-oil"><path d="M-420 0Q-345-22-270 0T-120 0T30 0T180 0T330 0T480 0V120H-420Z" fill="url(#hk-oil)"/></g></g><g transform="translate(10 6) scale(.42)"><g id="hk-leg">${leg}</g></g><rect x="-190" y="-40" width="400" height="112" rx="42" fill="none" stroke="#FFF" stroke-width="9"/>`)}</g>`)),
  `const view=Globe.create(document.querySelector("#gl")),s={t:0},draw=()=>view.draw({lon:78+s.t*9,lat:14,dist:4.6,shift:-330});
tl.fromTo(s,{t:0},{t:3.2,duration:3.2,ease:"none",onUpdate:draw},0);draw();
tl.fromTo("#hk-pl",{x:-70,y:20,scale:.94},{x:26,y:-18,scale:1.06,duration:3.2,ease:"sine.out"},0);
tl.fromTo("#hk-oil",{x:0},{x:150,duration:3.2,ease:"none"},0);
tl.fromTo("#hk-leg",{rotation:-28,y:-12},{rotation:22,y:14,duration:0.9,ease:"sine.inOut",repeat:2,yoyo:true},0);
tl.fromTo("#k",{scale:1.14,transformOrigin:"0% 50%"},{scale:1,duration:0.3,ease:"power4.out"},0.05);`, GL);

// 2 NUMBER
scene('num', 4, `#root{background:${C.gold}}#n{position:absolute;left:124px;top:440px;font-size:172px;font-weight:700;line-height:1.2;letter-spacing:-7px;font-variant-numeric:tabular-nums}#u{position:absolute;left:120px;top:640px;font-size:76px;font-weight:700}#w{position:absolute;left:120px;top:780px;font-size:50px;line-height:1.4}`,
  svg('nm', `<g id="nm-w"><path d="M0 1240Q135 1180 270 1240T540 1240T810 1240T1080 1240T1350 1240V1920H0Z" fill="#F29200"/></g>${[...Array(5)].map((_, i) => `<g transform="translate(${180 + i * 180} ${1420 + (i % 2) * 130}) scale(.62)"><g class="nm-l">${leg}</g></g>`).join('')}`) +
  `<div class="l" id="l">โรงงานในไทยผลิตได้</div><div id="n">1,000,000</div><div id="u">ลิตรต่อวัน</div><div id="w">เชื้อเพลิงเครื่องบิน<br>จากน้ำมันพืชใช้แล้ว</div><div class="src" id="s" style="top:950px">กำลังผลิต BSGF, พ.ค. 2569</div>`,
  `up("#l",0.02);const o={v:0},n=document.querySelector("#n");
tl.fromTo(o,{v:0},{v:1000000,duration:1.1,ease:"power3.out",onUpdate:()=>{n.textContent=Math.round(o.v/1000)*1000===0?"0":(Math.round(o.v/1000)*1000).toLocaleString("en-US")}},0.1);
tl.fromTo("#n",{scale:.9,transformOrigin:"0% 50%"},{scale:1,duration:1.1,ease:"power3.out"},0.1);
up("#u",0.7);up("#w",1.3);up("#s",1.6);
tl.fromTo("#nm-w",{x:0},{x:-270,duration:4,ease:"none"},0);
tl.fromTo(".nm-l",{y:260,rotation:-20},{y:0,rotation:14,duration:1,ease:"back.out(1.4)",stagger:.09},0.2);
tl.to(".nm-l",{y:-26,rotation:-8,duration:1.5,ease:"sine.inOut",stagger:.09},1.5);`);

// 3 QUESTION
scene('ask', 3.6, `#root{background:${C.sky}}`,
  svg('ak', cloud(220, 900, 1, 'ak-c1') + cloud(860, 1180, 1.25, 'ak-c2') + cloud(300, 1560, 1.4, 'ak-c3') + g('translate(520 1130) scale(1.35)', chicken('ak'), 'ak-b')) + cap('แล้วมันขึ้นไปได้ยังไง?', 'ไก่บินเองเหรอ?'),
  `up("#l",0.02);up("#k",1.2);
tl.fromTo("#ak-b",{y:760},{y:0,duration:0.7,ease:"back.out(1.3)"},0.25);
tl.fromTo("#ak-wl",{rotation:-24,svgOrigin:"-110 50"},{rotation:30,duration:0.13,ease:"sine.inOut",repeat:15,yoyo:true},0.25);
tl.fromTo("#ak-wr",{rotation:24,svgOrigin:"110 50"},{rotation:-30,duration:0.13,ease:"sine.inOut",repeat:15,yoyo:true},0.25);
tl.to("#ak-b",{y:-40,duration:1.1,ease:"sine.inOut"},1);
tl.to("#ak-b",{y:1100,rotation:38,duration:0.7,ease:"power2.in"},2.6);
tl.to(["#ak-c1","#ak-c2","#ak-c3"],{y:180,duration:2.3,ease:"none"},0.2);tl.to(["#ak-c1","#ak-c2","#ak-c3"],{y:-900,duration:0.7,ease:"power2.in"},2.6);`);

// 4 HERO
scene('hero', 2.7, `#root{background:${C.night};color:${C.cream}}#k{color:${C.gold}}`,
  svg('hr', `<g id="hr-r">${[...Array(16)].map((_, i) => `<path d="M540 1080L${540 + 1600 * Math.cos(i * Math.PI / 8)} ${1080 + 1600 * Math.sin(i * Math.PI / 8)}L${540 + 1600 * Math.cos(i * Math.PI / 8 + .16)} ${1080 + 1600 * Math.sin(i * Math.PI / 8 + .16)}Z" fill="#14384F"/>`).join('')}</g>` + g('translate(540 1080) scale(2.3)', drop('hr'), 'hr-d')) + cap('งั้นลองตาม', 'น้ำมันหยดนี้'),
  `up("#l",0.05);up("#k",0.3);
tl.fromTo("#hr-d",{y:-620,scaleY:1.25,scaleX:.85,svgOrigin:"0 0"},{y:0,scaleY:1.25,scaleX:.85,duration:0.32,ease:"power2.in"},0);
tl.to("#hr-d",{scaleY:.78,scaleX:1.16,duration:0.1,ease:"power2.out"},0.32);tl.to("#hr-d",{scaleY:1,scaleX:1,duration:0.6,ease:"elastic.out(1,0.45)"},0.42);
tl.fromTo("#hr-r",{rotation:0,svgOrigin:"540 1080"},{rotation:20,duration:3,ease:"none"},0);
tl.to("#drop-eyes",{scaleY:.1,svgOrigin:"2 30",duration:0.07,repeat:1,yoyo:true},1.6);
tl.to("#hr-d",{scale:9,duration:0.4,ease:"power3.in"},2.3);`);

// 5 STALL
const stall = p => `<rect x="0" y="0" width="1080" height="1920" fill="#FCE2B4"/><path d="M0 1010h1080v40H0Z" fill="#EFC98C"/><rect x="60" y="560" width="960" height="118" rx="18" fill="${C.red}"/><text x="500" y="642" font-size="72" fill="${C.cream}" text-anchor="middle">ไก่ทอดเจ๊นวล</text>${[...Array(8)].map((_, i) => `<path d="M${40 + i * 125} 678h125v70a62.500 62.500 0 0 1-125 0Z" fill="${i % 2 ? C.cream : C.green}"/>`).join('')}`;
const counter = p => `<rect x="0" y="1400" width="1080" height="520" fill="#8C4A1D"/><rect x="0" y="1400" width="1080" height="34" fill="#B4662C"/><path d="M0 1560h1080M0 1720h1080" stroke="#75390F" stroke-width="8"/>`;
const wok = (p, f) => `<path d="M-250 0A250 170 0 0 0 250 0Z" fill="#33302E"/><ellipse cx="0" cy="0" rx="250" ry="52" fill="#4A4643"/><ellipse cx="0" cy="4" rx="222" ry="40" fill="url(#${p}-${f})"/>`;
scene('stall', 5.6, `#k,#k2{color:${C.red}}`,
  svg('st', `<g id="st-cam">${stall('st')}${g('translate(330 1010)', nuan('nu'), 'nu-b')}${counter('st')}${g('translate(690 1360)', wok('st', 'oil') + `<g id="st-old"><ellipse cx="0" cy="4" rx="222" ry="40" fill="url(#st-old)"/></g><g id="st-bub">${[...Array(9)].map((_, i) => `<circle cx="${-170 + i * 42}" cy="${(i * 17) % 30 - 8}" r="${7 + i % 3 * 4}" fill="#FFE8A8" opacity=".8"/>`).join('')}</g>`)}${[0, 1, 2].map(i => `<g transform="translate(${590 + i * 100} 1330) scale(.72)"><g class="st-l">${leg}</g></g>`).join('')}${arm('nu-a', '#F7F1E4', C.skin, 'translate(440 1240) rotate(-62)', '<path d="M0 226L-10 420" stroke="#8D9499" stroke-width="14" stroke-linecap="round"/><ellipse cx="-12" cy="440" rx="46" ry="26" fill="#A9B1B6"/>')}${sign('st-s', 560, 880, 'หาดใหญ่', 'จ.สงขลา', 280)}</g>`) +
  cap('จุดแรก ร้านไก่ทอด', 'ของเจ๊นวล') + cap('ทอดจนน้ำมันดำ', 'ใช้ต่อไม่ได้แล้ว', '2') + wave('wv'),
  `${drain('wv')}up("#l",0.3);up("#k",0.5);out(["#l","#k"],2.75);up("#l2",2.95);up("#k2",3.2);
pop("#st-s","140 59",0.9);
tl.fromTo("#st-cam",{scale:1.1,svgOrigin:"540 800"},{scale:1,duration:2.6,ease:"power2.out"},0);tl.to("#st-cam",{scale:1.12,svgOrigin:"760 860",duration:2.6,ease:"power2.inOut"},3);
tl.fromTo("#nu-a",{rotation:-9},{rotation:11,duration:0.42,ease:"sine.inOut",repeat:12,yoyo:true},0);
tl.fromTo("#nu-b",{y:6},{y:-6,duration:0.84,ease:"sine.inOut",repeat:5,yoyo:true},0);
tl.fromTo(".st-l",{y:14,rotation:-7},{y:-14,rotation:9,duration:0.36,ease:"sine.inOut",stagger:.1,repeat:3,yoyo:true},0);
tl.to(".st-l",{y:-2300,duration:0.45,ease:"power2.in",stagger:.07},2.75);
tl.fromTo("#st-old",{opacity:0},{opacity:1,duration:1.1,ease:"none"},2.9);
tl.fromTo("#st-bub",{y:4,opacity:.9},{y:-8,opacity:.5,duration:0.2,ease:"sine.inOut",repeat:24,yoyo:true},0);`);

// 6 SELL
const can = (p, f) => `<rect x="-130" y="-190" width="260" height="380" rx="34" fill="#FFFFFF" opacity=".7"/><rect x="-112" y="-96" width="224" height="268" rx="22" fill="url(#${p}-${f})"/><rect x="-130" y="-190" width="260" height="380" rx="34" fill="none" stroke="#B9C7CC" stroke-width="12"/><rect x="-46" y="-240" width="92" height="58" rx="12" fill="${C.red}"/>`;
scene('sell', 4.8, `#root{background:#F9D694}#k{color:${C.red}}#k2{color:${C.green}}`,
  svg('sl', `<rect y="1500" width="1080" height="420" fill="#C98B45"/><g id="sl-pan">${g('translate(540 1500)', `<rect x="-250" y="-210" width="500" height="210" rx="30" fill="${C.green}"/><circle cx="0" cy="-104" r="82" fill="${C.cream}"/>${[...Array(9)].map((_, i) => `<path d="M0-70V-58" stroke="${C.ink}" stroke-width="6" transform="translate(0 -104) rotate(${-120 + i * 30})"/>`).join('')}<g transform="translate(0 -104)"><g id="sl-n"><path d="M0 14L0-58" stroke="${C.red}" stroke-width="10" stroke-linecap="round"/></g><circle r="11" fill="${C.ink}"/></g><rect x="-290" y="-250" width="580" height="44" rx="16" fill="#8D9499"/>`)}${g('translate(540 1052)', can('sl', 'old') + `<g transform="translate(0 40) scale(.62)">${drop('sl', 'oil', 'sd')}</g>`, 'sl-can')}</g>${[...Array(7)].map((_, i) => `<g transform="translate(${190 + i * 92} ${1590 + (i % 2) * 70})"><g class="sl-c"><ellipse rx="62" ry="62" fill="${C.gold}" stroke="${C.deep}" stroke-width="9"/><text y="24" font-size="66" fill="${C.deep}" text-anchor="middle">฿</text></g></g>`).join('')}`) +
  cap('แต่เจ๊', 'ไม่เททิ้ง') + cap('มีคนรับซื้อ กิโลละ', 'ราว 20 บาท', '2') + `<div class="src" id="s" style="top:525px">ราคา มี.ค. 2569 ขึ้นลงตามตลาด</div>`,
  `up("#l",0.5);up("#k",0.62);out(["#l","#k"],1.7);up("#l2",1.88);up("#k2",2.05);up("#s",2.35);
tl.fromTo("#sl-can",{y:-900,rotation:-8},{y:0,rotation:0,duration:0.42,ease:"power2.in"},0.15);tl.fromTo("#sl-pan",{y:0},{y:16,duration:0.08,repeat:3,yoyo:true},0.57);
tl.fromTo("#sl-n",{rotation:-120,svgOrigin:"0 0"},{rotation:52,duration:1.1,ease:"elastic.out(1,0.4)"},0.57);
tl.fromTo(".sl-c",{y:-1900,rotation:-200},{y:0,rotation:0,duration:0.6,ease:"bounce.out",stagger:.07},1.85);
tl.to("#sd-eyes",{scaleY:.1,svgOrigin:"2 30",duration:0.07,repeat:1,yoyo:true},1.3);
tl.to("#sl-can",{x:1000,duration:0.5,ease:"power3.in"},4.3);`);

// 7 ROAD
const palm = (x, s) => `<g transform="translate(${x} 1400) scale(${s})"><path d="M0 0C10-120-6-220 10-330" stroke="#8C5A2B" stroke-width="26" fill="none"/>${[-70, -30, 10, 50, 100, 150].map(a => `<path d="M10-330q90-60 170 20q-90-20-170-20Z" fill="${C.green}" transform="rotate(${a - 120} 10 -330)"/>`).join('')}</g>`;
scene('road', 3.4, `#root{background:#A9E0E6}`,
  svg('rd', `<circle cx="830" cy="760" r="110" fill="#FFE39A"/><g id="rd-h">${[0, 1, 2, 3].map(i => `<ellipse cx="${200 + i * 560}" cy="1420" rx="420" ry="${220 + i % 2 * 70}" fill="#6DB58A"/>`).join('')}</g><rect y="1400" width="1080" height="520" fill="#4C8F64"/><g id="rd-p">${[0, 1, 2, 3, 4, 5].map(i => palm(120 + i * 520, .9 + i % 2 * .25)).join('')}</g><rect y="1430" width="1080" height="260" fill="#4A4D55"/><g id="rd-d">${[...Array(18)].map((_, i) => `<rect x="${i * 220}" y="1550" width="120" height="16" rx="8" fill="${C.cream}"/>`).join('')}</g>` +
    g('translate(520 1400)', `<rect x="-420" y="-270" width="560" height="260" rx="120" fill="${C.cream}"/><rect x="-420" y="-160" width="560" height="50" fill="${C.gold}"/><text x="-140" y="-180" font-size="50" fill="${C.ink}" text-anchor="middle">น้ำมันพืชใช้แล้ว</text><path d="M170-20V-250H300C350-250 370-160 400-120V-20Z" fill="${C.red}"/><path d="M230-215H296C326-215 340-160 352-130H230Z" fill="#CDEFF7"/><g transform="translate(284 -150) scale(.36)">${drop('rd', 'oil', 'rdd')}</g><rect x="-440" y="-30" width="850" height="36" rx="14" fill="#33302E"/>${[-310, -170, 290].map(x => `<g transform="translate(${x} 26)"><circle r="66" fill="#22201F"/><g class="rd-w"><circle r="34" fill="#C9D2D6"/><path d="M-34 0H34M0-34V34" stroke="#7C868B" stroke-width="9"/></g></g>`).join('')}`, 'rd-t')) + cap('หยดน้ำมัน นั่งรถ', 'เข้ากรุงเทพฯ'),
  `up("#l",0.02);up("#k",0.25);
tl.fromTo("#rd-t",{x:-1100},{x:0,duration:0.7,ease:"power3.out"},0);tl.fromTo("#rd-t",{y:0},{y:-9,duration:0.14,ease:"sine.inOut",repeat:19,yoyo:true},0.7);tl.to("#rd-t",{x:1200,duration:0.45,ease:"power3.in"},2.95);
tl.fromTo(".rd-w",{rotation:0,svgOrigin:"0 0"},{rotation:1500,duration:3.4,ease:"none"},0);
tl.fromTo("#rd-d",{x:0},{x:-2200,duration:3.4,ease:"none"},0);tl.fromTo("#rd-p",{x:0},{x:-1500,duration:3.4,ease:"none"},0);tl.fromTo("#rd-h",{x:0},{x:-420,duration:3.4,ease:"none"},0);`);

// 8 REFINERY
const st8 = [['กรอง', 420], ['เติมไฮโดรเจน', 760], ['กลั่น', 1100]];
scene('refine', 5.8, `#root{background:#123B52;color:${C.cream}}#k2{color:${C.gold}}`,
  svg('rf', `<g id="rf-cam"><rect x="-600" y="1560" width="3000" height="900" fill="#0B2A3C"/>${[-60, 1180, 1500].map((x, i) => `<rect x="${x}" y="${900 + i * 60}" width="120" height="800" rx="40" fill="#1B4D68"/>`).join('')}
<path d="M-400 1240H1900" stroke="#8FB3C2" stroke-width="86"/><path d="M-400 1240H1900" stroke="#D8EDF4" stroke-width="58"/><g id="rf-fl"><path d="M-400 1240H1900" stroke="${C.gold}" stroke-width="46" stroke-dasharray="70 26"/></g>
${[0, 1, 2].map(i => `<g transform="translate(${130 + i * 560} 1240)"><g class="rf-m"><rect x="-150" y="-250" width="300" height="480" rx="${i === 1 ? 150 : 40}" fill="${[C.green, '#4E8FD0', C.red][i]}"/><rect x="-104" y="-110" width="208" height="220" rx="104" fill="#FFF6E0"/><rect x="-150" y="240" width="300" height="100" fill="#8FB3C2"/><text y="-150" font-size="${i === 1 ? 40 : 58}" fill="#fff" text-anchor="middle">${['กรอง', 'เติมไฮโดรเจน', 'กลั่น'][i]}</text></g></g>`).join('')}
${g('translate(130 1240) scale(.62)', `<g id="rf-b">${drop('rf', 'old', 'rfo')}</g><g id="rf-n">${drop('rf', 'oil', 'rfn')}</g>`, 'rf-d')}</g>` + sign('rf-s', 120, 700, 'โรงกลั่น', 'กรุงเทพฯ', 280)) +
  cap('ที่โรงกลั่น น้ำมันเก่าถูก', 'ทำความสะอาด') + cap('แล้วกลายเป็น', 'น้ำมันเครื่องบิน', '2') + wave('wv'),
  `up("#l",0.02);up("#k",0.2);out(["#l","#k"],3.05);up("#l2",3.25);up("#k2",3.5);pop("#rf-s","140 59",0.35);
tl.fromTo("#rf-cam",{x:410},{x:410,duration:0.7},0);tl.to("#rf-cam",{x:-150,duration:0.8,ease:"power2.inOut"},1);tl.to("#rf-cam",{x:-710,duration:0.8,ease:"power2.inOut"},2.3);
tl.fromTo("#rf-d",{x:-900},{x:0,duration:0.7,ease:"power2.out"},0);tl.to("#rf-d",{x:903,duration:0.8,ease:"power2.inOut"},1);tl.to("#rf-d",{x:1806,duration:0.8,ease:"power2.inOut"},2.3);
tl.fromTo("#rf-n",{opacity:0},{opacity:1,duration:0.5},2);tl.to("#rf-d",{scale:1.35,transformOrigin:"50% 50%",duration:0.5,ease:"back.out(2)"},3.35);
tl.fromTo(".rf-m",{scaleY:1,transformOrigin:"50% 100%"},{scaleY:1.03,duration:0.25,ease:"sine.inOut",repeat:21,yoyo:true},0);
tl.fromTo("#rf-fl",{x:-192},{x:384,duration:5.8,ease:"none"},0);tl.to("#rfn-eyes",{scaleY:.1,svgOrigin:"2 30",duration:0.07,repeat:1,yoyo:true},4.1);
${flood('wv', 5.36)}`);

// 9 AIRPORT: blending
scene('fuel', 5.8, `#root{background:#FFD9A0}#k{color:${C.red}}#k2{color:${C.green}}`,
  svg('ap', `<circle cx="850" cy="820" r="130" fill="#FF9F5A"/><path d="M0 1180V1060H90V1010H170V1090H260V980H330V1070H470V1030H560V1100H680V990H740V1060H860V1020H930V1090H1080V1180Z" fill="#F2B777"/><rect y="1180" width="1080" height="740" fill="#6B6F78"/><path d="M0 1700h1080" stroke="${C.cream}" stroke-width="16" stroke-dasharray="110 70"/>` +
    g('translate(500 1130) scale(1.12)', plane('ap', `<clipPath id="ap-c"><rect x="-200" y="-52" width="420" height="128" rx="42"/></clipPath><rect x="-200" y="-52" width="420" height="128" rx="42" fill="${C.night}"/><g clip-path="url(#ap-c)"><rect id="ap-j" x="-200" y="-4" width="420" height="90" fill="#8CC7E6"/><g id="ap-o"><rect x="-200" y="-34" width="420" height="32" fill="url(#ap-oil)"/></g></g><rect x="-200" y="-52" width="420" height="128" rx="42" fill="none" stroke="#fff" stroke-width="9"/>`) + '<path d="M-150 80v110M250 80v110" stroke="#7C868B" stroke-width="16"/><circle cx="-150" cy="206" r="34" fill="#22201F"/><circle cx="250" cy="206" r="34" fill="#22201F"/>', 'ap-pl') +
    g('translate(300 1560)', `<rect x="-230" y="-150" width="330" height="140" rx="60" fill="${C.cream}"/><path d="M110-10V-150H190L240-80V-10Z" fill="${C.green}"/><circle cx="-140" cy="4" r="44" fill="#22201F"/><circle cx="160" cy="4" r="44" fill="#22201F"/>`, 'ap-tr') +
    `<path id="ap-h" d="M400 1470C560 1480 610 1420 600 1260" stroke="#22201F" stroke-width="20" fill="none"/><g id="ap-dr"><g transform="translate(600 1330) scale(.42)">${drop('ap', 'oil', 'apd')}</g></g>` +
    g('translate(180 1770)', `<rect width="46" height="46" rx="10" fill="#8CC7E6"/><text x="62" y="38" font-size="38" fill="${C.cream}" style="font-weight:400">น้ำมันปกติ</text><rect x="310" width="46" height="46" rx="10" fill="${C.gold}"/><text x="372" y="38" font-size="38" fill="${C.cream}" style="font-weight:400">จากน้ำมันใช้แล้ว</text>`, 'ap-lg') + sign('ap-s', 120, 700, 'สุวรรณภูมิ', '', 300)) +
  cap('ผสมกับน้ำมันปกติ', 'แล้วเติมเข้าถัง') + cap('ก.ค. 2569 เที่ยวแรกบินไป', 'สิงคโปร์', '2') + wave('wv'),
  `${drain('wv')}up("#l",0.25);up("#k",0.45);out(["#l","#k"],3);up("#l2",3.2);up("#k2",3.45);pop("#ap-s","150 42",0.6);
tl.fromTo("#ap-h",{strokeDasharray:460,strokeDashoffset:460},{strokeDashoffset:0,duration:0.5,ease:"power2.out"},0.6);
tl.fromTo("#ap-dr",{y:120,opacity:0},{y:0,opacity:1,duration:0.4,ease:"power2.out"},0.9);tl.to("#ap-dr",{y:-170,scale:.4,transformOrigin:"50% 50%",opacity:0,duration:0.5,ease:"power2.in"},1.5);
tl.fromTo("#ap-j",{y:100},{y:0,duration:1.2,ease:"power1.out"},0.5);tl.fromTo("#ap-o",{scaleY:0,transformOrigin:"50% 100%"},{scaleY:1,duration:0.7,ease:"back.out(2)"},1.9);
out(["#ap-h","#ap-lg"],3.1);tl.to("#ap-tr",{x:-700,duration:0.6,ease:"power2.in"},3.1);
tl.to("#ap-pl",{x:-90,duration:0.6,ease:"power2.inOut"},3.2);tl.to("#ap-pl",{x:1300,y:-620,rotation:-17,duration:1.6,ease:"power2.in"},3.9);`);

// 10 GLOBE
const mini = `<g transform="scale(.3)">${plane('g2')}</g>`;
scene('fly', 4.4, `#root{background:${C.night};color:${C.cream}}#k2{color:${C.gold}}.pin{position:absolute;left:0;top:0;font-size:44px;font-weight:700;white-space:nowrap;background:${C.red};color:#fff;padding:2px 20px;border-radius:12px}`,
  `<canvas class="art" id="gl" width="1080" height="1920"></canvas><div class="pin" id="p1">กรุงเทพฯ</div><div class="pin" id="p2">สิงคโปร์</div>` + svg('g2', `<linearGradient id="g2-s" x1="0" y1="0" x2="0" y2="1"><stop offset=".78" stop-color="${C.night}"/><stop offset="1" stop-color="${C.night}" stop-opacity="0"/></linearGradient><rect width="1080" height="640" fill="url(#g2-s)"/><g id="g2-p">${mini}</g>`) + cap('บินไปส่งคน', 'ที่สิงคโปร์') + cap('ขากลับ เครื่องบิน', 'พาคนมาด้วย', '2'),
  `const view=Globe.create(document.querySelector("#gl")),s={p:0,z:0},q=x=>document.querySelector(x);
const draw=()=>{const v=view.draw({lon:102.3,lat:7.4,dist:2.2-s.z*.06,p:s.p,shift:-60});const back=s.back?1:0;
q("#g2-p").setAttribute("transform","translate("+v.plane+") rotate("+(v.ang+(back?180:0))+")"+(Math.abs(v.ang+(back?180:0))>90&&Math.abs(v.ang+(back?180:0))<270?" scale(1 -1)":""));
q("#p1").style.transform="translate("+(v.bkk[0]-250)+"px,"+(v.bkk[1]-30)+"px)";q("#p2").style.transform="translate("+(v.sin[0]-250)+"px,"+(v.sin[1]-84)+"px)";};
tl.fromTo(s,{z:0},{z:1,duration:4.4,ease:"none",onUpdate:()=>{s.back=tl.time()>=2;draw()}},0);
tl.fromTo(s,{p:0.001},{p:1,duration:1.6,ease:"power2.inOut"},0.15);tl.to(s,{p:0.02,duration:1.7,ease:"power2.inOut"},2.2);
draw();up("#l",0.1);up("#k",0.25);out(["#l","#k"],1.85);up("#l2",2.05);up("#k2",2.25);`, GL);

// 11 TOURIST
scene('eat', 5.9, `#k,#k2{color:${C.red}}#pz{position:absolute;inset:0;border:34px solid #fff;background:rgba(42,26,18,.42)}`,
  svg('et', `<g id="et-cam">${stall('et')}${g('translate(270 1030) scale(.95)', nuan('n2'), 'n2-b')}${counter('et')}${g('translate(300 1395) scale(.62)', wok('et', 'oil'))}${g('translate(770 1130)', may('my') , 'my-b')}${arm('my-a', '#4E8FD0', C.skin2, 'translate(640 1400) rotate(150)', `<g transform="translate(10 330) rotate(200) scale(.9)"><g id="my-l">${leg}</g></g>`)}</g>`) +
  cap('เหม่ยบินมาเที่ยวไทย', 'หิวพอดี') + cap('เลยแวะร้าน', 'ไก่ทอดเจ๊นวล', '2') + `<div id="pz" data-layout-ignore></div><svg class="art" id="pzi" viewBox="0 0 1080 1920" data-layout-ignore><circle cx="540" cy="1000" r="130" fill="${C.ink}" opacity=".8"/><rect x="486" y="940" width="36" height="120" rx="8" fill="#fff"/><rect x="558" y="940" width="36" height="120" rx="8" fill="#fff"/></svg><div class="k" id="k3" style="color:#fff">หยุดภาพก่อน</div>`,
  `up("#l",0.1);up("#k",0.3);out(["#l","#k"],2.1);up("#l2",2.3);up("#k2",2.5);
tl.fromTo("#my-b",{x:560},{x:0,duration:0.7,ease:"power3.out"},0);tl.fromTo("#my-a",{x:560,rotation:-140},{x:0,rotation:-140,duration:0.7,ease:"power3.out"},0);
tl.fromTo("#my-a",{opacity:0},{opacity:1,duration:0.05},2.25);tl.to("#my-a",{rotation:0,duration:0.45,ease:"back.out(1.6)"},2.25);tl.fromTo("#my-l",{scale:0,svgOrigin:"-46 150"},{scale:1,duration:0.35,ease:"back.out(2)"},2.6);tl.to("#my-a",{rotation:12,duration:0.3,ease:"sine.inOut",repeat:3,yoyo:true},2.95);
tl.fromTo("#n2-b",{y:8},{y:-8,duration:0.43,ease:"sine.inOut",repeat:9,yoyo:true},0);tl.fromTo("#my-b",{y:0},{y:-10,duration:0.4,ease:"sine.inOut",repeat:8,yoyo:true},0.7);
tl.fromTo("#et-cam",{scale:1.12,svgOrigin:"540 1200"},{scale:1,duration:4.3,ease:"power1.out"},0);
tl.set(["#l2","#k2"],{opacity:0},4.3);tl.fromTo(["#pz","#pzi","#k3"],{opacity:0},{opacity:1,duration:0.06},4.3);tl.fromTo("#pzi",{scale:1.5,transformOrigin:"50% 52%"},{scale:1,duration:0.3,ease:"power4.out"},4.3);`);

// 12 LOOP + conclusion
const N = [[540, 850], [810, 1050], [710, 1370], [370, 1370], [270, 1050]];
const ic = ['<g transform="scale(.3) translate(0 -20)">' + wok('lp', 'oil') + '</g>', `<g transform="scale(.17) translate(0 120)"><rect x="-420" y="-270" width="560" height="260" rx="120" fill="${C.cream}"/><path d="M170-20V-250H300C350-250 370-160 400-120V-20Z" fill="${C.red}"/><circle cx="-270" cy="10" r="70" fill="#22201F"/><circle cx="270" cy="10" r="70" fill="#22201F"/></g>`, `<g transform="scale(.26)"><rect x="-190" y="-170" width="100" height="340" rx="40" fill="${C.red}"/><rect x="-60" y="-60" width="120" height="230" rx="30" fill="#4E8FD0"/><rect x="90" y="-220" width="100" height="390" rx="40" fill="${C.cream}"/></g>`, `<g transform="scale(.17)">${plane('lp')}</g>`, `<g transform="scale(.42) translate(0 20)"><rect x="-122" y="-120" width="244" height="256" rx="112" fill="${C.skin2}"/><ellipse cx="-48" cy="6" rx="15" ry="20" fill="${C.ink}"/><ellipse cx="48" cy="6" rx="15" ry="20" fill="${C.ink}"/><path d="M-34 62Q0 104 34 62Z" fill="#8A2C1C"/><ellipse cx="0" cy="-88" rx="206" ry="34" fill="#F2D08A"/><path d="M-112-92C-108-200 108-200 112-92Z" fill="#F2D08A"/></g>`];
scene('loop', 6.2, `#root{background:${C.night};color:${C.cream}}#k,#k2{color:${C.gold}}#k{font-size:92px}#k2{font-size:80px}`,
  svg('lp', `<g id="lp-ring"><circle cx="540" cy="1130" r="284" fill="none" stroke="#1D4761" stroke-width="26"/><circle id="lp-c" cx="540" cy="1130" r="284" fill="none" stroke="${C.gold}" stroke-width="26" stroke-linecap="round" transform="rotate(-90 540 1130)"/>${[0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return `<g transform="translate(${(540 + 284 * Math.cos(a)).toFixed(1)} ${(1130 + 284 * Math.sin(a)).toFixed(1)})"><g class="lp-i"><circle r="104" fill="${C.green}" stroke="${C.cream}" stroke-width="8"/>${ic[i]}</g></g>`; }).join('')}<g id="lp-o"><g transform="translate(540 846)"><g id="lp-u"><g transform="scale(.62)">${drop('lp', 'oil', 'lpd')}</g></g></g></g></g>`) +
  cap('น้ำมันของเจ๊', 'พาลูกค้ากลับมา') + cap('ของเหลือของคนหนึ่ง คือ', 'เชื้อเพลิงของอีกคน', '2') + wave('wv'),
  `up("#l",0.05);up("#k",0.3);out(["#l","#k"],2.7);up("#l2",2.9);up("#k2",3.3);
tl.fromTo(".lp-i",{scale:0},{scale:1,duration:0.35,ease:"back.out(1.7)",stagger:.4},0.05);
tl.fromTo("#lp-c",{strokeDasharray:1785,strokeDashoffset:1785},{strokeDashoffset:0,duration:2.4,ease:"power1.inOut"},0.1);
tl.fromTo("#lp-o",{rotation:0,svgOrigin:"540 1130"},{rotation:360,duration:2.4,ease:"power1.inOut"},0.1);tl.fromTo("#lp-u",{rotation:0,svgOrigin:"0 0"},{rotation:-360,duration:2.4,ease:"power1.inOut"},0.1);
tl.to("#lp-o",{rotation:720,duration:3,ease:"sine.inOut"},2.7);tl.to("#lp-u",{rotation:-720,duration:3,ease:"sine.inOut"},2.7);
tl.fromTo("#lp-ring",{scale:.94,svgOrigin:"540 1130"},{scale:1.03,duration:6.2,ease:"none"},0);
${flood('wv', 5.76)}`);

// 13 REALITY CHECK
scene('pct', 4.8, `#root{background:${C.cream}}#k{color:${C.red};font-size:150px;top:350px}#t{position:absolute;left:120px;top:560px;font-size:46px;line-height:1.4}`,
  svg('pc', `<rect x="240" y="860" width="560" height="800" rx="60" fill="#B9DDEE"/><rect x="240" y="860" width="560" height="800" rx="60" fill="none" stroke="${C.ink}" stroke-width="18"/><rect x="430" y="800" width="180" height="60" rx="14" fill="${C.ink}"/><rect id="pc-g" x="249" y="1000" width="542" height="6.400" fill="${C.deep}"/><g id="pc-z"><path d="M791 1003H880" stroke="${C.red}" stroke-width="8"/><circle cx="800" cy="1003" r="12" fill="${C.red}"/></g>${g('translate(520 1230) scale(.8)', drop('pc', 'oil', 'pcd'), 'pc-d')}`) +
  cap('แต่ทั้งโลกยังมีแค่', '0.8%') + `<div id="t">ของน้ำมันเครื่องบินที่ใช้ทั้งปี<br>และน้ำมันใช้แล้วมีจำกัด</div><div class="src" id="s" style="top:705px">ประมาณการ IATA ปี 2569 นับ SAF ทุกชนิด</div>` + wave('wv'),
  `${drain('wv')}up("#l",0.25);up("#k",0.5);up("#t",1.1);up("#s",1.5);
tl.fromTo("#pc-g",{scaleX:0,transformOrigin:"0% 50%"},{scaleX:1,duration:0.6,ease:"power3.out"},0.6);tl.fromTo("#pc-z",{opacity:0,x:40},{opacity:1,x:0,duration:0.3,ease:"power4.out"},1);
tl.fromTo("#pc-d",{y:700},{y:0,duration:0.7,ease:"back.out(1.3)"},0.9);tl.to("#pc-d",{rotation:-9,duration:0.5,ease:"sine.inOut",repeat:5,yoyo:true},1.7);`);

// 14 END
scene('end', 6.2, `#root{background:${C.green};color:${C.cream}}#k{color:${C.gold}}#a{position:absolute;left:120px;top:540px;font-size:50px;line-height:1.4}#c{position:absolute;left:120px;top:720px;font-size:31px;line-height:1.45;width:700px}#c b{font-size:38px}`,
  svg('en', `<g transform="translate(600 1390) scale(1.15)">${g('translate(-380 -190)', `<path d="M-200 0A200 130 0 0 0 200 0Z" fill="#33302E"/><ellipse rx="200" ry="40" fill="#4A4643"/><ellipse cy="4" rx="176" ry="30" fill="url(#en-old)"/><path d="M-200 0H-400" stroke="#33302E" stroke-width="30" stroke-linecap="round"/>`, 'en-p')}<path id="en-s" d="M-190-138C-90-130 0-90 0 210" stroke="${C.deep}" stroke-width="24" fill="none" stroke-linecap="round"/><g transform="translate(0 90)"><path d="M-46-130H46V-70C110-40 120 0 120 40V210A30 30 0 0 1 90 240H-90A30 30 0 0 1-120 210V40C-120 0-110-40-46-70Z" fill="#fff" opacity=".35"/><clipPath id="en-c"><path d="M-46-130H46V-70C110-40 120 0 120 40V210A30 30 0 0 1 90 240H-90A30 30 0 0 1-120 210V40C-120 0-110-40-46-70Z"/></clipPath><g clip-path="url(#en-c)"><rect id="en-f" x="-130" y="-20" width="260" height="270" fill="url(#en-oil)"/></g></g></g>${g('translate(850 1200) scale(.8)', drop('en', 'oil', 'end'), 'en-d')}`) +
  cap('กระทะที่บ้านคุณล่ะ?', 'อย่าเทลงท่อ') + `<div id="a">เก็บใส่ขวด แล้วถามหา<br>จุดรับซื้อใกล้บ้าน</div><div id="c"><b>ตัวละครและเส้นทางเป็นเรื่องสมมติ<br>ภาพและเสียงสร้างด้วย AI</b><br>ข้อมูล: BSGF/บางจาก, การบินไทย, สผ., IATA (2569)</div>`,
  `up("#l",0.02);up("#k",0.3);up("#a",0.5);tl.fromTo("#c",{opacity:0},{opacity:1,duration:0.2},0.6);
tl.fromTo("#en-p",{rotation:0},{rotation:16,duration:0.5,ease:"power2.out"},0.3);tl.fromTo("#en-s",{strokeDasharray:460,strokeDashoffset:460},{strokeDashoffset:0,duration:0.3,ease:"none"},0.7);
tl.fromTo("#en-f",{y:270},{y:0,duration:2.4,ease:"none"},0.95);tl.to("#en-s",{strokeDashoffset:-460,duration:0.3,ease:"none"},3.3);tl.to("#en-p",{rotation:0,duration:0.5,ease:"power2.inOut"},3.4);
tl.fromTo("#en-d",{scale:0},{scale:1,duration:0.5,ease:"back.out(1.8)"},0.8);tl.to("#en-d",{y:-34,duration:0.32,ease:"sine.out",repeat:13,yoyo:true},1.5);`);

let at = 0; const order = scenes.map(([id, d, warp]) => { const s = +at.toFixed(3); at += d; return { id, s, d, warp }; }); const T = +at.toFixed(3);
fs.writeFileSync('src/scenes.json', JSON.stringify({ total: T, scenes: order }, null, 1) + '\n');
fs.writeFileSync('index.html', `<!doctype html>
<html lang="th">
<head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920">
<script src="assets/gsap.min.js"></script>
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:${C.night}}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-duration="${T}" data-width="1080" data-height="1920">
${order.map(o => `<div id="${o.id}" data-composition-id="${o.id}" data-composition-src="compositions/${o.id}.html" data-start="${o.s}" data-duration="${o.d}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`).join('\n')}
<audio id="mix" class="clip" src="assets/mix.wav" data-start="0" data-duration="${T}" data-track-index="2" data-volume="1"></audio>
</div>
<script>window.__timelines["main"]=gsap.timeline({paused:true});</script></body></html>
`);
console.log('total', T, order.map(o => o.id + '@' + o.s).join(' '));
