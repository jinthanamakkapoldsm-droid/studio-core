# Text for the desk picture. still.py screen <in.jpg> <out.png> <EP tag> <subtitle> | still.py head <plate.png> <plate.json> <out.png> <line 1> <line 2>
import sys, os, json, subprocess, html, math
H = os.path.dirname(os.path.abspath(__file__)); F = os.path.abspath(H + '/../../hospital-ep01/assets/fonts'); m, a = sys.argv[1], sys.argv[2:]; e = html.escape; u = lambda p: 'file://' + os.path.abspath(p)
css = f'<style>@font-face{{font-family:K;src:url("file://{F}/kanit-latin-700-normal.woff2")}}@font-face{{font-family:K;src:url("file://{F}/kanit-thai-700-normal.woff2");unicode-range:U+0E01-0E5B}}*{{margin:0;box-sizing:border-box}}body{{font-family:K;color:#fff;overflow:hidden}}</style>'
if m == 'screen':
    W, Hh, out = 1920, 1080, a[1]
    b = f'<img src="{u(a[0])}" style="position:absolute;width:1920px"><div style="position:absolute;left:60px;top:50px;font-size:46px;background:#2F9E5B;padding:4px 32px 8px;border-radius:40px">{e(a[2])}</div><div style="position:absolute;bottom:56px;width:100%;text-align:center"><span style="font-size:84px;background:rgba(18,48,58,.86);padding:6px 44px 16px;border-radius:26px">{e(a[3])}</span></div>'
else:
    W, Hh, out = 1188, 2112, a[2]; p = json.load(open(a[1])); ang = math.degrees(math.atan2(p[1][1] - p[0][1], p[1][0] - p[0][0]))
    b = f'<img src="{u(a[0])}" style="position:absolute;width:1188px"><div style="position:absolute;left:{p[0][0]:.0f}px;top:{p[0][1]:.0f}px;width:{math.dist(p[0], p[1]):.0f}px;transform-origin:0 0;transform:rotate({ang:.2f}deg)"><div style="position:absolute;bottom:44px;width:100%;text-align:center;line-height:1.3;text-shadow:0 2px 10px rgba(40,25,10,.55),0 0 2px rgba(40,25,10,.5)"><div style="font-size:82px">{e(a[3])}</div><div style="font-size:44px">{e(a[4])}</div></div></div>'
js = "const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:" + f"{W},height:{Hh}" + "}});const f=" + json.dumps(os.path.abspath(out) + '.html') + ";fs.writeFileSync(f," + json.dumps('<meta charset="utf-8">' + css + b) + ");await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:" + json.dumps(out) + "});fs.unlinkSync(f);await b.close()})()"
subprocess.run(['node', '-'], input=js, text=True, check=True)
