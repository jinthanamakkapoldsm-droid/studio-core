"""Thai narration from Google Cloud Text-to-Speech (Chirp 3 HD).
usage: make_voice_google.py list | make_voice_google.py voice.json outdir <voice-name> [line-key ...]
The API key is a network secret (header X-Goog-Api-Key) added by the session's proxy; this script never sees it."""
import sys, json, os, io, base64, urllib.request, urllib.error
API = 'https://texttospeech.googleapis.com/v1/'
def call(path, body=None):
    r = urllib.request.Request(API + path, json.dumps(body).encode() if body else None, {'Content-Type': 'application/json'})
    try: return json.load(urllib.request.urlopen(r, timeout=60))
    except urllib.error.HTTPError as e:
        try: m = json.load(e)['error']['message']
        except Exception: m = e.reason
        sys.exit(f'Google Text-to-Speech refused the request ({e.code}): {m}')
if sys.argv[1] == 'list':
    for v in call('voices?languageCode=th-TH')['voices']: print(v['name'], v['ssmlGender'])
    sys.exit()
import numpy as np, soundfile as sf
V = json.load(open(sys.argv[1])); out, name, only = sys.argv[2], sys.argv[3], sys.argv[4:]; os.makedirs(out, exist_ok=True); D = {}
for k, ls in V.items():
    for i, x in enumerate(ls):
        f = f'{out}/{k}-{i}.wav'
        if not only or f'{k}-{i}' in only:
            a = call('text:synthesize', {'input': {'text': x}, 'voice': {'languageCode': 'th-TH', 'name': name}, 'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': 24000}})
            y, sr = sf.read(io.BytesIO(base64.b64decode(a['audioContent'])))
            on = np.where(np.abs(y) > .012)[0]; y = y[max(0, on[0] - int(.03 * sr)):on[-1] + int(.08 * sr)]; sf.write(f, y, sr)
        D[f'{k}-{i}'] = round(sf.info(f).duration, 3)
json.dump(D, open(f'{out}/dur.json', 'w'), indent=1); print(D, sum(D.values()))
