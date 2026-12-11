# CHROMA: The Lost Colors — Prototype

เว็บเกม RPG 2D มุมมอง Top-down สร้างด้วย JavaScript + Phaser 3

## วิธีเปิดเล่น
1. แตกไฟล์ ZIP
2. เปิดโฟลเดอร์โปรเจกต์ด้วย VS Code หรือ StackBlitz
3. ต้องเปิดผ่าน local web server (เพราะใช้ JavaScript modules) ไม่ควรดับเบิลคลิก index.html
4. วิธีง่ายบนคอมพิวเตอร์: ติดตั้งส่วนขยาย Live Server ใน VS Code แล้วกด `Go Live`
5. หรือใช้ StackBlitz สร้างโปรเจกต์ JavaScript แล้วอัปโหลดไฟล์ทั้งหมดใน ZIP

## Fullscreen และการควบคุม
- กดปุ่ม “⛶ เต็มจอ” บนแถบด้านบนเพื่อเข้าโหมดเต็มหน้าจอ
- กด “✕ ออกจากเต็มจอ” มุมขวาบน หรือกด Esc เพื่อออก
- เกมใช้พื้นที่ภายใน 1280 × 720 และรักษาสัดส่วน 16:9 ด้วย Phaser Scale.FIT

## การควบคุม
- WASD / ปุ่มลูกศร: เดิน
- E: คุยกับผู้เฒ่าเมื่ออยู่ใกล้
- เดินชนสไลม์: เริ่มต่อสู้
- เลือกโจมตีธรรมดา / สกิลแสง (ตอบคำถาม) / ใช้โพชั่น / หนี
- ปุ่มบันทึก: บันทึกความคืบหน้า
- ข้อมูลบันทึกใน Local Storage ของ Browser

## โครงสร้าง
- `src/main.js` จุดเริ่มเกม
- `src/scenes/GameScene.js` แผนที่และการเล่น
- `src/systems/player.js` การควบคุมตัวละคร
- `src/systems/battle.js` ระบบต่อสู้และคำถาม
- `src/systems/quest.js` ภารกิจ
- `src/systems/ui.js` UI และบทสนทนา
- `src/systems/save.js` บันทึกเกม
- `styles/game.css` รูปลักษณ์ UI

## ขอบเขต Prototype
เวอร์ชันนี้เป็นต้นแบบที่เล่นได้ มีฉากหมู่บ้าน NPC ผู้เฒ่า สไลม์ ระบบสนทนา ต่อสู้ตอบคำถาม EXP/Level และบันทึกเกม
ภาพ CG ใช้ภาพประกอบ CSS placeholder เพื่อให้ทดลองระบบได้โดยไม่ต้องพึ่งภาพภายนอก สามารถเปลี่ยนเป็นไฟล์ภาพ CG และ sprite sheet จริงได้ภายหลัง
