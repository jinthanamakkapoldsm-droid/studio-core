# A whole episode playing on the desk monitor. python src/desk_clip.py <plate.png> <plate.json> <16:9 frames dir> <cards dir> <mix.wav> <out.mp4>   (add times to get stills instead: ... <out dir> 3 40.5)
# Camera is locked, as in a phone on a stand. The plate has a black screen, so adding the clip as light keeps the glass reflections.
import sys, json, subprocess, os
import numpy as np, cv2
from multiprocessing import Pool
plate, pj, frames, cards, wav, out = sys.argv[1:7]; times = [float(x) for x in sys.argv[7:]]
W, H, SW, SH = 1080, 1920, 1152, 648; K = SW / 1920; cv2.setNumThreads(1)
Q = np.float32([[x * W / 1188, y * H / 2112] for x, y in json.load(open(pj))]); M = cv2.getPerspectiveTransform(np.float32([[0, 0], [SW, 0], [0, SH], [SW, SH]]), Q)
J = json.load(open(cards + '/cards.json')); TOTAL, C = J['total'], J['cards']; N = round(TOTAL * 30)
def load(c):
    im = cv2.imread(f"{cards}/{c['name']}.png", cv2.IMREAD_UNCHANGED); im = (im if im.shape[2] == 4 else cv2.cvtColor(im, cv2.COLOR_BGR2BGRA)).astype(np.float32) / 255
    if c['kind'] != 'head': im[..., :3] *= im[..., 3:]; im = cv2.resize(im, None, fx=K, fy=K, interpolation=cv2.INTER_AREA)
    else: im[..., :3] *= im[..., 3:]
    return im
IM = {c['name']: load(c) for c in C}
bg = cv2.resize(cv2.imread(plate).astype(np.float32) / 255, (W, H), interpolation=cv2.INTER_AREA)
yy, xx = np.mgrid[0:H, 0:W]; bg *= (1 - .16 * (((xx / W - .5) ** 2 + (yy / H - .5) ** 2) * 2) ** 1.0)[..., None]; bg += np.random.default_rng(1).normal(0, .006, (H, W, 1)); bg = bg.clip(0, 1).astype(np.float32)
head = IM['head']; bg = bg * (1 - head[..., 3:]) + head[..., :3]
big = np.zeros((H * 2, W * 2), np.uint8); cv2.fillConvexPoly(big, np.int32(Q[[0, 1, 3, 2]] * 2 * 16), 255, cv2.LINE_AA, 4); mask = (cv2.resize(big, (W, H), interpolation=cv2.INTER_AREA) / 255).astype(np.float32)[..., None]
def paste(f, im, x, y, a):
    h, w = im.shape[:2]; x, y = int(round(x)), int(round(y)); x0, y0, x1, y1 = max(x, 0), max(y, 0), min(x + w, SW), min(y + h, SH)
    if x1 <= x0 or y1 <= y0: return
    s = im[y0 - y:y1 - y, x0 - x:x1 - x]; f[y0:y1, x0:x1] = f[y0:y1, x0:x1] * (1 - s[..., 3:] * a) + s[..., :3] * a
def draw(n):
    t = n / 30; f = cv2.resize(cv2.imread(f'{frames}/{n:05d}.jpg'), (SW, SH), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; A = json.load(open(f'{frames}/{n:05d}.json'))
    for c in sorted(C, key=lambda c: ('label', 'stamp', 'check', 'tag', 'logo', 'sub', 'end', 'head').index(c['kind'])):
        k = c['kind']
        if k == 'head' or not c['a'] <= t < c['b']: continue
        im = IM[c['name']]; h, w = im.shape[:2]; a = 1 if k in ('tag', 'logo', 'check') else min(1, (t - c['a']) / .12, (c['b'] - t) / .10)
        if k == 'sub': a = min(1, (t - c['a']) / .08); x, y = (SW - w) / 2, SH - h - 30
        elif k == 'tag': x, y = 34, 28
        elif k == 'logo': x, y = SW - w - 30, 24
        elif k == 'check': x, y = 215, 28
        elif k == 'stamp': x, y = (SW - w) / 2, SH * .36
        elif k == 'end': a = min(1, (t - c['a']) / .3); x = y = 0
        else:
            px, py, front = A[c['anchor']]; x = min(max(px * K - w / 2, 16), SW - w - 16); y = min(max(py * K - h - 34, 120), SH - 170 - h); bx = min(max(px * K, x + 20), x + w - 20)
            if front and py * K > y + h: cv2.line(f, (int(bx), int(y + h)), (int(px * K), int(py * K)), (1, 1, 1), 4, cv2.LINE_AA)
        paste(f, im, x, y, a)
    s = cv2.warpPerspective(f, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).clip(0, 1) * mask * .97
    g = cv2.resize(cv2.GaussianBlur(cv2.resize(s, (108, 192), interpolation=cv2.INTER_AREA), (0, 0), 11), (W, H), interpolation=cv2.INTER_CUBIC) * .22 * (1 - mask)     # light the clip throws on the room
    r = 1 - (1 - bg) * (1 - g) * (1 - s); return (r * 255 + .5).clip(0, 255).astype(np.uint8)
if __name__ == '__main__':
    if times:
        os.makedirs(out, exist_ok=True)
        with Pool(4) as p:
            for t, im in zip(times, p.imap(draw, [min(N - 1, round(t * 30)) for t in times])): cv2.imwrite(f'{out}/{t:06.1f}.png', im)
        sys.exit()
    e = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-i', wav, '-map', '0:v', '-map', '1:a', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
                          '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-t', str(TOTAL), '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    with Pool(4) as p:
        for i, im in enumerate(p.imap(draw, range(N), 4)):
            e.stdin.write(im.tobytes())
            if i % 300 == 0: print(i, N, flush=True)
    e.stdin.close(); sys.exit(e.wait())
