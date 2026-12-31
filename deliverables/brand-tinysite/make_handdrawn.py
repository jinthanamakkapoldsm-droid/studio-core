# Hand-drawn logos C (granny and the tiny building) and D (brush lettering with a crane). python make_handdrawn.py   (needs fonttools, brotli, uharfbuzz)
import io, json, os, subprocess
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
D = os.path.dirname(os.path.abspath(__file__))
TEAL, YEL, CREAM, INK = '#14737A', '#E0A21B', '#F8F0DE', '#12303A'
def text(font, s, cx, y, size, color, extra=''):
    """Text as outlines, centred on cx, so the SVG needs no font."""
    f = TTFont(f'{D}/fonts/{font}'); f.flavor = None; b = io.BytesIO(); f.save(b); hf = hb.Font(hb.Face(b.getvalue()))
    buf = hb.Buffer(); buf.add_str(s); buf.guess_segment_properties(); hb.shape(hf, buf); k = size / f['head'].unitsPerEm; gs = f.getGlyphSet(); names = f.getGlyphOrder()
    x = cx - sum(p.x_advance for p in buf.glyph_positions) * k / 2; pen = SVGPathPen(gs); xs = []
    for i, p in zip(buf.glyph_infos, buf.glyph_positions):
        assert i.codepoint, s; xs.append(x); gs[names[i.codepoint]].draw(TransformPen(pen, (k, 0, 0, -k, x + p.x_offset * k, y - p.y_offset * k))); x += p.x_advance * k
    return f'<path d="{pen.getCommands()}" fill="{color}" {extra}/>', xs
L = lambda d, w=11, c=TEAL, fill='none': f'<path d="{d}" fill="{fill}" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
ROUGH = '<filter id="r" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".007" numOctaves="1" seed="7"/><feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G"/></filter>'
wrap = lambda bg, body: f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080"><defs>{ROUGH}</defs><rect width="1080" height="1080" fill="{bg}"/><g filter="url(#r)">{body}</g></svg>\n'

# ---- C: a giant granny sets the top floor on a tiny building
c = [
  L('M452 366 C392 382 342 420 326 492 C314 560 318 640 322 712 L758 712 C762 640 766 560 754 492 C738 420 688 382 628 366', fill=CREAM),   # shoulders and body
  L('M486 372 C500 420 580 420 594 372'),                                                                                                        # collar
  L('M490 150 C478 104 508 78 540 78 C572 78 602 104 590 150', fill=CREAM), L('M524 112 C530 98 552 98 556 112 C558 124 540 128 538 118', 8),    # bun
  L('M432 270 C424 190 470 146 540 146 C610 146 656 190 648 270 C646 342 602 386 540 386 C478 386 434 342 432 270 Z', fill=CREAM),               # face
  L('M434 268 C462 262 496 238 520 196 C552 236 600 262 646 268'),                                                                               # hair line
  L('M464 296 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0 M552 296 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0 M528 292 C534 286 546 286 552 292', 8),       # glasses
  L('M484 300 C490 290 502 290 508 300 M572 300 C578 290 590 290 596 300', 8), L('M514 342 C526 358 554 358 566 342', 9),                        # happy eyes, smile
  L('M414 640 L414 712 L666 712 L666 640 L666 556 L414 556 Z', fill='#FFFFFF'), L('M414 636 C500 632 590 640 666 636', 8),                      # two floors
  ''.join(L(f'M{x} {y} h38 v36 h-38 Z', 8) for y in (576, 0) if y for x in (440, 521, 602)),
  L('M440 658 h38 v34 h-38 Z M602 658 h38 v34 h-38 Z', 8), L('M518 712 L518 660 C518 646 562 646 562 660 L562 712', 8),
  L('M404 456 L676 452 L678 508 L402 510 Z', c=TEAL, fill=YEL),                                                                                 # the floor in granny's hands
  L('M326 500 C330 548 352 560 380 536 C392 526 402 520 410 506 M418 484 C402 472 384 474 374 490', fill='none'),
  L('M754 500 C750 548 728 560 700 536 C688 526 678 520 670 506 M662 484 C678 472 696 474 706 490'),
  L('M450 530 l0 10 M540 530 l0 12 M630 530 l0 10', 8),                                                                                         # it is coming down
  L('M210 714 C420 708 660 718 872 712'), L('M236 700 L236 662 M236 664 C204 660 206 612 236 604 C266 612 268 660 236 664 Z', 9), L('M842 700 L842 668 M842 670 C816 664 818 624 842 616 C866 624 868 664 842 670 Z', 9),
]
# lettering drawn stroke by stroke: T i n y S i t e, each letter from its own left edge
B = 30; w = lambda x, d: f'<g transform="translate({x} 0)">{L(d, B)}</g>'; dot = lambda x: f'<circle cx="{x}" cy="2" r="22" fill="{YEL}"/>'
letters = w(0, 'M-4 0 C40 -6 90 -2 132 -6 M66 0 C72 44 78 90 72 132') + w(182, 'M0 50 C-2 78 2 106 0 132') + dot(182) + w(232, 'M0 134 C2 106 -2 78 0 50 M0 74 C20 42 72 40 74 82 C76 100 72 116 74 132') \
    + w(352, 'M0 50 C2 98 58 104 70 54 M72 50 C74 110 70 178 34 184 C20 186 10 182 2 174') + w(478, 'M82 14 C60 -16 2 -8 2 30 C4 72 84 62 86 102 C86 144 22 148 0 116') + w(616, 'M0 50 C-2 78 2 106 0 132') + dot(616) \
    + w(676, 'M16 0 C14 50 8 108 22 124 C32 136 44 132 54 124 M-10 48 C10 42 34 48 54 44') + w(768, 'M4 92 C40 94 88 86 84 66 C78 34 8 30 4 88 C2 144 66 146 90 114')
drawing = ''.join(c)
C = wrap(CREAM, f'<g transform="translate(540 0) scale(.9) translate(-540 28)">{drawing}</g><g transform="translate(540 744) scale(.72) translate(-430 0)">{letters}</g>' + text('mali-thai-700-normal.woff2', 'กว่าจะเป็นตึก', 540, 958, 50, TEAL)[0])

# ---- D: brush lettering; a crane lowers the dot of the first i
t, xs = text('kaushan-script-latin-400-normal.woff2', 'TinyS\u0131te', 540, 640, 236, INK)
hx = round((xs[5] + xs[6]) / 2 + 40); th, _ = text('mali-thai-700-normal.woff2', 'กว่าจะเป็นตึก', 540, 812, 62, INK)
D_ = wrap('#FFFFFF', '<g transform="translate(0 40)">' + t + th + L('M190 792 C240 788 290 796 336 792 M744 792 C790 796 840 788 890 792', 8, INK)
    + L('M206 450 L206 236 M250 446 L250 236 M206 446 L250 402 L206 358 L250 314 L206 270 L250 236 M206 236 L228 176 L250 236', 9, INK)
    + L(f'M150 236 C400 232 640 240 {hx + 54} 236 M250 268 L{hx + 14} 268 L{hx + 54} 236 M228 176 L520 234 M228 176 L156 234', 9, INK) + L(' '.join(f'M{x} 268 L{x + 22} 238 L{x + 44} 268' for x in range(256, int(hx) - 10, 44)), 7, INK)
    + L('M150 240 L150 280 L190 280 L190 240', 9, INK, INK) + L(f'M{hx} 268 L{hx} 384 M{hx - 26} 414 L{hx} 384 L{hx + 26} 414', 8, INK) + L(f'M{hx - 30} 414 h60 v40 h-60 Z', 9, INK, YEL) + '</g>')

for n, s in (('c', C), ('d', D_)): open(f'{D}/logo-{n}.svg', 'w').write(s)
I = lambda n, s, x='': f'<img src="file://{D}/logo-{n}.svg" style="width:{s}px;height:{s}px;border-radius:50%;{x}">'
half = lambda bg: f'<div style="background:{bg};flex:1;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly">' + ''.join(f'<div style="display:flex;gap:50px;align-items:center">{I(n, 380)}{I(n, 110)}{I(n, 40)}{I(n, 110, "filter:grayscale(1)")}</div>' for n in 'cd') + '</div>'
jobs = [(f'<body style="margin:0">{open(f"{D}/logo-{n}.svg").read()}', 1080, 1080, f'logo-{n}.png') for n in 'cd'] + [(f'<body style="margin:0;display:flex;height:960px">{half("#ddd")}{half("#000")}', 1800, 960, 'preview-hand.png')]
js = "const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:3});for(const[h,w,t,o]of " + json.dumps(jobs) + "){await p.setViewportSize({width:w,height:t});fs.writeFileSync('" + D + "/.t.html',h);await p.goto('file://" + D + "/.t.html');await p.screenshot({path:'" + D + "/'+o})}fs.unlinkSync('" + D + "/.t.html');await b.close()})()"
subprocess.run(['node', '-e', js], check=True)
for _, w_, h_, o in jobs:   # drawn at 3x, then reduced for clean edges
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/{o}', '-vf', f'scale={w_}:{h_}:flags=lanczos', f'{D}/.t.png'], check=True); os.replace(f'{D}/.t.png', f'{D}/{o}')
