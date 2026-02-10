---
outline: deep
---
# PEAK Specific Custom Commands

นี่คือตัวอย่าง Custom Commands ที่ใช้งานจริงในโปรเจกต์ PEAK เพื่อจัดการกับปัญหาเฉพาะทาง

## 📂 uploadFile

ใช้สำหรับอัปโหลดไฟล์ผ่าน `<input type="file">` รองรับทั้งการ Click Select และ Drag & Drop

```javascript
Cypress.Commands.add("uploadFile", (element, type, filepath) => {
    cy.get(element).selectFile(filepath, { action: type, force: true })
})
```

## 🚫 closeAnyPopup

ตัวช่วยปิด Popup กวนใจที่ชอบเด้งขึ้นมาบังหน้าจอ (เช่น Modal แนะนำการใช้งาน, Chat box, Notification)

```javascript
Cypress.Commands.add("closeAnyPopup", () => {
  cy.get('body').then(body => {
    // เช็คว่ามี Modal แนะนำหรือไม่ ถ้ามีให้ปิด
    if (body.find('#ModalRecommendImport').length >= 1) {
       cy.get('#ModalRecommendImport button').click()
    }
    // ลบ Element ที่บังหน้าจอออก (Invoke remove)
    if (body.find('#intercom-frame').length >= 1) {
       cy.get('#intercom-frame').invoke('remove');
    }
  })
})
```

## 📑 openNewTab

จัดการปัญหาที่ Cypress ไม่รองรับการเปิด Tab ใหม่ (Multi-tab support limitation) โดยการ Stub window.open ให้เปิดในหน้าเดิมแทน

```javascript
Cypress.Commands.add("openNewTab", () => {
    cy.window().then((win) => {
        cy.stub(win, 'open').callsFake((url) => {
            win.location.href = url; // บังคับเปลี่ยน URL ใน tab เดิม
        });
    });
});
```

## 🧭 selectMainMenu

ใช้สำหรับเลือกเมนูหลักและเมนูย่อยของระบบ PEAK โดยจัดการเรื่อง Hover และ Dropdown ให้

```javascript
cy.selectMainMenu('revenue', 'ใบเสนอราคา', 'ดูทั้งหมด')
```

## 📊 parseXlsx

อ่านข้อมูลจากไฟล์ Excel (.xlsx) แล้วแปลงเป็น JSON เพื่อนำมา Assert ข้อมูลใน Test Case (ต้องใช้คู่กับ cy.task)

```javascript
Cypress.Commands.add('parsexlsx', (inputFile) => {
    return cy.task('parsexlsx', { filePath: inputFile })
})
```

## 🎯 แบบฝึกหัด

👉 แบบทดสอบ PEAK Commands Short Quiz
