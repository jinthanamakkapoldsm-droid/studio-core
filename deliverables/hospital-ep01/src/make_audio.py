# Music and effects for EP01, all synthesised here (no samples). Run: python src/make_audio.py out.wav  (then loudnorm, see README)
import sys, numpy as np, soundfile as sf
SR, TOT = 48000, 62.0
N = int(SR * TOT); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(3)
def at(t): return int(t * SR)
def add(sig, t, g=1.0, pan=0.0):
    i = max(0, at(t)); j = min(N, i + len(sig))
    if j <= i: return
    s = sig[:j - i] * g
    L[i:j] += s * (1 - pan) ** .5; R[i:j] += s * (1 + pan) ** .5
def env(n, a, r):
    e = np.ones(n); a = int(a * SR); r = int(r * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[-r:] *= np.linspace(1, 0, r)
    return e
def tone(f, d, wave='sine', a=.01, r=.3):
    t = np.arange(int(d * SR)) / SR
    s = np.sin(2 * np.pi * f * t) if wave == 'sine' else (2 * (t * f % 1) - 1)
    return s * env(len(t), a, r)
def noise(d, lo, hi, a=.05, r=.2):
    n = int(d * SR); x = rng.standard_normal(n); X = np.fft.rfft(x); fr = np.fft.rfftfreq(n, 1 / SR)
    X[(fr < lo) | (fr > hi)] = 0; return np.fft.irfft(X, n) / 3 * env(n, a, r)
# music: 4-chord loop at 96 bpm, soft pad + plucked arpeggio; quieter at night, thinner in the fire scene
bpm = 96; beat = 60 / bpm; bar = 4 * beat
chords = [[261.6, 329.6, 392.0], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [196.0, 246.9, 293.7]]
t0, k = 0.0, 0
while t0 < TOT:
    c = chords[k % 4]
    for f in c: add(tone(f / 2, bar + .4, a=.4, r=.6) * .05 + tone(f, bar + .4, a=.4, r=.6) * .025, t0)
    for i in range(8):
        f = c[i % 3] * (2 if i % 4 == 3 else 1)
        add(tone(f * 2, .5, a=.004, r=.45) * np.exp(-np.arange(int(.5 * SR)) / SR * 7) * .05, t0 + i * beat / 2, pan=(-.3 if i % 2 else .3))
    add(tone(c[0] / 4, bar, a=.02, r=.3) * .07, t0)
    t0 += bar; k += 1
tt = np.arange(N) / SR
duck = 1 - .55 * np.clip((tt - 25.3) / .5, 0, 1) * (1 - np.clip((tt - 30.6) / .6, 0, 1)) - .35 * np.clip((tt - 31.6) / .4, 0, 1) * (1 - np.clip((tt - 36.8) / .4, 0, 1))
fade = np.clip(tt / .6, 0, 1) * np.clip((TOT - tt) / 1.2, 0, 1)
L *= duck * fade; R *= duck * fade
def whoosh(t, g=.5, d=.55): add(noise(d, 300, 5000, a=d * .7, r=d * .3), t - d * .7, g)
for t in [1.2, 4.2, 10.2, 17.2, 21.4, 25.2, 31.2, 37.2, 43.2, 50.2, 55.2]: whoosh(t, .35)
def thud(t, g=.6):
    n = int(.35 * SR); x = np.arange(n) / SR; add(np.sin(2 * np.pi * (90 - 40 * x / .35) * x) * np.exp(-x * 14) + noise(.35, 60, 900, a=.002, r=.3) * .5, t, g)
for t in [17.3, 17.9, 18.5, 19.1, 19.7, 20.3, 20.9]: thud(t + .55, .55)          # floors land
for t in [21.5, 22.3, 23.1, 26.6, 31.7, 43.6]: thud(t + .5, .35)
def pop(t, f=880, g=.18): add(tone(f, .12, a=.002, r=.1) + tone(f * 1.5, .12, a=.002, r=.1) * .5, t, g)
for t, f in [(1.4, 784), (10.6, 660), (11.8, 784), (13.6, 988), (22.0, 784), (22.7, 880), (23.4, 988), (27.0, 784), (32.0, 660), (44.2, 784), (44.6, 880), (45.0, 988), (48.0, 784), (56.2, 1046)]: pop(t, f)
# blackout: power-down sweep, silence, generator rumble
n = int(.7 * SR); x = np.arange(n) / SR; add(np.sin(2 * np.pi * np.cumsum(np.linspace(420, 40, n)) / SR) * np.linspace(.5, 0, n), 25.35, .5)
gen = noise(4.4, 40, 220, a=.5, r=.6) * 1.4 + tone(50, 4.4, a=.5, r=.6) * .15 + tone(100, 4.4, a=.5, r=.6) * .08
add(gen, 26.3, .55)
# fire alarm: soft two-tone, low in the mix
for i in range(9): add(tone(880 if i % 2 == 0 else 660, .3, a=.01, r=.05) * .5, 32.3 + i * .48, .12)
# door chimes, stamp, ending
for i in range(4): add(tone([523, 659, 784, 1046][i], .5, a=.004, r=.45) * np.exp(-np.arange(int(.5 * SR)) / SR * 5), 37.6 + i * 1.15, .22)
thud(51.6, .8); add(noise(.15, 1000, 6000, a=.001, r=.12), 51.6, .3)
for f, d in [(523, 0), (659, .12), (784, .24), (1046, .36)]: add(tone(f, 1.4, a=.005, r=1.2) * .5, 58.6 + d, .22)
add(noise(.8, 300, 6000, a=.1, r=.6)[::-1], 58.7, .35)
out = np.stack([L, R], 1); out /= max(1e-9, np.abs(out).max()) / .8
sf.write(sys.argv[1], out, SR)
print('wrote', sys.argv[1], round(TOT, 2), 's')
