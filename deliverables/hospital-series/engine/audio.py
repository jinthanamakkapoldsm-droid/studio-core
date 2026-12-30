# Voice + music + effects for one episode; music and effects are synthesised here (no samples).
# (in the episode folder) python ../hospital-series/engine/audio.py <folder with one wav per line> <raw.wav>   then loudnorm, see README
import sys, json, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
J = json.load(open('src/cues.json')); sr = 48000; N = int(sr * J['total']); rng = np.random.default_rng(4)
M, F, W = np.zeros((N, 2)), np.zeros((N, 2)), np.zeros(N)
bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=sr, output='sos'), x)
U = lambda d: np.arange(int(d * sr)) / sr
def add(B, x, t, g=1., pan=0.):
    i = max(0, int(t * sr)); x = x[:max(0, N - i)]; B[i:i + len(x), 0] += x * g * (1 - pan); B[i:i + len(x), 1] += x * g * (1 + pan)
def edge(x, a, b): u = np.arange(len(x)) / sr; return x * np.minimum(u / a, 1) * np.minimum((len(x) / sr - u) / b, 1)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def pad(m, d): u = U(d); f = hz(m); return edge(np.sin(2 * np.pi * f * u) + .5 * np.sin(2 * np.pi * f * 1.003 * u) + .15 * np.sin(4 * np.pi * f * u), .5, .8)
def pluck(m, d=.9): u = U(d); f = hz(m); return (np.sin(2 * np.pi * f * u) + .3 * np.sin(6 * np.pi * f * u) * np.exp(-u * 18)) * np.exp(-u * 5) * np.minimum(u * 400, 1)
# music: slow 4-chord loop, 84 bpm; sparse in the first two chapters, fuller afterwards
b = 60 / 84; CH = [[48, 60, 64, 67], [45, 57, 60, 64], [41, 57, 60, 65], [43, 59, 62, 67]]; full = J['chapters'][2]; k = 0
while k * b / 2 < J['total'] - 1:
    t = k * b / 2; c = CH[k // 8 % 4]
    if k % 8 == 0:
        for m in c[1:]: add(M, pad(m, 4 * b + .6), t, .035)
        add(M, pad(c[0], 4 * b + .3), t, .06)
    if t >= full or k % 4 == 0: add(M, pluck(c[1:][k % 3] + (12 if k % 4 == 3 else 0) + 12), t, .06, .3 * (-1) ** k)
    if t >= full and k % 4 == 0: add(M, pluck(c[0], .5), t, .1)
    k += 1
tt = np.arange(N) / sr
for a, e in J['quiet']: M *= (1 - .9 * np.clip((tt - a) / .15, 0, 1) * np.clip((e - tt) / .3, 0, 1))[:, None]
nz = lambda d, lo, hi: bp(rng.standard_normal(int(d * sr)), lo, hi)
def fx(n, t, *a):
    if n == 'pop': u = U(.12); add(F, np.sin(2 * np.pi * (520 * u + 1500 * u * u)) * np.exp(-u * 30), t, .2)
    elif n == 'tick':
        for i, m in enumerate((76, 83)): add(F, pluck(m, .7), t + i * .09, .22)
    elif n == 'dot': add(F, pluck([72, 74, 76, 79, 81, 84][a[0] % 6], .3), t, .1, (-.4 + .16 * (a[0] % 6)))
    elif n == 'thud': u = U(.35); add(F, np.sin(2 * np.pi * (85 * u - 45 * u * u)) * np.exp(-u * 13) + nz(.35, 80, 900) * np.exp(-u * 30), t, a[0] if a else .5)
    elif n == 'stamp': fx('thud', t, .9); add(F, nz(.12, 900, 6000) * np.exp(-U(.12) * 40), t, .5)
    elif n == 'engine': u = U(a[0]); x = np.tanh(2 * np.sin(2 * np.pi * 42 * u + 1.5 * np.sin(2 * np.pi * 6 * u))) + .5 * nz(a[0], 60, 500); add(F, edge(bp(x, 50, 420), .4, .6), t, .13 * (a[1] if len(a) > 1 else 1))
    elif n == 'bump':
        for i in range(int(a[0] / .55)): add(F, nz(.18, 90, 700) * np.exp(-U(.18) * 22), t + i * .55 + rng.uniform(0, .12), .4)
    elif n == 'cricket': u = U(a[0]); add(F, edge(np.sin(2 * np.pi * 4300 * u) * (np.sin(2 * np.pi * 17 * u) > .2) * (np.sin(2 * np.pi * .9 * u) > 0), .3, .8), t, .022)
    elif n == 'bird':
        for i in range(3): u = U(.12); add(F, np.sin(2 * np.pi * (2600 * u + 5000 * u * u * (1 if i % 2 else -1))) * np.sin(np.pi * u / .12) ** 2, t + i * .17, .05, .4)
    elif n == 'air': add(F, edge(nz(a[0], 400, 2600), .5, .6), t, .1)
    elif n == 'down': u = U(.8); add(F, np.sin(2 * np.pi * (380 * u - 215 * u * u)) * (1 - u / .8), t, .28)
    elif n == 'chime':
        for i, m in enumerate((72, 76, 79)): add(F, pluck(m, 1.1), t + i * .1, .18)
    elif n == 'fire': x = nz(a[0], 200, 1600) * .5 + nz(a[0], 1500, 6000) * np.convolve(rng.random(int(a[0] * sr)) > .9996, np.exp(-np.arange(200) / 40), 'full')[:int(a[0] * sr)] * 2; add(F, edge(x, .5, .5), t, .07)
    elif n == 'alarm':
        for i in range(int(a[0] / .45)): u = U(.3); add(F, edge(np.sin(2 * np.pi * (880 if i % 2 else 660) * u), .01, .05), t + i * .45, .06)
    elif n == 'roll': add(F, edge(nz(a[0], 120, 900), .3, .4), t, .16)
    elif n == 'steps':
        for i in range(int(a[0] / .16)): add(F, nz(.06, 200, 1500) * np.exp(-U(.06) * 60), t + i * .16 + rng.uniform(0, .05), .22, rng.uniform(-.4, .4))
    elif n == 'whoosh': u = np.linspace(0, 1, int(.6 * sr)); add(F, nz(.6, 300, 3500)[:len(u)] * np.sin(np.pi * u) ** 2, t, .35)
    elif n == 'shimmer':
        for i in range(10): add(F, pluck(84 + [0, 4, 7, 11, 12][i % 5], .8), t + i * .12, .05, .4 * (-1) ** i)
    elif n == 'low': u = U(1.6); add(F, edge(np.sin(2 * np.pi * 62 * u) + .4 * np.sin(2 * np.pi * 93 * u), .05, 1.2), t, .3)
    elif n == 'coin': u = U(.4); f = rng.uniform(2000, 2600); add(F, (np.sin(2 * np.pi * f * u) + .6 * np.sin(2 * np.pi * f * 1.5 * u)) * np.exp(-u * 14), t, .06, rng.uniform(-.3, .3))
    elif n == 'end':
        for i, m in enumerate((60, 64, 67, 72)): add(F, pluck(m + 12, 1.8) + .5 * pluck(m, 1.8), t + i * .11, .16)
    else: raise SystemExit('unknown cue ' + n)
for c in J['fx']: fx(*c)
for c in J['chapters'][1:]: fx('whoosh', c)
for lid, t in J['at'].items():
    y, r = sf.read(f'{sys.argv[1]}/{lid}.wav'); assert r == sr; i = int((t - .05) * sr); y = y[:N - i]; W[i:i + len(y)] += y
e = np.zeros(N // 480 + 1)                                        # 1 while a line is being spoken, pauses inside it included
for k, t in J['at'].items(): e[int(max(0, t - .2) * 100):int((J['end'][k] + .15) * 100)] = 1
e = np.convolve(np.pad(e, 6, 'edge'), np.ones(13) / 13, 'valid'); duck = np.interp(np.arange(N), np.arange(len(e)) * 480, e)[:, None]
fade = (np.clip(tt / .5, 0, 1) * np.clip((J['total'] - tt) / 1.5, 0, 1))[:, None]
bed = (M * .62 * (1 - .5 * duck) + F * .62 * (1 - .45 * duck)) * fade
# While somebody speaks, music + effects may never come closer than FLOOR dB to the voice, whatever the effect. Peaks (crackle, thuds) are held down too.
FLOOR = 14; rms = lambda x: np.sqrt((x ** 2).mean()); vr = rms(W[np.abs(W) > .01]); H = 480
def report(b): return {k: round(20 * np.log10(vr / rms(b[int(t * sr):int(J['end'][k] * sr)])), 1) for k, t in J['at'].items()}
before = report(bed); mono = np.abs(bed).max(1); n = len(mono) // H; lv = np.sqrt((mono[:n * H].reshape(n, H) ** 2).mean(1)); pk = mono[:n * H].reshape(n, H).max(1)
lv = np.sqrt(np.convolve(lv ** 2, np.ones(20) / 20, 'same')); lim = vr * 10 ** (-FLOOR / 20)
g = np.minimum(1, np.minimum(lim / (lv + 1e-9), lim * 4 / (pk + 1e-9))); d10 = duck[:n * H:H, 0]; g = 1 - (1 - g) * np.clip(d10, 0, 1)
free = np.minimum(1, np.minimum(vr * .7 / (lv + 1e-9), vr * 2.5 / (pk + 1e-9))); g = np.minimum(g, free)                    # between lines: effects stay below the voice as well
g = np.array([g[max(0, i - 6):i + 7].min() for i in range(n)]); g = np.convolve(np.pad(g, 6, 'edge'), np.ones(13) / 13, 'valid')
bed *= np.interp(np.arange(N), np.arange(n) * H + H / 2, g)[:, None]; after = report(bed)
x = bed + W[:, None]; x *= .8 / np.abs(x).max(); sf.write(sys.argv[2], x, sr)
print('voice over bed per line, dB (before -> after)'); print('  '.join(f'{k} {before[k]}->{after[k]}' for k in after)); assert min(after.values()) >= FLOOR - 1.5, 'a line is too close to the bed'
