---
outline: deep
---
# Custom Commands

## 📖 Custom Commands คืออะไร?

**Custom Commands** คือฟังก์ชันที่เราสร้างขึ้นมาเอง เพื่อรวบรวมคำสั่ง Cypress ที่ใช้งานบ่อยๆ เข้าไว้ด้วยกัน เปรียบเสมือนการสร้างคำสั่งลัด (Shortcut)

**ประโยชน์:**

* **Reusability:** ลดการเขียนโค้ดซ้ำ (DRY - Don't Repeat Yourself)
* **Maintainability:** ง่ายต่อการแก้ไขและดูแลรักษา (แก้ที่เดียว มีผลทุกที่)
* **Readability:** ทำให้โค้ดอ่านง่ายและเข้าใจง่าย
* **Consistency:** สร้างมาตรฐานในการทดสอบ

## 📍 การสร้างและตำแหน่งไฟล์

โดยปกติเราจะเขียน Custom Commands ไว้ที่ไฟล์:
`cypress/support/commands.js`

### โครงสร้างการประกาศคำสั่ง

ใช้คำสั่ง `Cypress.Commands.add` ในการสร้าง

```javascript
Cypress.Commands.add('ชื่อคำสั่ง', (arguments) => {
  // ชุดคำสั่งที่ต้องการให้ทำงาน
})
```

## 💡 ตัวอย่างการใช้งานจริง

### 1. สร้างคำสั่ง Login (fillLoginForm)

แทนที่จะต้อง cy.get() และ type() ทุกครั้งในทุก Test Case เราสามารถรวบรวมเป็น Command เดียวได้

**การสร้าง (ใน commands.js):**

```javascript
Cypress.Commands.add('fillLoginForm', (email, password) => {
  cy.get('#email').type(email);
  cy.get('#password').type(password);
  cy.get('button').click();
});
```

**การเรียกใช้ (ในไฟล์ Test):**

```javascript
cy.fillLoginForm('test@example.com', '12345')
```

### 2. สร้างคำสั่งเลือก Environment (visitPeak)

ตัวอย่างการสร้าง Command เพื่อเข้าสู่หน้าเว็บตาม Environment ที่กำหนดด้วย Switch Case

```javascript
Cypress.Commands.add('visitPeak', () => {
  switch (Cypress.env('host')) {
    case 'sit_new':
       cy.visit(env["sit_new"]);
       break;
    case 'uat_new':
       cy.visit(env["uat_new"]);
       break;
    case 'prod_new':
       cy.visit(env["prod_new"]);
       break;
  }
})
```

**การเรียกใช้:**

```javascript
cy.visitPeak()
```

## 🎯 แบบฝึกหัด

👉 แบบทดสอบ Custom Commands Short Quiz
