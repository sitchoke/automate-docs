---
outline: deep
---
# JavaScript in Cypress

Cypress ถูกสร้างด้วย JavaScript ดังนั้นการเข้าใจพื้นฐาน JS จึงสำคัญมาก

## 📦 Variables (ตัวแปร)

ควรใช้ `const` และ `let` หลีกเลี่ยงการใช้ `var`

### const (ค่าคงที่)

ใช้สำหรับค่าที่ไม่ต้องการให้เปลี่ยนแปลง

```javascript
const API_URL = "https://api.example.com";
```

### let (ตัวแปรเปลี่ยนค่าได้)

ใช้สำหรับค่าที่ต้องมีการเปลี่ยนแปลงในภายหลัง

```javascript
let retryCount = 0;
retryCount = 1;
```

:::warning ⚠️ var vs let/const

`var` มี scope ระดับ function ซึ่งอาจทำให้เกิดบั๊กตัวแปรซ้ำซ้อนได้ง่าย ส่วน `let`/`const` มี scope ระดับบล็อก ({}) ซึ่งปลอดภัยกว่า

:::

## 🧱 Data Types (ชนิดข้อมูล)

* **String:** ข้อความ เช่น `"Hello"`
* **Number:** ตัวเลข เช่น `10`, `99.99`
* **Boolean:** ค่าความจริง `true`, `false`
* **Array:** ชุดข้อมูล `['admin', 'user1']`
* **Object:** วัตถุข้อมูล `{ name: 'John', age: 30 }`

## 🔗 Template Literals (การเชื่อมคำ)

ใช้เครื่องหมาย Backtick (`) ทำให้ใส่ตัวแปรลงในข้อความได้ง่ายๆ

```javascript
const name = "Korn";
const greeting = `Hello, ${name}!`; // ผลลัพธ์: Hello, Korn!
```

## 🔀 Conditional Statements (เงื่อนไข)

ใช้เพื่อควบคุมการทำงานของโปรแกรมตามเงื่อนไขที่กำหนด

### if / else Example in Cypress

```javascript
cy.get('body').then(($body) => {
    if ($body.find('.notification-banner').length > 0) {
        // ถ้ามีแบนเนอร์แจ้งเตือน ให้คลิกปิด
        cy.get('.notification-banner button.close').click();
    } else {
        cy.log('ไม่มีแบนเนอร์แจ้งเตือน');
    }
});
```

## 🔄 Loops (การทำซ้ำ)

### Cypress Loop (.each())

Cypress มีคำสั่ง `.each()` สำหรับวนลูป Elements ที่หาเจอในหน้าเว็บ

```javascript
cy.get('.item-list li').each(($el, index, $list) => {
    const text = $el.text();
    cy.log(`Item ${index}: ${text}`);
  
    if (text.includes('Target')) {
        cy.wrap($el).click();
    }
});
```

## 𝑓 Functions (ฟังก์ชัน)

### Arrow Functions (=>)

เป็นรูปแบบที่นิยมใช้ใน Cypress (Callback functions)

```javascript
// Arrow Function
const add = (a, b) => a + b;

// การใช้ใน Cypress
cy.get('.btn').then(() => {
    console.log('Clicked');
})
```

## 🎯 แบบฝึกหัด

👉 แบบทดสอบ JS Part 1 Short Quiz
👉 แบบทดสอบ JS Part 2 Short Quiz
