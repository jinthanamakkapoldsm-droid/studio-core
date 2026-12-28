#!/usr/bin/env python3
"""Fetch a YouTube transcript from subtitles or automatic captions (no video download)."""
import argparse, json, os, re, sys
from urllib.parse import urlparse

HOSTS = {'youtu.be', 'youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com'}

def stamp(ms, srt=False):
    s, ms = divmod(int(ms), 1000); m, s = divmod(s, 60); h, m = divmod(m, 60)
    return f'{h:02}:{m:02}:{s:02},{ms:03}' if srt else (f'{h}:{m:02}:{s:02}' if h else f'{m:02}:{s:02}')

def cues(data):
    """json3 events -> [start, end, text]; an end never runs into the next cue."""
    out = []
    for e in data.get('events', []):
        text = re.sub(r'\s+', ' ', ''.join(s.get('utf8', '') for s in e.get('segs') or []).replace('<>', ' ')).strip()
        if text:
            a = e.get('tStartMs', 0); out.append([a, a + e.get('dDurationMs', 0), text])
    for x, y in zip(out, out[1:]):
        x[1] = min(x[1], y[0]) if y[0] > x[0] else x[1]
    return out

def paragraphs(cs, every=30000, gap=2500):
    out = []; prev = 0
    for a, b, t in cs:
        if not out or a - out[-1][0] >= every or a - prev >= gap: out.append([a, []])
        out[-1][1].append(t); prev = b
    return [(a, ' '.join(t)) for a, t in out]

def pick(info, want):
    man = {k: v for k, v in (info.get('subtitles') or {}).items() if k != 'live_chat'}
    auto = info.get('automatic_captions') or {}
    base = (info.get('language') or '').split('-')[0]
    orig = [k for k in auto if k.endswith('-orig')]
    order = [want] if want else [x for x in (base, 'th', 'en') if x]
    if not base and not want: order = [k.split('-')[0] for k in orig] + order
    for lang in order:                                   # language first, then written subtitles over automatic
        for kind, src in (('manual', man), ('auto', auto)):
            keys = [k for k in (lang + '-orig', lang) if k in src] + sorted(k for k in src if k.startswith(lang + '-') and k != lang + '-orig')
            if keys: return kind, keys[0], src[keys[0]]
        if lang == base and orig: return 'auto', orig[0], auto[orig[0]]
    if orig and not want: return 'auto', orig[0], auto[orig[0]]
    if man and not want:
        k = next(iter(man)); return 'manual', k, man[k]
    return None

def main():
    p = argparse.ArgumentParser(); p.add_argument('url'); p.add_argument('--lang'); p.add_argument('--out', default='.'); p.add_argument('--list', action='store_true')
    a = p.parse_args()
    if urlparse(a.url).hostname not in HOSTS: sys.exit('Not a YouTube link.')
    try: import yt_dlp
    except ImportError: sys.exit('Missing dependency: pip install -U yt-dlp')
    with yt_dlp.YoutubeDL({'skip_download': True, 'quiet': True, 'noplaylist': True, 'ignore_no_formats_error': True,
                           'extractor_args': {'youtube': {'skip': ['hls', 'dash']}}}) as y:
        try: info = y.extract_info(a.url, download=False)
        except yt_dlp.utils.DownloadError as e: sys.exit(f'YouTube refused or failed: {e}')
        if not info.get('duration') and not info.get('subtitles') and not info.get('automatic_captions'):
            sys.exit('YouTube returned no video details (usually its "confirm you are not a bot" check, or a private/live video). This does not mean there are no captions. Try again later.')
        print(f"title: {info.get('title')}\nchannel: {info.get('channel')}\nlength: {stamp((info.get('duration') or 0) * 1000)}\nlanguage: {info.get('language')}")
        if a.list:
            print('manual:', ', '.join(k for k in info.get('subtitles') or {} if k != 'live_chat') or 'none')
            auto = info.get('automatic_captions') or {}
            print('auto:', ', '.join([k for k in auto if k.endswith('-orig')] or list(auto)[:10]) or 'none'); return
        got = pick(info, a.lang)
        if not got: sys.exit('No captions in that language on this video.')
        kind, lang, formats = got
        url = next((f['url'] for f in formats if f.get('ext') == 'json3'), None)
        if not url: sys.exit('Captions exist but not in json3 format.')
        cs = cues(json.loads(y.urlopen(url).read().decode('utf-8')))
    if not cs: sys.exit('YouTube returned an empty caption file.')
    os.makedirs(a.out, exist_ok=True); stem = os.path.join(a.out, f"{info['id']}.{lang}")
    with open(stem + '.txt', 'w', encoding='utf-8') as f:
        f.write(f"{info.get('title')}\n{info.get('channel')} | https://youtu.be/{info['id']} | captions: {kind} ({lang})\n\n")
        f.writelines(f'[{stamp(s)}] {t}\n\n' for s, t in paragraphs(cs))
    with open(stem + '.srt', 'w', encoding='utf-8') as f:
        f.writelines(f'{i}\n{stamp(s, True)} --> {stamp(e, True)}\n{t}\n\n' for i, (s, e, t) in enumerate(cs, 1))
    print(f'captions: {kind} ({lang}), {len(cs)} cues\nwrote: {stem}.txt, {stem}.srt')

if __name__ == '__main__': main()
