# EP01 จากที่ดินเปล่า ถึงคนไข้คนแรก

| ขั้น | คำสั่ง |
|---|---|
| โมเดล | `blender -b -P ../hospital-series/model/build_hospital.py -- <พาธเต็ม>/model/hospital.glb` ต้องมี Blender 4.0 และ `python3-numpy` |
| 3D (`src/world.js`, `src/story.js`) | `src/build.sh <โฟลเดอร์ที่มี node_modules ของ three@0.188 และ esbuild>` ได้ `assets/world.min.js` |
| ฉากและข้อความ | `node src/build.mjs` |
| เสียง | `python src/make_audio.py raw.wav` แล้ว `ffmpeg -i raw.wav -af "acompressor=threshold=-18dB:ratio=2.5:attack=8:release=120,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" assets/mix.wav` |
| ตรวจและ render | `hyperframes check --json` แล้ว `hyperframes render --output ../hospital-ep01_9x16_62s.mp4` |

เพลงและเอฟเฟกต์สังเคราะห์เองทั้งหมด โมเดล 3D สร้างเองทั้งหมด
