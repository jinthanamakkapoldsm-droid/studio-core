# Letter-only logos E, F, G: one ink, no picture. python make_wordmarks.py   (needs fonttools, brotli, uharfbuzz)
import io, json, os, subprocess
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
D = os.path.dirname(os.path.abspath(__file__)); INK = '#12303A'
KAU, MALI, MALI4 = 'kaushan-script-latin-400-normal.woff2', 'mali-latin-700-normal.woff2', 'mali-latin-400-normal.woff2'
def text(font, s, width, y, gap=0):
    """Outlines of s, scaled so the ink is `width` wide and centred on 540, baseline at y."""
    f = TTFont(f'{D}/fonts/{font}'); f.flavor = None; b = io.BytesIO(); f.save(b); hf = hb.Font(hb.Face(b.getvalue())); buf = hb.Buffer(); buf.add_str(s); buf.guess_segment_properties(); hb.shape(hf, buf)
    gs, names, em = f.getGlyphSet(), f.getGlyphOrder(), f['head'].unitsPerEm; x = 0; place = []; bp = BoundsPen(gs)
    for i, p in zip(buf.glyph_infos, buf.glyph_positions):
        assert i.codepoint; place.append((names[i.codepoint], x + p.x_offset)); gs[place[-1][0]].draw(TransformPen(bp, (1, 0, 0, 1, place[-1][1], 0))); x += p.x_advance + gap * em
    x0, _, x1, _ = bp.bounds; k = width / (x1 - x0); pen = SVGPathPen(gs)
    for n, q in place: gs[n].draw(TransformPen(pen, (k, 0, 0, -k, 540 + (q - (x0 + x1) / 2) * k, y)))
    return f'<path d="{pen.getCommands()}" fill="{INK}"/>'
LOGOS = {'e': text(KAU, 'Think', 660, 590) + text(MALI4, 'STUDIO', 330, 730, .55),
         'f': text(KAU, 'Thinkmade', 850, 570) + text(MALI4, 'STUDIO', 330, 690, .55),
         'g': text(MALI, 'think', 520, 500) + text(MALI, 'to be', 520, 690) + text(MALI4, 'STUDIO', 330, 800, .55)}
for n, s in LOGOS.items(): open(f'{D}/logo-{n}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080"><rect width="1080" height="1080" fill="#fff"/>{s}</svg>\n')
I = lambda n, s: f'<img src="file://{D}/logo-{n}.svg" style="width:{s}px;height:{s}px;border-radius:50%">'
jobs = [(f'<body style="margin:0">{open(f"{D}/logo-{n}.svg").read()}', 1080, 1080, f'logo-{n}.png') for n in LOGOS] + [('<body style="margin:0;display:flex;height:700px;background:#d9dfe1;justify-content:space-evenly">' + ''.join(f'<div style="display:flex;flex-direction:column;align-items:center;justify-content:space-evenly">{I(n, 440)}<div style="display:flex;gap:50px;align-items:center">{I(n, 110)}{I(n, 40)}</div></div>' for n in LOGOS), 1600, 700, 'preview-wordmarks.png')]
js = "const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();for(const[h,w,t,o]of " + json.dumps(jobs) + "){await p.setViewportSize({width:w,height:t});fs.writeFileSync('" + D + "/.t.html',h);await p.goto('file://" + D + "/.t.html');await p.screenshot({path:'" + D + "/'+o})}fs.unlinkSync('" + D + "/.t.html');await b.close()})()"
subprocess.run(['node', '-e', js], check=True)
