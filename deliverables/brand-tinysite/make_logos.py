# Draws both TinySite logos as SVG, then PNG and a preview. python3 make_logos.py
import json, os, subprocess
D = os.path.dirname(os.path.abspath(__file__))
TEAL, YEL, INK = '#1C8C93', '#E0A21B', '#12303A'
def poly(p, c): return f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in p)}" fill="{c}" stroke="{c}" stroke-width="6" stroke-linejoin="round"/>'
def block(cx, base, w, h, top, left, right, glass=None):
    """Isometric box: base is its lowest corner, w half its width, h its height."""
    k = .5; s = [poly([(cx, base - h), (cx + w, base - h - w * k), (cx, base - h - 2 * w * k), (cx - w, base - h - w * k)], top),
        poly([(cx, base), (cx - w, base - w * k), (cx - w, base - h - w * k), (cx, base - h)], left),
        poly([(cx, base), (cx + w, base - w * k), (cx + w, base - h - w * k), (cx, base - h)], right)]
    if glass:
        for side in (-1, 1):
            for a, b in ((.16, .44), (.58, .86)):
                f = lambda u, v: (cx + side * w * u, base - w * k * u - h * v)
                s.append(poly([f(a, .28), f(b, .28), f(b, .72), f(a, .72)], glass[side > 0]))
    return ''.join(s)
W = 290
a = f'<rect width="1080" height="1080" fill="{TEAL}"/>' + poly([(540, 962), (540 + 372, 776), (540, 590), (540 - 372, 776)], '#14686E') \
    + block(540, 922, W, 150, '#FFFFFF', '#FFFFFF', '#CFE3E4', (TEAL, INK)) + block(540, 772, W, 150, '#A5CDD0', '#FFFFFF', '#CFE3E4', (TEAL, INK)) \
    + block(540, 500, W, 112, '#FFC94A', YEL, '#B97F0C')
r = lambda x, y, w, h, c: f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{c}"/>'
u = 88; sx, sy = 560, 406
b = f'<rect width="1080" height="1080" fill="{YEL}"/>' + r(216, 232, 640, 104, INK) + r(328, 280, 116, 566, INK) + r(sx + 1.5 * u - 11, 330, 22, 90, INK) \
    + f'<path d="M{sx} {sy}h{3*u}v{u}h{-2*u}v{u}h{2*u}v{3*u}h{-3*u}v{-u}h{2*u}v{-u}h{-2*u}z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="6" stroke-linejoin="round"/>'
for n, body in (('a', a), ('b', b)):
    open(f'{D}/logo-{n}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080">{body}</svg>\n')
I = lambda n, s, x='': f'<img src="file://{D}/logo-{n}.svg" style="width:{s}px;height:{s}px;border-radius:50%;{x}">'
half = lambda bg: f'<div style="background:{bg};flex:1;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly">' + ''.join(f'<div style="display:flex;gap:50px;align-items:center">{I(n, 380)}{I(n, 110)}{I(n, 40)}{I(n, 110, "filter:grayscale(1)")}</div>' for n in 'ab') + '</div>'
jobs = [(f'<body style="margin:0">{open(f"{D}/logo-{n}.svg").read()}', 1080, 1080, f'logo-{n}.png') for n in 'ab'] + [(f'<body style="margin:0;display:flex;height:960px">{half("#fff")}{half("#000")}', 1800, 960, 'preview.png')]
js = "const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();for(const[h,w,t,o]of " + json.dumps(jobs) + "){await p.setViewportSize({width:w,height:t});fs.writeFileSync('" + D + "/.t.html',h);await p.goto('file://" + D + "/.t.html');await p.screenshot({path:'" + D + "/'+o})}fs.unlinkSync('" + D + "/.t.html');await b.close()})()"
subprocess.run(['node', '-e', js], check=True)
