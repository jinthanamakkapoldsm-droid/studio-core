# The chosen logo: Think to be STUDIO in brush lettering. python make_logo.py   (needs fonttools, brotli, uharfbuzz)
import io, json, os, subprocess
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
D = os.path.dirname(os.path.abspath(__file__)); INK = '#12303A'
KAU, MALI4 = 'kaushan-script-latin-400-normal.woff2', 'mali-latin-400-normal.woff2'
def text(font, s, width, y, gap=0):
    """Outlines of s, scaled so the ink is `width` wide and centred on 540, baseline at y."""
    f = TTFont(f'{D}/../brand-tinysite/fonts/{font}'); f.flavor = None; b = io.BytesIO(); f.save(b); hf = hb.Font(hb.Face(b.getvalue())); buf = hb.Buffer(); buf.add_str(s); buf.guess_segment_properties(); hb.shape(hf, buf)
    gs, names, em = f.getGlyphSet(), f.getGlyphOrder(), f['head'].unitsPerEm; x = 0; place = []; bp = BoundsPen(gs)
    for i, p in zip(buf.glyph_infos, buf.glyph_positions):
        assert i.codepoint; place.append((names[i.codepoint], x + p.x_offset)); gs[place[-1][0]].draw(TransformPen(bp, (1, 0, 0, 1, place[-1][1], 0))); x += p.x_advance + gap * em
    x0, _, x1, _ = bp.bounds; k = width / (x1 - x0); pen = SVGPathPen(gs)
    for n, q in place: gs[n].draw(TransformPen(pen, (k, 0, 0, -k, 540 + (q - (x0 + x1) / 2) * k, y)))
    return f'<path d="{pen.getCommands()}" fill="{INK}"/>'
ST = lambda y, w=330: text(MALI4, 'STUDIO', w, y, .55)
stack = text(KAU, 'Think', 610, 462) + text(KAU, 'to be', 470, 712) + ST(836)
line = text(KAU, 'Think to be', 980, 250) + ST(372)
svg = lambda body, w, h, bg='': f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{bg}{body}</svg>\n'
white = lambda b: b.replace(INK, '#FFFFFF')
F = {'profile': (svg(stack, 1080, 1080, '<rect width="1080" height="1080" fill="#fff"/>'), 1080, 1080), 'stacked-dark': (svg(stack, 1080, 1080), 1080, 1080), 'stacked-white': (svg(white(stack), 1080, 1080), 1080, 1080),
     'line-dark': (svg(line, 1080, 440), 1080, 440), 'line-white': (svg(white(line), 1080, 440), 1080, 440)}
for n, (t, w, h) in F.items(): open(f'{D}/{n}.svg', 'w').write(t)
I = lambda n, w, x='': f'<img src="file://{D}/{n}.svg" style="width:{w}px;{x}">'
R = 'border-radius:50%'
pv = f'<body style="margin:0;display:flex;height:800px"><div style="flex:1;background:#d9dfe1;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly">{I("profile", 480, R)}<div style="display:flex;gap:50px;align-items:center">{I("profile", 110, R)}{I("profile", 40, R)}</div></div><div style="flex:1;display:flex;flex-direction:column"><div style="flex:1;background:#fff;display:flex;align-items:center;justify-content:center">{I("line-dark", 620)}</div><div style="flex:1;background:#1C8C93;display:flex;align-items:center;justify-content:center">{I("line-white", 620)}</div></div>'
jobs = [('<body style="margin:0">' + t, w, h, n + '.png') for n, (t, w, h) in F.items()] + [(pv, 1600, 800, 'preview.png')]
js = "const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();for(const[h,w,t,o]of " + json.dumps(jobs) + "){await p.setViewportSize({width:w,height:t});fs.writeFileSync('" + D + "/.t.html',h);await p.goto('file://" + D + "/.t.html');await p.screenshot({path:'" + D + "/'+o,omitBackground:true})}fs.unlinkSync('" + D + "/.t.html');await b.close()})()"
subprocess.run(['node', '-'], input=js, text=True, check=True)
