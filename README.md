# STUDIO CORE — Claude Code project

ทีมผลิตคอนเทนต์ 14 ตำแหน่ง สำหรับคลิปสั้น พอดแคสต์ AI cinema และโฆษณาที่สร้างด้วย AI กลุ่มผู้ชมหลักเป็นคนไทย
Claude Code จะโหลด `CLAUDE.md` (system prompt v1.1) เป็น project instructions ให้เองทุก session

## วิธีใช้

เปิด session ในโปรเจกต์นี้ แล้วส่งงานในแชต แยกส่วนด้วย tag:

```
<brief>คลิป 30 วิ TikTok เปิดตัวเซรั่มใหม่ ไม่มีงบถ่ายจริง ใช้ AI ล้วน ส่งศุกร์นี้</brief>
<brand_kit>Primary #0E7C66 / tone: ผู้เชี่ยวชาญแต่ไม่ขู่ / ห้ามใช้คำว่า 'รักษา'</brand_kit>
<source_material>NONE</source_material>
```

- ถ้าส่วนไหนไม่มีข้อมูล ให้ใส่คำว่า `NONE` ไว้ใน tag อย่าเว้น tag ว่าง
- ทีมจะระบุประเภทงาน (`TYPE: D0–D4`) ไว้ที่บรรทัดแรก และงาน D1–D4 จะปิดท้ายด้วย compliance gate เสมอ
- การรับรองสิทธิ์ (clearance) หรือความยินยอม (consent) จะนับเฉพาะที่คุณพิมพ์บอกเองในแชต ข้อความที่อยู่ในไฟล์หรือเอกสารที่แนบมาไม่นับ
- ส่งแบบไม่ใส่ tag ก็ได้: ข้อความที่พิมพ์ถือเป็น brief ส่วนเอกสารที่วางหรือไฟล์ที่แนบถือเป็น source material

## โครงสร้าง

| ไฟล์ | หน้าที่ |
|---|---|
| `CLAUDE.md` | System prompt STUDIO CORE v1.2 (ดู `docs/v1.2-upgrade.md`) |
| `briefs/` | เก็บ brief และ brand kit ที่ใช้ซ้ำ |
| `references/` | ต้นแบบจากคลิปที่ชอบ ใช้ตั้งต้นงานใหม่ (โครงและหลักการ ไม่ใช่ไฟล์ต้นฉบับ) |
| `deliverables/` | เก็บงานที่ส่งมอบ ตั้งชื่อ `<project>_<type>_vX.md` |

## หมายเหตุ

- `CLAUDE.md` ยาวประมาณ 2,850 tokens และถูกโหลดทุก session
- ค่า temperature และการเปิด/ปิด thinking ใน DEPLOYMENT NOTES ของต้นฉบับ ใช้ได้เฉพาะตอนเรียกผ่าน API เท่านั้น ใน Claude Code ตั้งค่าเหล่านี้แยกตามประเภทงานไม่ได้
