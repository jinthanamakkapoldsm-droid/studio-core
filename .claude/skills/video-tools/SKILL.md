---
name: video-tools
description: Finish an existing video from the command line - Thai subtitles (transcribe speech, then burn in), voice, music and sound effects, noise cleaning, voice/music separation, zooms, shake, flash, colour looks, transitions, vertical 9:16 conversion and delivery checks. Use when the user has a clip and says ใส่ซับ / ถอดเสียง / ใส่เสียง / ใส่เพลง / ใส่เอฟเฟกต์ / ลดเสียงรบกวน / แยกเสียง / ต่อคลิป / ทำเป็นแนวตั้ง. To build a new video from nothing, use hyperframes instead.
---

# Video tools

Run `<skill>/scripts/vt <command> -h` for the options. The first run in a new session installs what is missing into `~/.studio-tools` (network: PyPI, GitHub). Everything is processed on this machine; nothing is uploaded.

| Need | Command |
|---|---|
| Speech to subtitles | `vt transcribe in.mp4 -o in.srt` (first use downloads a 564 MB model) |
| Burn in subtitles | `vt subs in.mp4 in.srt --style clean\|box\|pop\|word -o out.mp4` |
| Add sound | `vt audio in.mp4 --voice v.wav --music m.mp3 --sfx pop.wav@1.5@-3 -o out.mp4` |
| Make effects sounds | `vt sfx whoosh pop hit coin drip click riser ding shutter type -o folder` |
| Reduce noise / separate voice | `vt clean in.mp4 -o out.mp4` / `vt split in.mp4 -o folder` |
| Picture effects | `vt fx in.mp4 --punch 1-1.6 --push 2-4 --shake 5-5.5 --flash 6 --look punch -o out.mp4` |
| Join clips / make vertical | `vt join a.mp4 b.mp4 --transition slideleft -o out.mp4` / `vt vertical in.mp4 -o out.mp4` |
| Check a file | `vt check out.mp4 --sheet stills.jpg` |

## Working order

1. Speed and joins, then picture effects, then subtitles, then sound, then `check`. Subtitles go after zooms so they stay still. Keep the original file: no command overwrites its input.
2. Correct the `.srt` before burning it. The transcript mishears names, numbers and tone marks (heard: ปนเปื้อน as "ปลเปือน", แท่ง as "แท้ง"). Show doubtful words to the user.
3. One short phrase per subtitle, at most two lines. Put `*one key phrase*` between asterisks to colour it. The `word` style estimates word times from their length; it does not measure them.
4. Look at stills after `subs` and `fx`: text must not cover a face or existing on-screen text. Move it with `--y`.
5. Nobody hears the result here. Report measured loudness, and ask the user to listen.

## Rights

Kanit is under the OFL and the `sfx` sounds are synthesised. Music, voices and footage the user supplies need a licence path in the compliance gate of `CLAUDE.md`; separating a voice with `split` gives no right to reuse or clone it.
