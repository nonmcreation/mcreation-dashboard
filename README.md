# M Creation Dashboard — Modular Framework

## เป้าหมาย

ให้ Dev คนใหม่และ AI agent เข้ามาทำงานเฉพาะจุดได้โดยไม่ต้องอ่านโค้ดทั้งระบบ

## โครงสร้าง 3 ชั้น

```
manifest.json                    ← Index ทุก menu (อ่านอันแรก)
└── modules/
    └── {menu}/
        ├── manifest.json        ← Index ทุก feature ของเมนูนี้
        └── features/
            └── {NN-feature}/
                ├── manifest.json    ← Index ทุก function ของ feature นี้
                └── functions/
                    └── {NN-name}.js ← โค้ดจริง (≤ 200 บรรทัด)
```

## วิธีสั่งงาน AI / Dev

แทนที่จะพูดว่า "ไปแก้โค้ดให้หน่อย" ใช้รูปแบบ:

> "เมนู **Reports** → Feature **02-create** → Function **05-saveAsDraft**"

AI จะเปิดเฉพาะไฟล์ที่ path:
`modules/reports/features/02-create/functions/05-saveAsDraft.js`

ไม่ต้องโหลด context ทั้งระบบ

## Workflow การพัฒนา

1. **เริ่มจาก root manifest** (`/manifest.json`) → หา menu ที่ต้องการ
2. **เปิด module manifest** ของ menu นั้น → หา feature
3. **เปิด feature manifest** → หา function
4. **แก้แค่ function file** เดียว (ไม่ต้องแตะไฟล์อื่น)

## Status convention

แต่ละ entry มี `status` field:
- `planned` — ออกแบบไว้แล้ว ยังไม่เริ่มเขียน
- `in-progress` — กำลังพัฒนา
- `active` — ใช้งานได้
- `deprecated` — เลิกใช้แล้ว

## File header convention

ทุก function file ต้องมี header comment:

```js
/**
 * @module reports
 * @feature 02-create
 * @function 05-saveAsDraft
 * @summary [คำอธิบาย 1 บรรทัด]
 * @inputs { ... }
 * @outputs { ... }
 * @depends [function อื่นที่ต้องเรียกก่อน]
 * @status planned
 */
```

AI scan แค่ header ก็รู้ว่าไฟล์นี้ทำอะไรโดยไม่ต้องอ่านทั้งไฟล์

## ข้อกำหนด

- ไฟล์ต้องไม่เกิน **200 บรรทัด** — ถ้าเกินให้แตกเป็น sub-function
- **Naming:** kebab-case + 2-digit prefix (`01-foo`, `02-bar`)
- **1 function = 1 ไฟล์** ไม่รวมหลาย function ในไฟล์เดียว
