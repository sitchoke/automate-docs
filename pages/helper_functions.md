---
outline: deep
---
# Helper Functions

## 📖 ทำไมต้องใช้ Helper Function?

เมื่อเขียนเทสไปเรื่อยๆ เราจะพบปัญหา:

* **Code Duplication:** โค้ดซ้ำๆ ในหลาย Test Case
* **Maintainability:** ถ้า Selector เปลี่ยน ต้องตามแก้หลายที่
* **Readability:** Test Case ยาวเหยียด อ่านไม่รู้เรื่อง

**Helper Function** (หรือ Verification Method) ช่วยแก้ปัญหานี้โดยการแยก Logic การกระทำหรือการตรวจสอบออกไปเป็นฟังก์ชัน

## 🏗️ เปรียบเทียบการเขียนโค้ด

**แบบเดิม (เขียนสดใน Test):**

```javascript
it('Create Document Case 1', () => {
    // ... create steps
    cy.get('.status').contains('รอรับชำระ')
    cy.get('.customer').contains('ลูกค้า A')
    // ... อีก 20 บรรทัด
})
```

**แบบใหม่ (ใช้ Helper):**

```javascript
it('Create Document Case 1', () => {
    const testData = data.Case1
    depositPage.createDocument(testData.inputData)
    depositPage.verifyDocument(testData.checkDataDRT) // บรรทัดเดียวจบ
})
```

## 🛠️ เทคนิคการเขียน Helper Function

### 1. รับค่าเป็น Object (Option)

แทนที่จะรับ parameter เรียงกันยาวๆ ให้รับเป็น Object แทน เพื่อความยืดหยุ่นและอ่านง่าย

**❌ ไม่แนะนำ:**

```javascript
createReceipt(docNum, date, customer, items, total)
```

**✅ แนะนำ:**

```javascript
createDepositReceipt(option) {
    if (option.docNum) { ... }
    if (option.customer) { ... }
    if (option.items) { 
        // Loop สร้างสินค้าหลายรายการได้
        option.items.forEach(item => { ... })
    }
}
```

### 2. แยกโครงสร้างโปรเจค (Project Structure)

* **cypress/e2e/**: ไฟล์ Test Case (Spec files)
* **cypress/support/pages/**: เก็บ Helper Functions / Page Objects
* **cypress/fixtures/**: เก็บ Test Data (JSON)

## 🎯 แบบฝึกหัด

👉 แบบทดสอบ Helper Function Short Quiz
