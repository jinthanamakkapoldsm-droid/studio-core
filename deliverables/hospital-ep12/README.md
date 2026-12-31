# EP12: ผ่าตัดแบบไม่ค้างคืน

ความยาว 96 วินาที แนวตั้ง 1080×1920, 30 fps วิดีโอ: `deliverables/hospital-ep12_9x16_96s.mp4`

รันทุกคำสั่งในโฟลเดอร์นี้ โค้ดที่ทุกตอนใช้ร่วมกันอยู่ใน `../hospital-series/engine/`

| ไฟล์ | หน้าที่ |
|---|---|
| `src/lines.mjs` | บทพากย์รายบรรทัด |
| `assets/voice.flac`, `src/cuts.json`, `src/voice.json` | เสียงพากย์ทั้งไฟล์ จุดตัดของแต่ละบรรทัด และความยาวจริง |
| `src/timing.mjs` | คำนวณเวลาทุกบรรทัดและความยาวคลิป |
| `src/story.js` | กล้อง เตียงลุงกับยาย ด่านประเมิน 3 ด่าน ปฏิทิน ห้องเตรียมตัว ผ่าตัด และพักฟื้น ผูกกับเวลาของบรรทัด ของประกอบฉากที่ใช้ร่วมกันอยู่ใน `../hospital-series/engine/props.js` |
| `src/build.mjs` | ซับ ป้าย รายการติ๊ก และคิวเสียง |

| ขั้น | คำสั่ง |
|---|---|
| ตัดเสียง | `python ../hospital-series/engine/cut_voice.py assets/voice.flac src/cuts.json <เสียงรายบรรทัด> src/voice.json` |
| รวมฉาก 3D | `sh ../hospital-series/engine/build.sh <โฟลเดอร์ที่มี esbuild และ three@0.188>` |
| ดูภาพนิ่ง | `node ../hospital-series/engine/stills.cjs <โฟลเดอร์> a1+2.6` |
| วิดีโอ 3D | `node ../hospital-series/engine/render_world.cjs <เฟรม> 0 2` กับ `... 1 2` พร้อมกัน แล้ว `python3 ../hospital-series/engine/pack_world.py <เฟรม>` |
| หน้าและคิวเสียง | `node src/build.mjs` |
| เสียงรวม | `python ../hospital-series/engine/audio.py <เสียงรายบรรทัด> raw.wav` แล้ว `sh ../hospital-series/engine/master.sh raw.wav` ได้ `assets/mix.wav` แล้วรัน `build.mjs` อีกครั้ง ถ้าแก้แค่เสียง ใส่ชื่อ mp4 ต่อท้าย `master.sh` ภาพไม่ต้อง render ใหม่ |
| ตรวจและ render | `hyperframes check --json` แล้ว `hyperframes render --crf 21 --max-bitrate 4M` |

`assets/world.mp4`, `anchors.js`, `world.min.js` และ `mix.wav` ไม่ได้อยู่ใน git เพราะไฟล์ใหญ่ ทำใหม่ได้จากขั้นตอนข้างบน
