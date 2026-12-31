# Think to be STUDIO, version 2: Kaushan Script redrawn by hand (long T beam over the word, open spacing, brick for the i dot).
# python make_logo_v2.py   (needs fonttools, brotli and Playwright on NODE_PATH)
import json, os, subprocess
from math import cos, sin, radians, hypot
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import RecordingPen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/v2'; os.makedirs(OUT, exist_ok=True)
INK, TEAL, SUN, WHITE = '#12303A', '#0F5F67', '#F5B52E', '#FFFFFF'
F = lambda n: TTFont(f'{D}/../brand-tinysite/fonts/{n}-normal.woff2')
KAU, MALI = F('kaushan-script-latin-400'), F('mali-latin-700')

def stroke(p, w, n=40):
    """Brush stroke along cubic p with widths w = (start, middle, end), in font units."""
    L, R = [], []
    for i in range(n + 1):
        t = i / n; u = 1 - t
        x, y = (u**3*p[0][k] + 3*u*u*t*p[1][k] + 3*u*t*t*p[2][k] + t**3*p[3][k] for k in (0, 1))
        dx, dy = (3*u*u*(p[1][k]-p[0][k]) + 6*u*t*(p[2][k]-p[1][k]) + 3*t*t*(p[3][k]-p[2][k]) for k in (0, 1))
        h = hypot(dx, dy); r = (u*u*w[0] + 2*u*t*(2*w[1] - (w[0]+w[2])/2) + t*t*w[2]) / 2
        L.append((x - dy/h*r, y + dx/h*r)); R.append((x + dy/h*r, y - dx/h*r))
    return L + R[::-1]

LIFT = 262   # how far the T beam is raised, so that it passes over h and k
def glyph(ch, x, pen, k, ox, oy):
    gs = KAU.getGlyphSet(); rec = RecordingPen(); gs[KAU.getBestCmap()[ord(ch)]].draw(rec)
    if ch == 'T':   # stretch the stem, leave the beam's thickness alone
        up = lambda q: (q[0] + max(0, min(1, (q[1]+84)/650))*70, q[1] + max(0, min(1, (q[1]+84)/650))*LIFT)
        short = lambda q: (600 + (q[0]-600)*.3, 680 + (q[1]-680)*.6) if q[1] > 636 and q[0] > 600 else q   # hide the old beam end under the new beam
        rec.value = [(op, tuple(up(short(q)) for q in a)) for op, a in rec.value]
    rec.replay(TransformPen(pen, (k, 0, 0, -k, ox + x*k, oy)))

def word(s, xs, extra, k, ox, oy, col):
    pen = SVGPathPen(None)
    for ch, x in zip(s, xs): glyph(ch, x, pen, k, ox, oy)
    d = pen.getCommands()
    for poly in extra: d += 'M' + 'L'.join(f'{ox+x*k:.1f},{oy-y*k:.1f}' for x, y in poly) + 'Z'
    return f'<path d="{d}" fill="{col}"/>'

X = dict(T=0, h=570, i=1125, n=1405, k=1965)
BEAM = [stroke([(530, 933), (1150, 977), (1900, 912), (2590, 1010)], (92, 104, 44), 80)]
def think(k, ox, oy, col):
    cx, cy, a, r = 1450, 648, radians(-10), 118
    pts = [(cx + u*r*cos(a) - v*r*sin(a), cy + u*r*sin(a) + v*r*cos(a)) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    brick = 'M' + 'L'.join(f'{ox+x*k:.1f},{oy-y*k:.1f}' for x, y in pts) + 'Z'
    return word('Thınk', X.values(), BEAM, k, ox, oy, col) + f'<path d="{brick}" fill="{SUN}"/>'
tobe = lambda k, ox, oy, col: word('tobe', (0, 352, 963, 1435), [], k, ox, oy, col)          # ink 125..1890
def studio(w, cx, y, col):
    gs, cm = MALI.getGlyphSet(), MALI.getBestCmap(); pos, x = [], 0
    for c in 'STUDIO': pos.append((cm[ord(c)], x)); x += gs[cm[ord(c)]].width + 330
    k = w / (x - 330); pen = SVGPathPen(gs)
    for n, q in pos: gs[n].draw(TransformPen(pen, (k, 0, 0, -k, cx - w/2 + q*k, y)))
    return f'<path d="{pen.getCommands()}" fill="{col}"/>'

if 'dotlessi' not in KAU.getGlyphOrder(): raise SystemExit('font has no dotless i')
def stacked(col, name):
    k = .318; o = think(k, 540 - 1395*k, 500 if name else 530, col)
    o += tobe(k*1.06, 540 - 1007*k*1.06, 805 if name else 835, col)
    return o + (studio(420, 540, 935, col) if name else '')
def inline(col): k = .216; return think(k, -8, 285, col) + tobe(k, 578, 285, col) + studio(330, 540, 398, col)
svg = lambda b, w, h, bg=None: f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">' + (f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else '') + b + '</svg>\n'
A = {'profile': (svg(stacked(WHITE, 0), 1080, 1080, TEAL), 1080, 1080), 'stacked-dark': (svg(stacked(INK, 1), 1080, 1080), 1080, 1080), 'stacked-white': (svg(stacked(WHITE, 1), 1080, 1080), 1080, 1080),
     'line-dark': (svg(inline(INK), 1080, 440), 1080, 440), 'line-white': (svg(inline(WHITE), 1080, 440), 1080, 440)}
for n, (t, w, h) in A.items(): open(f'{OUT}/{n}.svg', 'w').write(t)
I = lambda n, w, x='': f'<img src="file://{OUT}/{n}.svg" style="width:{w}px;{x}">'
R = 'border-radius:50%'; C = 'display:flex;align-items:center;justify-content:center;'
pv = (f'<body style="margin:0;display:flex;height:900px"><div style="width:800px;background:#fff;{C}flex-direction:column;gap:40px">{I("profile", 560, R)}<div style="{C}gap:50px">{I("profile", 110, R)}{I("profile", 40, R)}</div></div>'
      f'<div style="width:800px"><div style="height:300px;background:#EFEBE2;{C}">{I("line-dark", 680)}</div><div style="height:600px;background:{TEAL};{C}">{I("stacked-white", 600)}</div></div>')
jobs = [('<body style="margin:0">' + t, w, h, n + '.png') for n, (t, w, h) in A.items()] + [(pv, 1600, 900, 'preview.png')]
js = "const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();for(const[h,w,t,o]of " + json.dumps(jobs) + "){await p.setViewportSize({width:w,height:t});fs.writeFileSync('" + OUT + "/.t.html',h);await p.goto('file://" + OUT + "/.t.html');await p.screenshot({path:'" + OUT + "/'+o,omitBackground:true})}fs.unlinkSync('" + OUT + "/.t.html');await b.close()})()"
subprocess.run(['node', '-'], input=js, text=True, check=True)
