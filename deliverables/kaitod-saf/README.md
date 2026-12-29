# น้ำมันทอดไก่ขึ้นเครื่องบิน

| ขั้น | คำสั่ง |
|---|---|
| ฉากและจังหวะ | `node src/build.mjs` (มีพากย์) หรือ `node src/build.mjs --no-voice` (66 วินาที) |
| เสียงพากย์จาก `src/voice.json` | `python src/make_voice.py src/voice.json <โฟลเดอร์เสียง>` ต้องมี `pythaitts==1.0.0`, `soundfile` |
| มิกซ์ | `python src/make_audio.py src/scenes.json raw.wav <โฟลเดอร์เสียง>` แล้วปรับความดังเป็น `assets/mix.wav` ที่ -14 LUFS |

เปลี่ยนเป็นเสียงคนอัด: วางไฟล์ WAV ชื่อเดียวกัน (`hook-0.wav`, `num-0.wav`, ...) ในโฟลเดอร์เสียง แล้วมิกซ์ใหม่ เวลาเริ่มของแต่ละประโยคอยู่ใน `ST` ของ `make_audio.py` และจังหวะภาพอยู่ใน `WARP` ของ `build.mjs`

เสียงพากย์ปัจจุบัน: เสียงสังเคราะห์ MakHamTTS Paradee (Apache 2.0) ยังต้องยืนยันที่มาของข้อมูลฝึกก่อนใช้เชิงพาณิชย์
