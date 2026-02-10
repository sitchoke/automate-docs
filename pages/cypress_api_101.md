---
outline: deep
---
# Cypress API 101

## 📖 API คืออะไร?

**API (Application Programming Interface)** คือช่องทางให้โปรแกรมคุยกันเอง เปรียบเสมือน "บริกร" ในร้านอาหารที่คอยรับออเดอร์จากลูกค้า (Frontend) ไปส่งให้พ่อครัว (Backend)

ใน Modern Web (SPA), UI จะยิง API เพื่อ รับ-ส่ง ข้อมูล JSON กับ Server ตลอดเวลา

### HTTP Request Methods

* **GET:** ดึงข้อมูล (Retrieve)
* **POST:** สร้างข้อมูลใหม่ (Create)
* **PUT:** แก้ไขข้อมูลทั้งหมด (Replace/Update)
* **PATCH:** แก้ไขข้อมูลบางส่วน (Update Partial)
* **DELETE:** ลบข้อมูล (Destroy)

## 🚀 ประโยชน์ของการใช้ API ใน Cypress

1. **เร็วกว่า UI เยอะ:** สร้าง/ลบข้อมูลผ่าน API โดยไม่ต้องรอโหลดหน้าเว็บ
2. **ทำ Test Data ได้เอง:** Setup ข้อมูลก่อนเริ่มเทส (Setup/Teardown)
3. **ตรวจ Logic หลังบ้าน:** เช็คค่าที่ UI อาจไม่แสดง (เช่น flag, status code)
4. **เทสได้แม้ UI ยังไม่เสร็จ:** เขียนเทสรอไว้ได้เลย

## 📡 cy.request()

เปรียบเสมือน **Postman** ในร่าง Cypress ใช้สำหรับยิง Request ไปยัง Server โดยตรง

### ตัวอย่างการใช้งาน (POST)

```javascript
cy.request({
  method: 'POST',
  url: '/api/Quotation/CreateQuotation',
  headers: {
    Authorization: 'Bearer token_xxx',
    'Content-Type': 'application/json'
  },
  body: {
    transaction: {
      number: 'QO-202511001',
      contactId: 30945070
    }
  }
}).then((response) => {
  // ตรวจสอบผลลัพธ์
  expect(response.status).to.eq(200)
  expect(response.body.responseCode).to.eq(200)
})
```

## 🕵️ cy.intercept()

ใช้สำหรับ ดักจับ (Spy) และ จัดการ (Stub) Network Request ที่หน้าเว็บยิงออกไป

### ตัวอย่างการใช้งาน (Spy & Wait)

```javascript
// 1. ดักจับ API
cy.intercept('GET', '/api/users').as('getUsers')

// 2. ทำ Action ที่หน้าเว็บเพื่อให้เกิด Request
cy.get('#load-users-btn').click()

// 3. รอให้ API ตอบกลับมา
cy.wait('@getUsers').then((interception) => {
  // 4. ตรวจสอบหรือดึงข้อมูลจาก Response
  const token = interception.request.headers.authorization
  expect(interception.response.statusCode).to.eq(200)
})
```

## 🎯 แบบฝึกหัด

👉 แบบทดสอบ API Short Quiz
