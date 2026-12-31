# Covers: Blender Cycles background + HTML text layer. python3 src/make_covers.py [ep ...]   (backgrounds are cached in covers/bg)
import sys, os, subprocess, json, html
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '..'); sys.path.insert(0, H)
from episodes import EPS, CATS
UP = 'f3,f4,f5,f6'; SYS = 'or,air,gas,power,back,fire,access'
WIDE = '25.96,-54.28,42,0,0,7.4,64'
# ep: (headline lines, hidden parts, camera)
# backgrounds of EP01 to EP03 are frames of the clips themselves (engine/stills.cjs), saved in covers/bg
C = {1: (['คุณยายป่วย', 'แต่ไม่มีโรงพยาบาล'], 'plan', WIDE),
     2: (['ที่นี่ต้องมี', 'โรงพยาบาลจริงไหม?'], f'plan,f1,f2,{UP},roof,{SYS}', WIDE),
     3: (['เตียงเดียว', 'เกือบ 11 ล้านบาท?'], 'plan', WIDE),
     4: (['นอนค้างราว 4%', 'ทำเงินครึ่งหนึ่ง?'], 'plan', WIDE),
     5: (['สร้างโรงพยาบาล', 'กี่ปีถึงคืนทุน?'], 'plan', WIDE),
     6: (['สร้างโรงพยาบาล', 'ต้องใช้ใครบ้าง?'], 'plan', WIDE),
     7: (['คนไข้ 4 แบบ', 'เข้าประตูไหน?'], 'plan', WIDE),
     8: (['มาก่อน', 'ทำไมต้องรอ?'], 'plan', WIDE),
    10: (['นาทีฉุกเฉิน', 'ห้องไหนต้องใกล้?'], 'plan', WIDE),
     9: (['คนไข้หนึ่งคน', 'ต้องเดินกี่จุด?'], f'f1,f2,{UP},roof,{SYS}', '6,-40,46,0,0,4,62'),
    11: (['เตียงว่าง แต่', 'ยายนอนไม่ได้?'], 'plan', WIDE),
    12: (['ผ่าตัดเช้า', 'เย็นกลับบ้าน'], 'plan', WIDE),
    13: (['รักษาที่นี่ไม่ได้', 'แล้วไปไหน?'], 'plan', WIDE),
    14: (['ห้องที่ลม', 'ห้ามไหลออก'], 'plan', WIDE),
    15: (['สร้างโรงพยาบาล', 'ตรงไหนดี?'], 'plan', WIDE),
     30: (['ทำไมห้องผ่าตัด', 'ต้องมีลมของตัวเอง?'], f'plan,roof,{UP},power,back,fire,f2__light0,f2__light1,f2__light2,f2__band', '4,-26,17,-3.4,0,3.6,62')}
SIZE = {13: 102, 15: 96}   # headline size where the length rule does not suit
LOGO = os.path.abspath(f'{R}/../brand-thinktobe/v2/line-white.svg')
eps = [int(a) for a in sys.argv[1:]] or list(C)
os.makedirs(f'{R}/covers/bg', exist_ok=True); jobs = []
for n in eps:
    lines, hide, cam = C[n]; bg = os.path.abspath(f'{R}/covers/bg/ep{n:02d}.png')
    if not os.path.exists(bg):
        subprocess.run(['blender', '-b', f'{R}/model/hospital.blend', '-P', f'{R}/model/render_still.py', '--', bg, hide, os.environ.get('SAMPLES', '128'), os.environ.get('PCT', '100')], env={**os.environ, 'CAM': cam}, check=True, stdout=subprocess.DEVNULL)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', bg, '-vf', 'nlmeans=s=2.5:p=5:r=11', bg + '.t.png'], check=True); os.replace(bg + '.t.png', bg)   # light denoise
    e = EPS[n - 1]; name, col, tag = CATS[e['cat']]
    font = os.path.abspath(f'{R}/../hospital-ep01/assets/fonts')
    page = f'''<meta charset="utf-8"><style>@font-face{{font-family:K;src:url("file://{font}/kanit-latin-700-normal.woff2");font-weight:700}}@font-face{{font-family:K;src:url("file://{font}/kanit-thai-700-normal.woff2");font-weight:700;unicode-range:U+0E01-0E5B,U+200C-200D,U+25CC}}
*{{box-sizing:border-box;margin:0}}body{{width:1080px;height:1920px;font-family:K;font-weight:700;background:url("file://{bg}") center/cover;position:relative;overflow:hidden}}
.bar{{position:absolute;left:0;top:0;width:36px;height:1920px;background:{col}}}
.top{{position:absolute;left:110px;top:300px;display:flex;gap:20px;font-size:48px}}
.top b{{background:{col};color:#fff;padding:10px 34px 14px;border-radius:50px}}.top i{{font-style:normal;background:#fff;color:{col};padding:10px 34px 14px;border-radius:50px}}
.h{{position:absolute;left:110px;top:420px;width:880px;font-size:{SIZE.get(n) or (102 if max(map(len, lines)) < 17 else 90)}px;line-height:1.32;color:#fff;background:{col};border-radius:36px;padding:26px 44px 38px}}
.s{{position:absolute;left:110px;bottom:265px;font-size:40px;color:#fff;background:rgba(18,48,58,.82);padding:10px 30px 14px;border-radius:40px}}
.l{{position:absolute;right:90px;bottom:265px;width:380px;height:160px;border-radius:32px;background:#0F5F67 url("file://{LOGO}") center/350px auto no-repeat}}</style>
<div class="bar"></div><div class="top"><b>EP {n}/68</b><i>{html.escape(name)}</i></div><div class="h">{'<br>'.join(lines)}</div><div class="s">ซีรีส์ สร้างโรงพยาบาล</div><div class="l"></div>'''
    f = f'/tmp/cover{n}.html' if not os.environ.get('TMPDIR') else f"{os.environ['TMPDIR']}/cover{n}.html"
    open(f, 'w').write(page); jobs.append([f, os.path.abspath(f'{R}/covers/ep{n:02d}.png')])
js = "const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});for(const[f,o]of " + json.dumps(jobs) + "){await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:o})}await b.close()})()"
subprocess.run(['node', '-e', js], check=True); print('covers', [j[1].split('/')[-1] for j in jobs])
