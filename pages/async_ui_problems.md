---
outline: deep
---
# Handling Async UI Problems

## 🚩 ปัญหา Flaky Test

**Flaky Test** คือเทสที่ "เดี๋ยวผ่าน เดี๋ยวไม่ผ่าน" สาเหตุหลักใน Cypress มักเกิดจาก **Async UI** เช่น หน้าเว็บโหลดเสร็จแล้ว แต่ข้อมูลยังไม่มา หรือ Animation ยังเล่นไม่จบ

## ❌ สิ่งที่ควรเลี่ยง: Fixed Waits

การใช้ `cy.wait(5000)` (รอ 5 วินาที) เป็นวิธีที่ไม่แนะนำ เพราะทำให้เทสช้าเกินความจำเป็นและไม่เสถียร

## ✅ วิธีแก้: Event-based Waiting

ควรรอ "เหตุการณ์" หรือ "สถานะ" ที่เกิดขึ้นจริงเสมอ

### 1. รอ Loader หายไป

```javascript
// ❌ อย่าทำแบบนี้
cy.get('.save-btn').click()
cy.wait(5000) 
cy.get('.success-msg').should('be.visible')

// ✅ ให้ทำแบบนี้
cy.get('.save-btn').click()
cy.get('.loader').should('not.exist') // รอให้ตัวหมุนๆ หายไป
cy.get('.success-msg').should('be.visible')
```

### 2. รอ API Response (ดีที่สุด)

ใช้ cy.intercept คู่กับ cy.wait เพื่อรอให้ Server ตอบกลับมาชัวร์ๆ

```javascript
cy.intercept('GET', '/api/users').as('loadUsers')

cy.visit('/users')
cy.wait('@loadUsers') // รอจนกว่า API จะโหลดเสร็จ

cy.get('table tr').should('have.length.greaterThan', 0)
```

### 3. ตรวจสอบ State ของปุ่ม

รอให้ปุ่ม Active ก่อนคลิก

```javascript
cy.get('input[name=email]').type('test@mail.com')
// รอจนกว่าปุ่มจะหาย disabled
cy.get('button.submit').should('not.be.disabled').click()
```

## 🐞 Debug Techniques

เมื่อเทสพังเพราะ Timing ให้ใช้เครื่องมือช่วย:

* `.pause()`: หยุดเทสเพื่อไล่ขั้นตอน
* `.debug()`: พิมพ์ข้อมูล debug ลง console
* **DevTools Network Panel**: ดูว่า API เส้นไหนช้า

## 🎯 แบบฝึกหัด

👉 แบบทดสอบ Async UI Short Quiz
