#!/bin/sh
# Steady gain to -14 LUFS plus a peak limiter (no automatic level riding, so the voice/effects balance from audio.py is kept).
# (in the episode folder) sh ../hospital-series/engine/master.sh raw.wav [finished.mp4]   the mp4 gets the new sound, its picture is copied untouched
I=$(ffmpeg -hide_banner -i "$1" -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}')
G=$(awk "BEGIN{print -13.7-($I)}")
ffmpeg -v error -y -i "$1" -af "volume=${G}dB,aresample=192000,alimiter=limit=-1.8dB:level=0:attack=4:release=60,aresample=48000" -c:a pcm_s16le assets/mix.wav
if [ -n "$2" ]; then ffmpeg -v error -y -i "$2" -i assets/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$2.new.mp4" && mv "$2.new.mp4" "$2"; fi
