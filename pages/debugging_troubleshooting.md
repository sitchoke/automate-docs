---
outline: deep
---
# Debugging & Troubleshooting in Cypress

การแก้ไขปัญหา (Debugging) เป็นทักษะสำคัญในการทำ Automation Test เอกสารนี้รวบรวมเทคนิคและเครื่องมือที่จะช่วยให้คุณหาสาเหตุของปัญหาได้รวดเร็วขึ้น

## 🚩 ปัญหาที่พบบ่อย (Common Issues)

ในการเขียน Test มักจะเจอปัญหาเหล่านี้:

* **Test Fail โดยไม่รู้สาเหตุ:** Test พังแต่ Error message ไม่สื่อความหมาย
* **Element not found:** หาปุ่มหรือช่องกรอกข้อมูลไม่เจอ
* **Timeout errors:** รอหน้านานเกินไปจนตัดจบ
* **Flaky tests:** Test ผ่านบ้าง ไม่ผ่านบ้าง เอาแน่เอานอนไม่ได้
* **API response unexpected:** ค่าที่ได้จากหลังบ้านไม่ตรงกับที่คาดหวัง

## 🛠️ เครื่องมือ Debug ใน Cypress

Cypress มีเครื่องมือติดตัวมาให้ครบครัน ดังนี้:

1. **Cypress Test Runner (Time-travel):** ย้อนดูเหตุการณ์ในอดีต
2. **Browser DevTools:** ใช้ Inspect element และ Console ของ Chrome
3. **Cypress Commands:** คำสั่ง `.pause()`, `.debug()`
4. **Logging:** `console.log` และ `cy.log()`
5. **Screenshots & Videos:** หลักฐานตอน Test พัง
6. **Network Tab:** ดูการรับส่งข้อมูล API
7. **Application State Snapshot:** ดูสถานะหน้าเว็บ ณ เวลานั้นๆ

## ⏯️ เทคนิคการ Debug

### 1. Time-Travel Debugging

เมื่อรัน Test ผ่าน `npx cypress open` คุณสามารถใช้ Test Runner เพื่อ:

* คลิกที่ Command แต่ละบรรทัดเพื่อดู **DOM State** ณ เวลานั้น
* Hover เมาส์เพื่อดูว่า Element ไหนกำลังถูก Interact
* เปิด Console เพื่อดูรายละเอียด Error เชิงลึก

### 2. หยุดเวลาด้วย `cy.pause()`

คำสั่งนี้จะหยุดการทำงานของ Test ชั่วคราว (Paused) ทำให้คุณสามารถ:

* ตรวจสอบว่าข้อมูลถูกกรอกถูกต้องหรือไม่
* ดู State ก่อนและหลังการกดปุ่ม
* Inspect Elements ใน DevTools ได้ทันที

**ตัวอย่างการใช้งาน:**

```javascript
it('Create and verify document', () => {
    cy.visit('/deposit-receipt/create')
    // กรอกข้อมูล
    depositReceiptPage.fillCustomerInfo(testData.customer)
  
    // 🛑 หยุดตรงนี้เพื่อตรวจสอบค่า
    cy.pause()
  
    // กด Resume ใน Test Runner เพื่อทำต่อ
    depositReceiptPage.clickSaveButton()
})
```

### 3. เจาะลึกด้วย `cy.debug()`

คำสั่งนี้จะหยุด Test และพิมพ์ข้อมูลของ Subject ปัจจุบันลงใน Console ของ Browser เหมาะสำหรับการเช็คว่า `cy.get()` หยิบ Element มาถูกตัวหรือไม่

```javascript
// หยุดและ Inspect ดู Element ปุ่มประวัติ
cy.get('#contactDetail p').contains('ประวัติ').debug().click()
```

### 4. พิมพ์บอกสถานะด้วย `cy.log()`

ใช้แสดงข้อความใน Test Runner ด้านซ้ายมือ เพื่อให้รู้ว่า Test กำลังทำงานถึงขั้นตอนไหน

```javascript
it('Create document with logging', () => {
    cy.log('🚀 Starting test...')
  
    const customerName = 'ลูกค้าทดสอบ'
    cy.log(`📝 Filling customer: ${customerName}`) // Log ค่าตัวแปร
    cy.get('.customer-name').type(customerName)
  
    cy.log('💾 Saving document...') // Log ก่อน Action สำคัญ
    cy.get('#save-btn').click()
})
```

## 🌐 Network Debugging (API)

หาก Test พังเพราะข้อมูลไม่มา ให้เปิด Network Tab ใน Chrome DevTools เพื่อตรวจสอบ:

* **Request Payload:** เราส่งข้อมูลอะไรไป?
* **Response Data:** Server ตอบอะไรกลับมา?
* **Status Code:** เป็น 200 OK หรือ 500 Error?

### เทคนิคขั้นสูง: ใช้ cy.intercept ดักข้อมูลมาดู

```javascript
// ดักจับ API การสร้างเอกสาร
cy.intercept('POST', '/api/deposit-receipts').as('createDoc')

cy.get('.save-btn').click()

// รอและดึงข้อมูลมาแสดงผล
cy.wait('@createDoc').then((interception) => {
    console.log('Request:', interception.request.body)
    console.log('Response:', interception.response.body)
})
```

## ⚠️ การอ่าน AssertionError

เมื่อ Test Fail ให้ดูข้อความ Error อย่างละเอียด ตัวอย่างเช่น:

```
AssertionError: Timed out retrying after 15000ms: Expected to find element: .contactContent ... #buttonStyle, but never found it.
```

**วิธีแก้ปัญหา:**

1. เปิด Test Runner หรือรันแบบ `--headed --no-exit` เพื่อไม่ให้บราวเซอร์ปิดตัว
2. เช็คว่า Selector นั้นมีอยู่จริงหรือไม่ หรือมีการเปลี่ยน Class/ID หรือไม่
3. ตรวจสอบว่าหน้านั้นโหลดเสร็จสมบูรณ์หรือยัง

## 🎯 แบบฝึกหัด

👉 แบบทดสอบ Debugging Short Quiz
