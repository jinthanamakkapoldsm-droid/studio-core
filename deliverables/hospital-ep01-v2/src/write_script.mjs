// Writes VOICE_SCRIPT.md from src/lines.mjs
import fs from 'node:fs';
import { LINES, STYLE } from './lines.mjs';
const n = LINES.reduce((s, l) => s + l[1].length, 0);
fs.writeFileSync(new URL('../VOICE_SCRIPT.md', import.meta.url), `# บทพากย์ EP01 ฉบับใหม่: คุณยายกับโรงพยาบาลที่ยังไม่มี

${LINES.length} บรรทัด ${n} ตัวอักษร สร้างใน Google AI Studio เป็นไฟล์ WAV ไฟล์เดียว แล้วส่งมาในแชท พร้อมบอกชื่อเสียงที่เลือก

คัดลอกทั้งกล่อง:

\`\`\`
${STYLE}

${LINES.map(l => l[1]).join('\n')}
\`\`\`

ถ้าโมเดลอ่านคำสั่งสไตล์ออกเสียงด้วย ให้ย้ายย่อหน้าแรกไปไว้ในช่องสไตล์หรือ System instructions แล้ววางเฉพาะบท

ภาพ ซับ และเพลงจะปรับเวลาตามไฟล์เสียง ไม่ต้องกังวลว่าเสียงจะยาวหรือสั้น
`);
console.log(LINES.length, n);
