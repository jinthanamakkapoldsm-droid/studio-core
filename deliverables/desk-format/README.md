# คลิปเล่นบนจอคอมที่โต๊ะ (ฉาก 3D ทั้งหมด)

ใช้ภาพโต๊ะเดิมได้ทุกตอน: `assets/plate_wide.png` + `plate_wide.json` (ตำแหน่งมุมจอ) มีโลโก้ Think to be studio บนแผ่นรองเมาส์

| ขั้น | คำสั่ง (รันใน `deliverables/` ถ้าไม่ระบุ) |
|---|---|
| ภาพ 3D แนวนอน | ในโฟลเดอร์ตอน: `WIDE=1 node ../hospital-series/engine/render_world.cjs <เฟรม> 0 3` กับ `1 3`, `2 3` พร้อมกัน |
| ข้อความของตอน | คัดลอก `src/ep01.json` เป็นของตอนใหม่ แก้หัวข้อ ป้าย และคำถามท้าย |
| ซับ ป้าย โลโก้ | `node desk-format/src/cards.mjs desk-format/src/ep01.json desk-format/assets/plate_wide.json <การ์ด>` (ตั้ง `NODE_PATH=$(npm root -g)`) |
| ประกอบคลิป | `python desk-format/src/desk_clip.py desk-format/assets/plate_wide.png desk-format/assets/plate_wide.json <เฟรม> <การ์ด> <mix.wav> <out.mp4>` ใส่เวลาต่อท้ายเพื่อดูภาพนิ่ง |
| ทำโต๊ะใหม่ | `src/get_assets.py`, `src/desk_wide.py`, `src/denoise.py` ของบนโต๊ะจาก Poly Haven (CC0) |

`src/desk.py` และ `src/compose.py` เป็นแบบจอแนวตั้งรุ่นก่อน
