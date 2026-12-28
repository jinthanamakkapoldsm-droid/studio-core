"""Writes index.html and compositions/. Edit copy here or directly in the HTML."""
import json, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
D = json.loads(open('src/terrain-data.js').read()[len('export default '):].rstrip().rstrip(';'))
ff=''
for w in (400,700):
    for s,r in (('thai','U+0E01-0E5B,U+200C-200D,U+25CC'),('latin','U+0000-00FF,U+2000-206F')):
        ff+=f"@font-face{{font-family:'Kanit';font-weight:{w};src:url('assets/fonts/kanit-{s}-{w}-normal.woff2') format('woff2');unicode-range:{r};}}\n"
base=ff+"#root{position:absolute;inset:0;overflow:hidden;font-family:'Kanit';color:#0E2B27}\n.t{position:absolute;left:120px;white-space:nowrap;line-height:1.35;font-weight:700}\n"
IN='tl.fromTo("{0}",{{y:50,opacity:0}},{{y:0,opacity:1,duration:0.3,ease:"power4.out"}},{1});'
OUT='tl.to("{0}",{{opacity:0,duration:0.2,ease:"power1.in"}},{1});'
def scene(id,css,html,js,pre=''):
    open(f'compositions/{id}.html','w').write(f'''<template>
<style>
{base}{css}</style>
<div id="root" data-composition-id="{id}" data-width="1080" data-height="1920">
{html}
</div>
{pre}<script>
const tl = gsap.timeline({{ paused: true }});
{js}
window.__timelines["{id}"] = tl;
</script>
</template>
''')
# 1 hook: elevation profile of the climb, last kilometre in orange
R=D['route']; n=len(R)-1; dist=D['dist']; st=(dist-1000)/dist
X=lambda i: i/n*1080; Yp=lambda e: 1560-(e-740)/565*760
P=[(X(i),Yp(r[2])) for i,r in enumerate(R)]; c=round(st*n)
path=lambda q:'M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in q)
scene('hook','''#root{background:#0F4840;color:#F3FBF8}
#hook-a{top:300px;font-size:92px}
#hook-b{top:425px;font-size:128px;color:#FF6A3D}
#hook-svg{position:absolute;left:0;top:0;width:1080px;height:1920px}
#hook-fog{position:absolute;inset:0;background:#DCEBE7}
''',f'''<svg id="hook-svg" viewBox="0 0 1080 1920" data-layout-ignore>
<path d="{path(P[:c+1])}L{P[c][0]:.1f} 1920L0 1920Z" fill="#1C6355"/>
<g id="hook-wall"><path d="{path(P[c:])}L1080 1920L{P[c][0]:.1f} 1920Z" fill="#FF6A3D"/></g>
</svg>
<div class="t" id="hook-a">กิโลสุดท้ายก่อนยอด</div>
<div class="t" id="hook-b">ชันเฉลี่ย 21%</div>
<div id="hook-fog" data-layout-ignore></div>''','''tl.fromTo("#hook-svg",{scale:1,transformOrigin:"100% 62%"},{scale:1.5,duration:0.9,ease:"power3.inOut"},0.1);
tl.to("#hook-svg",{scale:1.6,duration:1.95,ease:"none"},1.0);
tl.fromTo("#hook-fog",{opacity:0},{opacity:1,duration:0.35,ease:"power2.in"},2.6);''')
# 2-5 mountain
scene('mountain','''#root{background:#DCEBE7}
#mt-canvas{position:absolute;left:0;top:0;width:1080px;height:1920px}
#mt-sky{position:absolute;left:0;top:0;width:1080px;height:1040px;background:linear-gradient(#DCEBE7 0%,#DCEBE7 66%,rgba(220,235,231,0) 100%)}
#mt-fog{position:absolute;inset:0;background:#DCEBE7}
.h{top:300px;font-size:104px}
.s{top:445px;font-size:58px;font-weight:400}
#mt-3h{color:#C23A12}
#mt-hud{position:absolute;left:120px;top:570px;display:flex;align-items:baseline;gap:18px;font-weight:700;font-variant-numeric:tabular-nums}
#mt-ele{font-size:120px;line-height:1.2;min-width:250px}
#mt-unit{font-size:48px;font-weight:400}
''','''<canvas id="mt-canvas" width="1080" height="1920"></canvas>
<div id="mt-sky" data-layout-ignore></div>
<div id="mt-1"><div class="t h" id="mt-1h">K5 ยอดเขาย่า</div>
<div class="t s" id="mt-1s">เขาค้อ เพชรบูรณ์</div>
<div class="t" id="mt-1a" style="top:560px;font-size:76px">ไป-กลับ 9.3 กม.</div>
<div class="t" id="mt-1b" style="top:665px;font-size:76px">ไต่สะสม 545 ม.</div></div>
<div id="mt-2"><div class="t h" id="mt-2h">3.6 กม. แรก</div><div class="t s" id="mt-2s">ไต่ต่อเนื่อง ส่วนใหญ่เป็นถนน</div></div>
<div id="mt-3"><div class="t h" id="mt-3h">1 กม. สุดท้าย</div><div class="t s" id="mt-3s">ชันเฉลี่ย 21%</div></div>
<div id="mt-hud"><span id="mt-ele">740</span><span id="mt-unit">ม. เหนือทะเล</span></div>
<div id="mt-4"><div class="t h" id="mt-4h">ยอดเขาย่า</div><div class="t" id="mt-4s" style="top:445px;font-size:92px">สูงราว 1,300 ม.</div></div>
<div id="mt-fog" data-layout-ignore></div>''','\n'.join(['''const view = Terrain.create(document.querySelector("#mt-canvas")), ele = document.querySelector("#mt-ele");
const st = { t: 0 };
const draw = () => { const v = view.draw(st.t); ele.textContent = (Math.floor(v.e / 10) * 10).toLocaleString("en-US"); };
tl.fromTo(st, { t: 0 }, { t: 20, duration: 20, ease: "none", onUpdate: draw }, 0);
draw();
tl.fromTo("#mt-fog",{opacity:1},{opacity:0,duration:0.6,ease:"power2.out"},0);''',
 IN.format('#mt-1h',0.35),IN.format('#mt-1s',0.55),IN.format('#mt-1a',1.2),IN.format('#mt-1b',1.8),OUT.format('#mt-1',4.75),
 IN.format('#mt-2h',5.0),IN.format('#mt-2s',5.15),IN.format('#mt-hud',5.3),OUT.format('#mt-2',10.8),
 IN.format('#mt-3h',11.05),IN.format('#mt-3s',11.2),
 'tl.to("#mt-ele",{color:"#C23A12",duration:0.2},11.05);',
 OUT.format('#mt-3',16.8),OUT.format('#mt-hud',16.8),
 'tl.to("#mt-sky",{y:-230,duration:0.6,ease:"power2.inOut"},16.9);',
 IN.format('#mt-4h',17.05),IN.format('#mt-4s',17.2),
 'tl.to("#mt-fog",{opacity:1,duration:0.45,ease:"power2.in"},19.5);']),pre='<script src="assets/terrain.min.js"></script>\n')
# 6 safety
scene('safety','''#root{background:#DCEBE7}
#sf-h{top:300px;font-size:104px}
.r{position:absolute;left:120px;width:660px;border-top:5px solid #0F4840;padding-top:14px;font-size:62px;font-weight:700;line-height:1.35;white-space:nowrap}
.r small{display:block;font-size:46px;font-weight:400}
#sf-1{top:500px}#sf-2{top:730px}#sf-3{top:960px}
#sf-wipe{position:absolute;inset:0;background:#0F4840}
''','''<div class="t" id="sf-h">ก่อนออกวิ่ง</div>
<div class="r" id="sf-1">เปิดไฟ<small>ใส่สีสะท้อนแสง</small></div>
<div class="r" id="sf-2">วิ่งชิดขวา<small>สวนทางรถ</small></div>
<div class="r" id="sf-3">โทรถามเวลาเปิด<small>อุทยานแห่งชาติเขาค้อ</small></div>
<div id="sf-wipe" data-layout-ignore></div>''','\n'.join([IN.format('#sf-h',0.05),IN.format('#sf-1',0.3),IN.format('#sf-2',0.75),IN.format('#sf-3',1.2),
 'tl.fromTo("#sf-wipe",{yPercent:100},{yPercent:0,duration:0.35,ease:"power4.inOut"},3.64);']))
# 7 end
scene('end','''#root{background:#0F4840;color:#F3FBF8}
#end-a{top:360px;font-size:120px}
#end-b{top:530px;font-size:92px}
#end-r{position:absolute;left:120px;top:710px;width:660px;height:8px;background:#FF6A3D}
#end-n{position:absolute;left:120px;top:750px;font-size:44px;line-height:1.5}
#end-c{position:absolute;left:120px;top:1050px;font-size:28px;line-height:1.5;color:#C4DCD5}
''','''<div class="t" id="end-a">เซฟไว้</div>
<div class="t" id="end-b">ก่อนไปเขาค้อ</div>
<div id="end-r"></div>
<div id="end-n">ระยะและความชันคำนวณจากแผนที่<br>ยังไม่ได้ยืนยันหน้างาน<br><b>ภาพจำลองสร้างด้วย AI</b></div>
<div id="end-c">ความสูงในภาพ 3 มิติขยาย 1.5 เท่า<br>ข้อมูล: Copernicus WorldDEM-30 © DLR, Airbus<br>© OpenStreetMap contributors, Overture</div>''','\n'.join([IN.format('#end-a',0.02),IN.format('#end-b',0.15),
 'tl.fromTo("#end-r",{scaleX:0,transformOrigin:"0% 50%"},{scaleX:1,duration:0.35,ease:"power4.out"},0.3);',
 'tl.fromTo("#end-n",{opacity:0},{opacity:1,duration:0.2},0.35);','tl.fromTo("#end-c",{opacity:0},{opacity:1,duration:0.2},0.45);']))
hosts=''.join(f'<div id="{i}" data-composition-id="{i}" data-composition-src="compositions/{i}.html" data-start="{s}" data-duration="{d}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>\n' for i,s,d in (('hook',0,3),('mountain',3,20),('safety',23,4),('end',27,5)))
open('index.html','w').write(f'''<!doctype html>
<html lang="th">
<head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920">
<script src="assets/gsap.min.js"></script>
<style>*{{margin:0;padding:0;box-sizing:border-box}}html,body{{width:1080px;height:1920px;overflow:hidden;background:#0F4840}}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-duration="32" data-width="1080" data-height="1920">
{hosts}<audio id="mix" class="clip" src="assets/mix.wav" data-start="0" data-duration="32" data-track-index="2" data-volume="1"></audio>
</div>
<script>window.__timelines["main"]=gsap.timeline({{paused:true}});</script></body></html>
''')
