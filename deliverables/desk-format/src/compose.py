# Put any 9:16 clip on the desk monitor. python src/compose.py clip.mp4 out.mp4 "line 1" "line 2" [start] [seconds]
import sys, os, json, subprocess, html
H = os.path.dirname(os.path.abspath(__file__)); A = H + '/../assets'; clip, out, l1, l2 = sys.argv[1:5]; ss = sys.argv[5] if len(sys.argv) > 5 else '0'
D = float(sys.argv[6]) if len(sys.argv) > 6 else float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', clip]))
K = 1.25; W, Hh = int(1188 * K) // 2 * 2, int(2112 * K) // 2 * 2; P = [(x * W / 1188, y * Hh / 2112) for x, y in json.load(open(A + '/plate.json'))]
F = os.path.abspath(H + '/../../hospital-ep01/assets/fonts'); T = os.environ.get('TMPDIR', '/tmp')
poly = ' '.join(f'{P[i][0]:.2f},{P[i][1]:.2f}' for i in (0, 1, 3, 2))
pages = [(f'<body style="margin:0;background:#000"><svg width="{W}" height="{Hh}"><polygon points="{poly}" fill="#fff"/></svg>', W, Hh, T + '/mask.png'),
         (f'''<style>@font-face{{font-family:K;src:url("file://{F}/kanit-latin-700-normal.woff2")}}@font-face{{font-family:K;src:url("file://{F}/kanit-thai-700-normal.woff2");unicode-range:U+0E01-0E5B}}body{{margin:0;font-family:K;color:#fff;text-align:center;text-shadow:0 3px 14px rgba(30,15,5,.75)}}</style><div style="padding-top:92px;font-size:58px;line-height:1.3">{html.escape(l1)}</div><div style="font-size:36px;line-height:1.4;color:#FFD27A">{html.escape(l2)}</div>''', 1080, 1920, T + '/head.png')]
js = "const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();for(const[h,w,t,o]of " + json.dumps(pages) + "){await p.setViewportSize({width:w,height:t});fs.writeFileSync(o+'.html',h);await p.goto('file://'+o+'.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:o,omitBackground:true})}await b.close()})()"
subprocess.run(['node', '-'], input=js, text=True, check=True)
# camera: starts wide, pushes in, breathes like a hand, pulls back at the end
FX, FY = (P[0][0] + P[3][0]) / 2 / W - .5, (P[0][1] + P[3][1]) / 2 / Hh - .5; t = '(on/30)'; ez = lambda a, b: f'(clip(({t}-{a})/{b},0,1)*clip(({t}-{a})/{b},0,1)*(3-2*clip(({t}-{a})/{b},0,1)))'
z = f'(1.02+.24*({ez(.6, 2.6)}-{ez(D - 2.6, 2.2)}))'; e = f'({z}-1.02)/.24'
cx = f'(W*(.5+{FX:.4f}*{e}+.0035*sin({t}*.9)+.002*sin({t}*2.1+1)))'; cy = f'(H*(.5+{FY:.4f}*{e}+.003*sin({t}*.7+2)+.0015*sin({t}*1.7)))'
hx, hy = f'(W/2/{z})', f'(H/2/{z})'; L = f'clip({cx}-{hx},0,W)'; R = f'clip({cx}+{hx},0,W)'; U = f'clip({cy}-{hy},0,H)'; B = f'clip({cy}+{hy},0,H)'
fc = (f"[1:v]fps=30,scale={W}:{Hh}:flags=lanczos,setsar=1,format=yuv420p,perspective=" + ':'.join(f'{a}{i}={P[i][k]:.2f}' for i in range(4) for k, a in ((0, 'x'), (1, 'y'))) + ":sense=destination:interpolation=cubic,format=gbrp[s];"
      f"[2:v]format=gbrp[m];[s][m]blend=all_mode=multiply,split[s1][s2];"   # black outside the screen
      f"[s2]scale=150:-2:flags=area,gblur=sigma=15,scale={W}:{Hh}:flags=bicubic,setsar=1[gl];"   # light the clip throws on the room
      f"[0:v]scale={W}:{Hh}:flags=lanczos,setsar=1,fps=30,format=gbrp[p];[p][gl]blend=all_mode=screen:all_opacity=.28[pg];[pg][s1]blend=all_mode=screen,format=yuv444p,"   # screen blend keeps the glass reflections
      f"perspective=x0='{L}':y0='{U}':x1='{R}':y1='{U}':x2='{L}':y2='{B}':x3='{R}':y3='{B}':sense=source:eval=frame:interpolation=cubic,scale=1080:1920:flags=lanczos,setsar=1[v];[v][3:v]overlay,format=yuv420p[o]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', '30', '-i', A + '/plate.png', '-ss', ss, '-t', str(D), '-i', clip, '-loop', '1', '-framerate', '30', '-i', T + '/mask.png', '-loop', '1', '-framerate', '30', '-i', T + '/head.png',
                '-filter_complex', fc, '-map', '[o]', '-map', '1:a', '-t', str(D), '-r', '30', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
