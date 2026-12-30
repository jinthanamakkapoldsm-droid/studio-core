# น้ำมันทอดไก่ขึ้นเครื่องบิน

| ขั้น | คำสั่ง |
|---|---|
| ฉากและจังหวะ | `node src/build.mjs` (มีพากย์) หรือ `node src/build.mjs --no-voice` (66 วินาที) |
| เสียงพากย์จาก `src/voice.json` | `python src/make_voice.py src/voice.json <โฟลเดอร์เสียง>` ต้องมี `pythaitts==1.0.0`, `soundfile` |
| มิกซ์ | `python src/make_audio.py src/scenes.json raw.wav <โฟลเดอร์เสียง>` แล้วปรับความดังเป็น `assets/mix.wav` ที่ -14 LUFS |

เปลี่ยนเป็นเสียงคนอัด: วางไฟล์ WAV ชื่อเดียวกัน (`hook-0.wav`, `num-0.wav`, ...) ในโฟลเดอร์เสียง แล้วมิกซ์ใหม่ เวลาเริ่มของแต่ละประโยคอยู่ใน `ST` ของ `make_audio.py` และจังหวะภาพอยู่ใน `WARP` ของ `build.mjs`

## สิทธิ์ของเสียงพากย์

- `kaitod-saf-vo-gemini_9x16_76s.mp4` และ `assets/mix.wav` ปัจจุบัน: เสียงจาก Google AI Studio โมเดล Gemini 3.8 Flash TTS (ยังไม่ได้บันทึกว่าลูกค้าเลือกเสียงชื่ออะไร) สร้างโดยลูกค้าเมื่อ 30 ธ.ค. 2569 ตัดเป็นไฟล์รายประโยคแล้ว เก็บต้นฉบับไว้นอก repo ก่อนเผยแพร่ต้องตรวจเงื่อนไขการใช้เชิงพาณิชย์ของ Gemini API [VERIFY]

- `kaitod-saf-vo_9x16_75s.mp4` ใช้เสียง MakHamTTS Paradee: **ห้ามเผยแพร่** โมเดลระบุ Apache 2.0 แต่ฝึกจากเสียงที่สร้างด้วย OmniVoice ซึ่งมีรายงานว่าน้ำหนักโมเดลเป็น CC-BY-NC
- เสียงที่จะใช้แทน: `python src/make_voice_google.py list` แล้ว `python src/make_voice_google.py src/voice.json <โฟลเดอร์เสียง> <ชื่อเสียง>` ต้องบันทึก API key เป็น network secret ของ `texttospeech.googleapis.com` ใน header `X-Goog-Api-Key`
