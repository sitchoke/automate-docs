---
outline: deep
---
# Page Object Model (POM)

## 📖 แนวคิดของ POM

**Page Object Model (POM)** คือ Design Pattern ที่ "แยกส่วนการควบคุมหน้าเว็บ (UI Actions)" ออกจาก "โค้ดที่เป็น Test Case"

### ปัญหาก่อนใช้ POM

โค้ด Test Case เต็มไปด้วย Selector (`#id`, `.class`) ถ้าหน้าเว็บเปลี่ยน ID ทีหนึ่ง ต้องตามแก้ทุกไฟล์ Test ที่เรียกใช้

### เมื่อใช้ POM

เราจะสร้าง **Class** ขึ้นมาเป็นตัวแทนของหน้าเว็บหน้านั้น (Page Class) เก็บ Selector และ Function ไว้ในนั้น Test Case จะเรียกใช้แค่ Function

## 💻 ตัวอย่างโครงสร้าง

### 1. ไฟล์ Page Object (`pages/ContactPage.js`)

```javascript
export default class contact_setting_page {
  
    // Selectors & Actions รวมกันเป็น Method
    CheckDefaultContactSetiting(option) {
        cy.get('#ModalSetting').contains('ตั้งค่าผู้ติดต่อ')
        cy.get('#radio').contains(option.default_credit_limit)
    }
}
```

### 2. ไฟล์ Test Case (`e2e/contact.cy.js`)

```javascript
import contact_setting_page from '../../support/pages/contact_setting_page'

const contactPage = new contact_setting_page()

it('ตรวจสอบค่าตั้งค่าเริ่มต้น', () => {
    // เรียกใช้ Method แทนการเขียน cy.get เอง
    contactPage.CheckDefaultContactSetiting(testData)
});
```

## 📊 Data-Driven Testing (DDT)

ใช้ POM ร่วมกับ Fixture Files (JSON) เพื่อแยก Test Data ออกมา ทำให้ Test Case สะอาดและรองรับข้อมูลหลายชุดได้ง่าย

## 🎯 แบบฝึกหัด

👉 แบบทดสอบ POM Short Quiz
