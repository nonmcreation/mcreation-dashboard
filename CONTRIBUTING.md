# Contributing Guide

## Workflow การเพิ่ม Feature ใหม่

### 1. เลือกตำแหน่งที่จะเพิ่ม

อ่าน `manifest.json` ที่ root ก่อน → หา menu → เปิด `modules/{menu}/manifest.json`

### 2. เพิ่ม Feature ใน module manifest

แก้ `modules/{menu}/manifest.json` เพิ่ม entry ใหม่ใน array `features`:

```json
{
  "id": "05-archive",
  "label": "Archive Report",
  "summary": "Move report to archive without deleting.",
  "manifest": "features/05-archive/manifest.json",
  "status": "planned"
}
```

### 3. สร้าง folder ของ feature

```
modules/{menu}/features/05-archive/
├── manifest.json
└── functions/
```

### 4. สร้าง feature manifest

```json
{
  "id": "05-archive",
  "label": "Archive Report",
  "parent": "{menu}",
  "summary": "...",
  "user_flow": [...],
  "functions": [
    { "id": "01-archiveReport", "label": "...", "file": "functions/01-archiveReport.js", "status": "planned" }
  ]
}
```

### 5. สร้าง function file พร้อม header

```js
/**
 * @module {menu}
 * @feature 05-archive
 * @function 01-archiveReport
 * @summary ...
 * @inputs { ... }
 * @outputs { ... }
 * @status planned
 */
```

## กฎหลัก

- ไฟล์ ≤ 200 บรรทัด
- 1 function = 1 ไฟล์
- naming: `NN-camelCase.js` (สำหรับ function), `NN-kebab-case/` (สำหรับ folder)
- อัพเดต `status` field ให้ตรงกับสถานะจริงเสมอ

## Branch convention

- `main` — production-ready
- `feature/{menu}-{feature-id}` — งานใหม่ (เช่น `feature/reports-05-archive`)
- `fix/{menu}-{function-id}` — แก้บั๊ก

## Commit message

```
[{menu}/{feature}] {action} {function}

ตัวอย่าง:
[reports/02-create] add 05-saveAsDraft validation
[overview] update KPI card layout
```
