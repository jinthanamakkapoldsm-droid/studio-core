# Cuts one long recording into one wav per script line. python cut_voice.py <recording.wav> <cuts.json> <out dir> <voice.json>
# cuts.json: {"line id": [start, end], ...} in seconds of the recording. Every line is levelled to the same loudness and gets 10 ms edges.
import sys, json, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
rec, cuts, out, vj = sys.argv[1:]
y, sr = sf.read(rec); y = sosfilt(butter(2, 80, 'high', fs=sr, output='sos'), y); os.makedirs(out, exist_ok=True); d = {}
for k, (a, b) in json.load(open(cuts)).items():
    s = y[int(max(0, a - .05) * sr):int((b + .09) * sr)].copy(); n = int(.01 * sr); s[:n] *= np.linspace(0, 1, n); s[-n * 4:] *= np.linspace(1, 0, n * 4)
    r = np.abs(s); s *= .13 / np.sqrt(np.mean(s[r > r.max() * .1] ** 2)); s = resample_poly(s, 2, 1) if sr == 24000 else s
    sf.write(f'{out}/{k}.wav', s, 48000 if sr == 24000 else sr); d[k] = round(len(s) / 48000, 3)
json.dump(d, open(vj, 'w'), indent=1); print(len(d), 'lines', round(sum(d.values()), 1), 's')
