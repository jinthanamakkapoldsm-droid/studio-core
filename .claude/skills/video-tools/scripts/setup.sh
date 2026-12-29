#!/bin/bash
# Installs what video-tools needs into ~/.studio-tools. Safe to run again. Models are fetched by the commands that use them.
set -euo pipefail
T="${STUDIO_TOOLS:-$HOME/.studio-tools}"; mkdir -p "$T/fonts" "$T/models"
command -v ffmpeg >/dev/null || { apt-get update -qq && apt-get install -y -qq ffmpeg; }
[ -x "$T/venv/bin/python" ] || python3 -m venv "$T/venv"
"$T/venv/bin/pip" install -q --disable-pip-version-check "numpy>=2" "scipy>=1.15" "soundfile>=0.13" "sherpa-onnx>=2.0,<3" "pythainlp>=5" "yt-dlp"
for w in Regular Bold; do
  [ -s "$T/fonts/Kanit-$w.ttf" ] || { curl -fsSL -m 60 -o "$T/fonts/Kanit-$w.tmp" "https://raw.githubusercontent.com/google/fonts/main/ofl/kanit/Kanit-$w.ttf" && mv "$T/fonts/Kanit-$w.tmp" "$T/fonts/Kanit-$w.ttf"; }
done
echo "video-tools ready in $T"
