---
outline: deep
---
# Locators

**Locator** คือวิธีการระบุตำแหน่งของ Element บนหน้าเว็บ เพื่อให้ Cypress เข้าไปจัดการ (คลิก, พิมพ์, ตรวจสอบ)

## 🎨 CSS Selectors (แนะนำสูงสุด)

Cypress ทำงานได้ดีที่สุดและเร็วที่สุดกับ CSS Selectors

| รูปแบบ        | ตัวอย่าง    | ความหมาย                                          |
| :------------------ | :------------------ | :-------------------------------------------------------- |
| **ID**        | `#username`       | Element ที่มี`id="username"`                       |
| **Class**     | `.btn-primary`    | Element ที่มี`class="btn-primary"`                 |
| **Attribute** | `[type="submit"]` | Element ที่มี attribute `type` เป็น `submit` |
| **Hierarchy** | `.form > input`   | Input ที่เป็นลูกตรงๆ ของ .form           |

## 🔤 Text Locator

หาจากข้อความที่ปรากฏบนหน้าจอ เหมาะสำหรับปุ่มหรือลิงก์ที่มีข้อความชัดเจน

```javascript
cy.contains('Save')         // หา element ที่มีคำว่า Save
cy.contains('button', 'Save') // หา button ที่มีคำว่า Save (ระบุเจาะจงกว่า)
```

## 🧭 XPath Locator

ไม่แนะนำให้ใช้ใน Cypress เว้นแต่จำเป็นจริงๆ เพราะช้ากว่าและอ่านยากกว่า ต้องลง Plugin เพิ่ม

```javascript
cy.xpath('//input[@id="username"]')
```

## 🛠️ Commands สำหรับการค้นหาเพิ่มเติม

* `.find()`: หา element ลูก (Descendant)
* `.first()` / `.last()`: เลือกตัวแรก / ตัวสุดท้าย
* `.eq(index)`: เลือกตัวที่ระบุลำดับ (เริ่มที่ 0)
* `.filter()`: กรอง element ตามเงื่อนไข

## 🧩 เครื่องมือช่วยหา Locator

* **Chrome DevTools:** คลิกขวา Inspect Element
* **SelectorsHub:** Plugin ที่ช่วยแนะนำ Locator ที่ดีที่สุด

## 🎯 แบบฝึกหัด

👉 แบบทดสอบ Locator Short Quiz
