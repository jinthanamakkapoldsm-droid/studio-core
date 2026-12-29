"""Studio video tools: subtitles, sound and effects on top of FFmpeg. Run through ./vt; `vt <command> -h` for options."""
import argparse, json, os, re, subprocess, sys, tarfile, tempfile, urllib.request
from pathlib import Path
T = Path(os.environ.get('STUDIO_TOOLS', Path.home() / '.studio-tools'))
REL = 'https://github.com/k2-fsa/sherpa-onnx/releases/download/'
MODELS = {  # name: (address, file that proves it is complete)
    'whisper': (REL + 'asr-models/sherpa-onnx-whisper-turbo.tar.bz2', 'sherpa-onnx-whisper-turbo/turbo-tokens.txt'),
    'vad': (REL + 'asr-models/silero_vad.onnx', 'silero_vad.onnx'),
    'split': (REL + 'source-separation-models/sherpa-onnx-spleeter-2stems-fp16.tar.bz2', 'sherpa-onnx-spleeter-2stems-fp16/vocals.fp16.onnx')}
SR = 48000

def die(m): sys.exit('vt: ' + m)
def ff(*a):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', '-v', 'error', '-y', *map(str, a)], capture_output=True, text=True)
    if r.returncode: die('ffmpeg failed: ' + r.stderr.strip()[-900:])
def probe(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(f)], capture_output=True, text=True)
    if r.returncode: die(f'cannot read {f}')
    d = json.loads(r.stdout); v = next((s for s in d['streams'] if s['codec_type'] == 'video'), None)
    n, m = (map(int, v['r_frame_rate'].split('/')) if v else (0, 1))
    return dict(dur=float(d['format'].get('duration', 0)), w=v and v['width'], h=v and v['height'], fps=n / (m or 1), vcodec=v and v['codec_name'],
                audio=next((s['codec_name'] for s in d['streams'] if s['codec_type'] == 'audio'), None), mb=int(d['format']['size']) / 1e6)
def guard(out, *ins):
    if any(Path(out).resolve() == Path(i).resolve() for i in ins if i): die('the output would overwrite an input: choose another name')
    Path(out).resolve().parent.mkdir(parents=True, exist_ok=True)
X264 = ['-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']
AAC = ['-c:a', 'aac', '-b:a', '256k', '-ar', str(SR)]
def model(k):
    url, mark = MODELS[k]; d = T / 'models'; d.mkdir(parents=True, exist_ok=True); p = d / mark
    if p.exists(): return p.parent if k != 'vad' else p
    print(f'downloading the {k} model (once per machine)...', file=sys.stderr); tmp = d / (url.rsplit('/', 1)[1] + '.part')
    urllib.request.urlretrieve(url, tmp)
    if k == 'vad': tmp.rename(p); return p
    with tempfile.TemporaryDirectory(dir=d) as x:
        with tarfile.open(tmp) as t: t.extractall(x, filter='data')
        top = next(Path(x).iterdir()); top.rename(d / top.name)
    tmp.unlink(); return p.parent

# ---------- subtitles ----------
def ts(t, c=','): ms = round(t * 1000); return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}{c}{ms%1000:03}'
def read_srt(f):
    out = []
    for b in re.split(r'\n\s*\n', Path(f).read_text('utf-8-sig').replace('\r', '').strip()):
        m = re.search(r'(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)[^\n]*\n(.*)', b, re.S)
        if m: g = m.groups(); q = [int(x) for x in g[:8]]; out.append((q[0]*3600+q[1]*60+q[2]+q[3]/1000, q[4]*3600+q[5]*60+q[6]+q[7]/1000, g[8].strip()))
    if not out: die(f'no subtitles found in {f}')
    return out
def words(t):
    from pythainlp.tokenize import word_tokenize
    out = []
    for i, q in enumerate(re.split(r'(\*[^*]+\*)', t)): out += [q] if i % 2 else word_tokenize(q, engine='newmm', keep_whitespace=True) if q else []
    return out
def width(t): return len(re.sub('[*\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]', '', t))   # marks above and below take no room
def wrap(t, n):
    """Lines of at most n letters, cut between Thai words and never before a closing mark."""
    L = ['']
    for w in words(' '.join(t.split())):
        if L[-1].strip() and width(L[-1] + w.rstrip()) > n and w.strip() not in ('ๆ', 'ฯ', '?', '!', '.', ','): L.append('')
        L[-1] += w if L[-1] else w.lstrip()
    L = [x.strip() for x in L if x.strip()]
    if len(L) == 2 and width(L[1]) < n * .35:      # avoid one stray word on the last line
        a = wrap(t, max(8, (width(t) + 1) * 6 // 10)); L = a if len(a) == 2 else L
    return L
def cmd_transcribe(a):
    import numpy as np, sherpa_onnx as so
    d = model('whisper'); vad = model('vad'); out = Path(a.out or Path(a.input).with_suffix('.srt')); guard(out, a.input)
    raw = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', a.input, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True)
    if raw.returncode: die('no readable sound in ' + a.input)
    x = np.frombuffer(raw.stdout, 'float32')
    c = so.VadModelConfig(); c.silero_vad.model = str(vad); c.silero_vad.threshold = .45; c.silero_vad.min_silence_duration = .25; c.silero_vad.min_speech_duration = .2; c.silero_vad.max_speech_duration = 7; c.sample_rate = 16000
    v = so.VoiceActivityDetector(c, buffer_size_in_seconds=60); seg = []
    def drain():
        while not v.empty(): seg.append((v.front.start / 16000, np.array(v.front.samples, 'float32'))); v.pop()
    for i in range(0, len(x), 512): v.accept_waveform(x[i:i+512]); drain()
    v.flush(); drain()
    def pieces(s, y, top=8):                      # speech without a pause can outgrow the recogniser: cut it at the quietest moment
        if len(y) <= top * 16000: return [(s, y)]
        lo, hi = 4 * 16000, min(top * 16000, len(y) - 16000); h = 1600
        k = min(range(lo, hi, h), key=lambda i: float(np.abs(y[i:i+h]).mean())) + h // 2
        return [(s, y[:k])] + pieces(s + k / 16000, y[k:], top)
    seg = [q for s, y in seg for q in pieces(s, y)]
    r = so.OfflineRecognizer.from_whisper(encoder=str(d/'turbo-encoder.int8.onnx'), decoder=str(d/'turbo-decoder.int8.onnx'), tokens=str(d/'turbo-tokens.txt'), language=a.lang, task='transcribe', num_threads=os.cpu_count() or 2)
    cues = []
    for s, y in seg:
        n = len(y) / 16000; z = np.concatenate([np.zeros(1600, 'float32'), y, np.zeros(24000, 'float32')])
        q = r.create_stream(); q.set_option('max_tokens_per_second', '25'); q.accept_waveform(16000, z); r.decode_stream(q); t = q.result.text.strip()
        if not t: continue
        parts = []                                  # keep the pauses heard by the recogniser, then cut what is still too long
        for w in t.split():
            if parts and width(parts[-1] + w) < a.chars: parts[-1] += ' ' + w
            else: parts.append(w)
        parts = [q for w in parts for q in wrap(w, a.chars)]; tot = sum(width(p) for p in parts) or 1; at = s
        for p in parts: e = at + n * width(p) / tot; cues.append((at, e, p)); at = e
    out.write_text('\n'.join(f'{i}\n{ts(b)} --> {ts(e)}\n{t}\n' for i, (b, e, t) in enumerate(cues, 1)), 'utf-8')
    print(f'{out}: {len(cues)} lines. Machine transcript: check names, numbers and tone-mark pairs before use.')
def cmd_subs(a):
    p = probe(a.input); guard(a.out, a.input, a.srt); W, H = p['w'], p['h']; tall = H > W
    size = a.size or round((W if tall else H) * (.068 if tall else .058)); n = a.chars or int(W * (.70 if tall else .72) / (size * .50))
    y = a.y if a.y is not None else (.62 if tall else .88); pos = f'{{\\an5\\pos({int(W * (.46 if tall else .5))},{int(H * y)})'   # left of the app buttons, above the caption area
    hexc = lambda c: '&H00' + c[4:6] + c[2:4] + c[0:2]
    col = a.color.lstrip('#').upper(); hi = a.highlight.lstrip('#').upper()
    if not all(re.fullmatch('[0-9A-F]{6}', c) for c in (col, hi)): die('colours are written like FFFFFF')
    box = a.style == 'box'; ev = []
    clean = lambda s: s.replace('\\', '').replace('{', '(').replace('}', ')')
    at = lambda t: ts(t, '.')[1:-1]
    for b, e, t in read_srt(a.srt):
        t = clean(re.sub('<[^>]+>', '', t)); L = wrap(t, n)
        if len(L) > 2: print(f'note: {len(L)} lines at {ts(b)}; shorten it or split the cue', file=sys.stderr)
        intro = '\\fad(80,60)}' if a.style != 'pop' else '\\fscx82\\fscy82\\t(0,110,\\fscx104\\fscy104)\\t(110,190,\\fscx100\\fscy100)}'
        if a.style == 'word':
            L = [l.replace('*', '') for l in L]
            ws = [[w for w in words(l) if w] for l in L]; flat = [w for l in ws for w in l if w.strip()]; tot = sum(width(w) + 1 for w in flat); c = b
            for i, w in enumerate(flat):
                d = (e - b) * (width(w) + 1) / tot; k = -1; txt = []
                for l in ws:
                    s = ''
                    for q in l:
                        if q.strip(): k += 1
                        s += f'{{\\c{hexc(hi)}&}}{q}{{\\c{hexc(col)}&}}' if q.strip() and k == i else q
                    txt.append(s)
                ev.append(f'Dialogue: 0,{at(c)},{at(c + d)},S,,0,0,0,,{pos}}}' + '\\N'.join(txt)); c += d
        else: 
            x = '\\N'.join(L).split('*')               # *word* in the .srt takes the highlight colour
            if len(x) % 2 == 0: die(f'unpaired * at {ts(b)}')
            ev.append(f'Dialogue: 0,{at(b)},{at(e)},S,,0,0,0,,{pos}{intro}' + ''.join(q if i % 2 == 0 else f'{{\\c{hexc(hi)}&}}{q}{{\\c{hexc(col)}&}}' for i, q in enumerate(x)))
    # libass measures a font by its full line height, 1.495 em for Kanit
    ass = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: S,Kanit,{round(size * 1.495)},{hexc(col)},{hexc(col)},{'&H30101010' if box else '&H00101010'},&H80000000,-1,0,0,0,100,100,0,0,{3 if box else 1},{round(size * (.22 if box else .09), 1)},{0 if box else round(size * .03, 1)},5,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + '\n'.join(ev) + '\n'
    with tempfile.TemporaryDirectory() as d:
        f = Path(d) / 's.ass'; f.write_text(ass, 'utf-8')
        ff('-i', a.input, '-vf', f"ass={f}:fontsdir={T / 'fonts'}", *X264, '-c:a', 'copy', a.out)
    print(a.out)

# ---------- sound ----------
def cmd_audio(a):
    p = probe(a.input); guard(a.out, a.input, a.voice, a.music)
    if not p['w']: die('the first file must be a video')
    ins, f, mix = ['-i', a.input], [], []
    def add(path, *pre): ins.extend([*pre, '-i', path]); return sum(1 for q in ins if q == '-i') - 1
    fmt = f'aresample={SR},aformat=channel_layouts=stereo'; D = p['dur']; key = []
    if p['audio'] and not a.mute: f.append(f'[0:a]{fmt},volume={a.original_db}dB[org]'); mix.append('[org]')
    if a.voice:
        i = add(a.voice); f.append(f'[{i}:a]{fmt},highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=6:release=120,loudnorm=I=-16:TP=-2,aresample={SR},adelay={int(a.voice_at * 1000)}:all=1,apad,atrim=0:{D},asplit=2[vo][key]'); mix.append('[vo]'); key = ['[key]']
    if a.music:
        i = add(a.music, '-stream_loop', '-1'); f.append(f'[{i}:a]{fmt},atrim=0:{D},loudnorm=I=-16:TP=-2,aresample={SR},volume={a.music_db}dB,afade=t=in:d=0.4,afade=t=out:st={max(0, D - 1.5)}:d=1.5[mu]')
        if key: f.append('[mu][key]sidechaincompress=threshold=0.02:ratio=6:attack=25:release=350[md]'); mix.append('[md]'); key = []
        else: mix.append('[mu]')
    if key: f.append('[key]anullsink')
    for s in a.sfx or []:
        m = re.fullmatch(r'(.+)@([\d.]+)(?:@(-?[\d.]+))?', s) or die(f'write effects as file.wav@seconds or file.wav@seconds@dB: {s}')
        i = add(m[1]); f.append(f'[{i}:a]{fmt},volume={m[3] or 0}dB,adelay={int(float(m[2]) * 1000)}:all=1[fx{i}]'); mix.append(f'[fx{i}]')
    if not mix: die('nothing to mix: give --voice, --music or --sfx')
    f.append(f"{''.join(mix)}amix=inputs={len(mix)}:normalize=0:duration=longest,apad,atrim=0:{D}[out]")
    with tempfile.TemporaryDirectory() as d:
        w = f'{d}/mix.wav'; ff(*ins, '-filter_complex', ';'.join(f), '-map', '[out]', '-c:a', 'pcm_f32le', w)
        ff('-i', a.input, '-i', w, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', norm(w, a.lufs), *AAC, '-movflags', '+faststart', a.out)
    print(a.out); loud(a.out)
def norm(f, i):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', '-i', str(f), '-af', f'loudnorm=I={i}:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
    if 'inf' in m['input_i']: die('the mix is silent')
    return f"loudnorm=I={i}:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
def loud(f):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', '-i', str(f), '-map', '0:a:0', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    i, k = re.findall(r'I:\s+(-?[\d.]+|-inf) LUFS', r), re.findall(r'Peak:\s+(-?[\d.]+|-inf) dBFS', r)
    if i: print(f'loudness {i[-1]} LUFS, true peak {k[-1]} dBFS')
def cmd_clean(a):
    guard(a.out, a.input); v = probe(a.input)['w']
    ff('-i', a.input, '-af', f'highpass=f=80,afftdn=nr={a.strength}:nf=-35:tn=1,loudnorm=I=-16:TP=-1.5', *(['-c:v', 'copy', *AAC] if v else ['-ar', SR]), a.out); print(a.out); loud(a.out)
def cmd_split(a):
    import numpy as np, sherpa_onnx as so, soundfile as sf
    d = model('split'); o = Path(a.out); o.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as t:
        ff('-i', a.input, '-vn', '-ac', '2', '-ar', '44100', f'{t}/a.wav'); x, sr = sf.read(f'{t}/a.wav', dtype='float32', always_2d=True)
    m = so.OfflineSourceSeparationModelConfig(spleeter=so.OfflineSourceSeparationSpleeterModelConfig(vocals=str(d/'vocals.fp16.onnx'), accompaniment=str(d/'accompaniment.fp16.onnx')), num_threads=os.cpu_count() or 2, provider='cpu')
    r = so.OfflineSourceSeparation(so.OfflineSourceSeparationConfig(model=m)).process(sample_rate=sr, samples=np.ascontiguousarray(x.T))
    for n, s in zip(('voice', 'music'), r.stems): sf.write(o / f'{n}.wav', np.array(s.data).T, r.sample_rate); print(o / f'{n}.wav')
SFX = ['whoosh', 'pop', 'hit', 'coin', 'drip', 'click', 'riser', 'ding', 'shutter', 'type']
def cmd_sfx(a):
    import numpy as np, soundfile as sf
    from scipy.signal import butter, sosfilt
    rng = np.random.default_rng(a.seed); U = lambda d: np.arange(int(d * SR)) / SR; S = np.sin; tau = 2 * np.pi
    nz = lambda u, lo, hi: sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), rng.standard_normal(len(u)))
    def make(n):
        if n == 'whoosh': u = U(.5); return nz(u, 300, 4000) * S(np.pi * (u / .5) ** 1.6) ** 2
        if n == 'pop': u = U(.14); return S(tau * (420 * u + 1260 * u * u)) * np.exp(-u * 28)
        if n == 'hit': u = U(.6); return S(tau * (58 * u + 2.6 * (1 - np.exp(-u * 20)))) * np.exp(-u * 8) + .25 * nz(u, 800, 5000) * np.exp(-u * 60)
        if n == 'coin': u = U(.6); return (S(tau * 1975 * u) * (u < .07) + S(tau * 2637 * u) * (u >= .07)) * np.exp(-u * 8)
        if n == 'drip': u = U(.2); return S(tau * (500 * u + 2600 * u * u)) * np.exp(-u * 20)
        if n == 'click': u = U(.03); return nz(u, 1500, 9000) * np.exp(-u * 220)
        if n == 'riser': u = U(1.6); return (nz(u, 800, 9000) * .6 + S(tau * (160 * u + 170 * u * u)) * .5) * (u / 1.6) ** 2.2
        if n == 'ding': u = U(1.4); return sum(S(tau * f * u) * g for f, g in ((1318, 1), (2637, .4), (3951, .2))) * np.exp(-u * 4)
        if n == 'shutter': u = U(.16); return nz(u, 1200, 9000) * (np.exp(-u * 130) + .8 * np.exp(-np.abs(u - .085) * 160))
        u = U(.9); return sum(np.concatenate([np.zeros(int(k * SR)), nz(U(.03), 1800, 8000) * np.exp(-U(.03) * 200)])[:len(u)] if k + .03 >= .9 else np.pad(nz(U(.03), 1800, 8000) * np.exp(-U(.03) * 200), (int(k * SR), len(u) - int(k * SR) - len(U(.03)))) for k in np.cumsum(rng.uniform(.07, .13, 7)))
    o = Path(a.out); o.mkdir(parents=True, exist_ok=True)
    for n in a.names or SFX:
        x = make(n); k = min(240, len(x) // 4); x = x / np.abs(x).max() * .7; x[:24] *= np.linspace(0, 1, 24); x[-k:] *= np.linspace(1, 0, k); sf.write(o / f'{n}.wav', x, SR); print(o / f'{n}.wav')

# ---------- picture ----------
LOOKS = {'warm': 'colorbalance=rm=.06:bm=-.06:rh=.03:bh=-.04,eq=contrast=1.05:saturation=1.08', 'cool': 'colorbalance=rm=-.05:bm=.06:rs=-.03:bs=.05,eq=contrast=1.05',
         'punch': 'eq=contrast=1.14:saturation=1.28:gamma=.98', 'film': "curves=all='0/0.05 0.25/0.23 0.75/0.79 1/0.95',eq=saturation=.88,noise=alls=6:allf=t", 'mono': 'hue=s=0,eq=contrast=1.15'}
def rng_(s):
    m = re.fullmatch(r'([\d.]+)-([\d.]+)', s); return (float(m[1]), float(m[2])) if m and float(m[1]) < float(m[2]) else die(f'write a time range as 3.5-4.2, not {s}')
def cmd_fx(a):
    p = probe(a.input); guard(a.out, a.input); W, H = p['w'], p['h']; v = []
    if a.look: v.append(LOOKS[a.look])
    z, sx, sy = '1', '0', '0'
    for s in a.punch or []: b, e = rng_(s); z += f'+{a.amount}*between(t,{b},{e})'
    for s in a.push or []: b, e = rng_(s); z += f'+{a.amount}*between(t,{b},{e})*(t-{b})/({e - b})'
    for s in a.shake or []: b, e = rng_(s); z += f'+.05*between(t,{b},{e})'; q = f'*between(t,{b},{e})*({e}-t)/({e - b})'; sx += f'+{W * .02}*sin(t*71){q}'; sy += f'+{W * .02}*cos(t*89){q}'
    if a.punch or a.push or a.shake: v.append(f"scale=w='2*trunc({W}*({z})/2)':h='2*trunc({H}*({z})/2)':eval=frame:flags=bicubic,crop={W}:{H}:x='(iw-{W})/2+({sx})':y='(ih-{H})/2+({sy})'")
    for t in a.flash or []: v.append(f"drawbox=c=white@.85:t=fill:enable='between(t,{t},{t + .05})',drawbox=c=white@.45:t=fill:enable='between(t,{t + .05},{t + .1})',drawbox=c=white@.18:t=fill:enable='between(t,{t + .1},{t + .15})'")
    if a.vignette: v.append('vignette=PI/5')
    if a.fade_in: v.append(f'fade=t=in:d={a.fade_in}')
    if a.fade_out: v.append(f"fade=t=out:st={p['dur'] - a.fade_out}:d={a.fade_out}")
    au = []
    if a.speed != 1:
        if not .5 <= a.speed <= 4: die('speed goes from 0.5 to 4')
        v.append(f'setpts=PTS/{a.speed}'); au = ['-af', f'atempo={a.speed}']
    if not v: die('choose at least one effect')
    ff('-i', a.input, '-vf', ','.join(v + [f"fps={p['fps']:.5g}"]), *au, *X264, *(AAC if au else ['-c:a', 'copy']), a.out); print(a.out)
def cmd_vertical(a):
    guard(a.out, a.input); W, H = 1080, 1920
    f = (f'split[a][b];[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},gblur=sigma=40,eq=brightness=-.12[bg];[b]scale={W}:{H}:force_original_aspect_ratio=decrease[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2'
         if a.mode == 'blur' else f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}:x='(iw-{W})*{a.focus}'")
    ff('-i', a.input, '-vf', f + ',setsar=1', *X264, '-c:a', 'copy', a.out); print(a.out)
def cmd_join(a):
    guard(a.out, *a.inputs); P = [probe(f) for f in a.inputs]; W, H, d = P[0]['w'], P[0]['h'], a.dur
    if len(P) < 2: die('give two clips or more')
    if d and min(p['dur'] for p in P) <= d * 2: die('a clip is too short for this transition')
    ins, f = [], []
    for i, (n, p) in enumerate(zip(a.inputs, P)):
        ins += ['-i', n]; f.append(f"[{i}:v]scale={W}:{H}:force_original_aspect_ratio=decrease,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2,setsar=1,fps={P[0]['fps']:.5g},format=yuv420p,settb=AVTB[v{i}]")
        f.append((f'[{i}:a]aresample={SR},aformat=channel_layouts=stereo,apad' if p['audio'] else f'anullsrc=r={SR}:cl=stereo') + f",atrim=0:{p['dur']}[a{i}]")
    if a.transition == 'cut': f.append(''.join(f'[v{i}][a{i}]' for i in range(len(P))) + f'concat=n={len(P)}:v=1:a=1[v][a]')
    else:
        t, v, s = P[0]['dur'], 'v0', 'a0'
        for i in range(1, len(P)): f += [f'[{v}][v{i}]xfade=transition={a.transition}:duration={d}:offset={t - d}[x{i}]', f'[{s}][a{i}]acrossfade=d={d}[y{i}]']; v, s = f'x{i}', f'y{i}'; t += P[i]['dur'] - d
        f.append(f'[{v}]null[v];[{s}]anull[a]')
    ff(*ins, '-filter_complex', ';'.join(f), '-map', '[v]', '-map', '[a]', *X264, *AAC, a.out); print(a.out)
def cmd_check(a):
    p = probe(a.input); print(f"{p['w']}x{p['h']} {p['fps']:.3g} fps {p['dur']:.2f} s {p['vcodec']}/{p['audio'] or 'no sound'} {p['mb']:.1f} MB")
    if p['audio']: loud(a.input)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', '-i', a.input, '-vf', 'scale=270:-2,blackdetect=d=0.1:pix_th=0.05,freezedetect=n=-60dB:d=2', '-an', '-f', 'null', '-'], capture_output=True, text=True).stderr
    for l in re.findall(r'black_start.*|freeze_(?:start|duration): [\d.]+', r): print(l)
    if a.sheet:
        guard(a.sheet, a.input); k = 12; ff('-i', a.input, '-vf', f"fps={k / p['dur']},scale=270:-2,tile=6x2:padding=4", '-frames:v', '1', a.sheet); print(a.sheet)

A = argparse.ArgumentParser(prog='vt', description=__doc__); C = A.add_subparsers(dest='cmd', required=True)
def sub(n, fn, h, out=True):
    q = C.add_parser(n, help=h, description=h); q.set_defaults(fn=fn)
    if n not in ('join', 'sfx'): q.add_argument('input')
    if out: q.add_argument('-o', '--out', required=n != 'transcribe')
    return q
q = sub('transcribe', cmd_transcribe, 'speech to .srt, on this machine'); q.add_argument('--lang', default='th'); q.add_argument('--chars', type=int, default=34, help='letters per subtitle')
q = sub('subs', cmd_subs, 'burn .srt into the picture in Kanit, cut between Thai words'); q.add_argument('srt'); q.add_argument('--style', choices=['clean', 'box', 'pop', 'word'], default='clean'); q.add_argument('--size', type=int); q.add_argument('--chars', type=int); q.add_argument('--y', type=float, help='height of the text centre, 0 top to 1 bottom'); q.add_argument('--color', default='FFFFFF'); q.add_argument('--highlight', default='FFB21A')
q = sub('audio', cmd_audio, 'add voice, music (ducked under the voice) and effects, then set loudness'); q.add_argument('--voice'); q.add_argument('--voice-at', type=float, default=0); q.add_argument('--music'); q.add_argument('--music-db', type=float, default=-8); q.add_argument('--sfx', action='append', metavar='FILE@SEC[@DB]'); q.add_argument('--original-db', type=float, default=0); q.add_argument('--mute', action='store_true', help='drop the original sound'); q.add_argument('--lufs', type=float, default=-14)
q = sub('clean', cmd_clean, 'reduce steady noise in speech'); q.add_argument('--strength', type=int, default=12)
q = sub('split', cmd_split, 'separate voice from music into a folder')
q = sub('sfx', cmd_sfx, 'make sound effects from scratch into a folder'); q.add_argument('names', nargs='*', choices=[*SFX, []]); q.add_argument('--seed', type=int, default=1)
q = sub('fx', cmd_fx, 'zooms, shake, flash, looks, fades, speed')
for n in ('punch', 'push', 'shake'): q.add_argument('--' + n, action='append', metavar='A-B')
q.add_argument('--amount', type=float, default=.12); q.add_argument('--flash', action='append', type=float); q.add_argument('--look', choices=LOOKS); q.add_argument('--vignette', action='store_true'); q.add_argument('--fade-in', type=float); q.add_argument('--fade-out', type=float); q.add_argument('--speed', type=float, default=1)
q = sub('vertical', cmd_vertical, 'any clip to 1080x1920'); q.add_argument('--mode', choices=['blur', 'crop'], default='blur'); q.add_argument('--focus', type=float, default=.5, help='crop: 0 left to 1 right')
q = sub('join', cmd_join, 'join clips with a transition'); q.add_argument('inputs', nargs='+'); q.add_argument('--transition', default='fade', help='cut, fade, slideleft, slideup, wipeleft, circleopen, zoomin, pixelize...'); q.add_argument('--dur', type=float, default=.35)
q = sub('check', cmd_check, 'size, loudness, black or frozen stretches', out=False); q.add_argument('--sheet', help='also save 12 stills in one picture')
if __name__ == '__main__': a = A.parse_args(); a.fn(a)
