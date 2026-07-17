# Photo Booth Studio 📸 (React + Vite)

เว็บ photo booth แบบ component — ถ่ายจากกล้อง/อัปโหลด เลือก template จัดหน้า แล้วดาวน์โหลดเป็นรูป

## รัน

```bash
cd /Users/thamrong/Project-AiMachine/photo-booth-react
npm install      # ครั้งแรกครั้งเดียว
npm run dev      # เปิด http://localhost:5174
```

กล้องทำงานบน `localhost`/`https` เท่านั้น (Vite dev server เป็น localhost อยู่แล้ว → ใช้ได้)

## Template (5 แบบ)

| แบบ | รูปที่ใช้ | ลูกเล่น |
|---|---|---|
| **Photo Strip** | 4 | แถบตั้งสไตล์ตู้ถ่ายสติ๊กเกอร์ + ถ่ายรัวอัตโนมัติ |
| **Polaroid** | 1 | กรอบขาว เอียงเล็กน้อย แคปชันลายมือ |
| **Grid 2×2** | 4 | ตารางจตุรัส |
| **Magazine** | 1 | ปกนิตยสาร masthead + cover lines + barcode |
| **Newspaper** | 1 | หน้าหนึ่งหนังสือพิมพ์ |

## ฟีเจอร์เด่น

- **ถ่ายรัวอัตโนมัติ** (burst) สำหรับ template หลายรูป — นับ 3 แล้วถ่ายรวดจนครบ
- **8 ฟิลเตอร์** — ปกติ / ขาวดำ / ซีเปีย / วินเทจ / อบอุ่น / คูล / นัวร์ / เฟด
- **เปลี่ยนสีกรอบ** (strip/polaroid/grid)
- **แก้ข้อความได้ทุกจุด** — คลิกแล้วพิมพ์ (พาดหัว/แคปชัน/masthead)
- **คลิกรูปเพื่อลบ/ถ่ายใหม่ทีละช่อง**
- **ดาวน์โหลด PNG** ความละเอียด 2 เท่า

## โครง component

```
src/
├── App.jsx                     state หลัก + ประกอบหน้า
├── lib/config.js               ★ template + filter config (เพิ่มแบบใหม่ที่นี่)
├── lib/download.js             export PNG (html2canvas)
├── hooks/useCamera.js          จัดการ webcam
└── components/
    ├── Icon.jsx  Photo.jsx  EditableText.jsx
    ├── TemplatePicker.jsx  Controls.jsx  CameraModal.jsx
    └── templates/index.jsx     ★ 5 template components
```

## เพิ่ม template ใหม่

1. เพิ่ม object ใน `TEMPLATES` (`src/lib/config.js`) — id, ชื่อ, จำนวนรูป (slots)
2. เขียน component ใน `src/components/templates/index.jsx` + ใส่ใน `MAP`
3. เพิ่มดีไซน์ CSS `.tpl-<id>` ใน `src/styles/styles.css`
