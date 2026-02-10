---
outline: deep
---
# Basic Cypress Methods

## 📖 Methods ใน Cypress คืออะไร?

**Methods** ใน Cypress หมายถึง **ฟังก์ชัน (functions)** หรือ **คำสั่ง (commands)** ที่ Cypress เตรียมไว้ให้เราใช้งานในการเขียนเทส

เป็นชุดคำสั่งที่สำเร็จรูป ที่เราสามารถเรียกใช้เพื่อทำงานต่างๆ กับเว็บแอปพลิเคชัน เช่น:

* เปิดหน้าเว็บ
* คลิกปุ่ม
* พิมพ์ข้อความ
* ตรวจสอบผลลัพธ์

:::tip 💡 เปรียบเทียบ
เหมือนกับการมีกล่องเครื่องมือที่มี "ไขควง", "ค้อน", "คีม" - แต่ละอย่างมีหน้าที่เฉพาะ และเราเลือกใช้ตามความต้องการ
:::

## 🔍 cy.get()

**ใช้สำหรับ:** เลือก DOM Elements ด้วย Selector

`cy.get()` ใช้เพื่อเลือกหรือเรียกใช้ Selector ที่เราต้องการ

### ตัวอย่างการใช้งาน

```javascript
// เลือก element โดยใช้ ID
cy.get('#username')

// เลือก element โดยใช้ Class
cy.get('.btn-submit')

// เลือก element โดยใช้ attribute
cy.get('[data-cy="login-button"]')

// เลือก element โดยใช้ tag name
cy.get('input')
```

## 👆 click()

**ใช้สำหรับ:** คลิกที่ Element

ใช้เพื่อให้ระบบกดให้คลิก element ที่กำหนด

### ตัวอย่างการใช้งาน

```javascript
// คลิกปุ่มปกติ
cy.get('#submit-btn').click()

// คลิกแบบบังคับ (force click) - ใช้เมื่อจำเป็น
cy.get('#hidden-btn').click({ force: true })

// คลิกตำแหน่งเฉพาะ
cy.get('#element').click('topRight')
```

:::warning ⚠️ คำเตือน
ควรใช้ `{ force: true }` เฉพาะเมื่อจำเป็นจริงๆ เช่น element ถูก overlap หรือซ่อนอยู่
:::

## ⌨️ type()

**ใช้สำหรับ:** พิมพ์ข้อความใน Input Field

สั่งให้พิมพ์ในช่อง Input ที่กำหนด

### ตัวอย่างการใช้งาน

```javascript
// พิมพ์ข้อความ
cy.get('#password').type('password123')

// พิมพ์พร้อมกดปุ่มพิเศษ
cy.get('#email').type('test@example.com{enter}')

// พิมพ์แบบช้าๆ (delay)
cy.get('#search').type('cypress', { delay: 100 })

// พิมพ์โดยไม่ log ค่า (สำหรับ sensitive data)
cy.get('#password').type('secret123', { log: false })
```

### Special Characters

```javascript
// กด Enter
cy.get('#input').type('{enter}')

// กด Tab
cy.get('#input').type('{tab}')

// กด Backspace
cy.get('#input').type('{backspace}')

// Keyboard shortcuts
cy.get('#input').type('{ctrl}a') // Select All
```

## 🗑️ clear()

**ใช้สำหรับ:** ลบข้อความใน Input Field

ใช้เพื่อทำการล้างค่าในช่อง input

### ตัวอย่างการใช้งาน

```javascript
// ล้างค่าใน input
cy.get('#username').clear()

// ล้างค่าเก่า แล้วพิมพ์ค่าใหม่
cy.get('#search')
  .clear()
  .type('new search term')

// ล้างค่าแบบบังคับ
cy.get('#input').clear({ force: true })
```

:::tip 💡 Best Practice
ควรใช้ `.clear()` ก่อน `.type()` เสมอ เพื่อให้แน่ใจว่า input field ว่างเปล่า
:::

## 🔎 contains()

**ใช้สำหรับ:** เลือก element ที่มีข้อความที่ระบุ และตรวจสอบค่าที่ระบุได้

ใช้เพื่อให้หาคำที่ระบุในหน้าเว็บ โดยไม่ต้องระบุ element เฉพาะเจาะจง

### ตัวอย่างการใช้งาน

```javascript
// หาข้อความและคลิก
cy.contains('ดึงข้อมูล').click()

// หา element เฉพาะที่มีข้อความ
cy.get('.menu').contains('หน้าแรก').click()

// หาโดยใช้ regular expression
cy.contains(/^Submit$/i).click()

// หา element ชนิดเฉพาะที่มีข้อความ
cy.contains('button', 'บันทึก').click()
```

### การใช้งานร่วมกับ selector อื่น

```javascript
// หาในส่วนเฉพาะของหน้าเว็บ
cy.get('.sidebar')
  .contains('ตั้งค่า')
  .click()

// ตรวจสอบว่ามีข้อความหรือไม่
cy.contains('บันทึกสำเร็จ').should('be.visible')
```

## ✅ should()

**ใช้สำหรับ:** ตรวจสอบค่าและเงื่อนไข (Assertions)

ใช้เพื่อยืนยันว่า element หรือค่าต่างๆ เป็นไปตามที่คาดหวัง

### ตัวอย่างการใช้งาน

#### ตรวจสอบการมีอยู่ของ Element

```javascript
// ตรวจสอบว่า element มีอยู่จริง
cy.get('#submit-btn').should('exist')

// ตรวจสอบว่า element แสดงผล
cy.get('.success-message').should('be.visible')

// ตรวจสอบว่า element ซ่อนอยู่
cy.get('.loading').should('not.be.visible')
```

#### ตรวจสอบค่าของ Element

```javascript
// ตรวจสอบค่าใน input
cy.get('#username').should('have.value', 'john')

// ตรวจสอบข้อความ
cy.get('.title').should('have.text', 'Welcome')
cy.get('.message').should('contain', 'Success')

// ตรวจสอบ attribute
cy.get('a').should('have.attr', 'href', '/dashboard')
```

#### ตรวจสอบ URL

```javascript
// ตรวจสอบ path ของ URL
cy.url().should('include', '/dashboard')

// ตรวจสอบ URL ทั้งหมด
cy.url().should('eq', 'https://example.com/dashboard')
```

#### การใช้ Assertions หลายตัว

```javascript
// Chain assertions
cy.get('#email')
  .should('be.visible')
  .and('have.value', 'test@example.com')
  .and('have.class', 'valid')

// ใช้ callback function
cy.get('.list-item').should(($items) => {
  expect($items).to.have.length(3)
  expect($items.first()).to.contain('Item 1')
})
```

### Assertion Cheatsheet

| Assertion      | ความหมาย                                                    |
| -------------- | ------------------------------------------------------------------- |
| `exist`      | element มีอยู่ใน DOM                                        |
| `be.visible` | element แสดงผลบนหน้าจอ                                |
| `have.value` | ตรวจสอบค่าใน input                                      |
| `have.text`  | ตรวจสอบข้อความ (ต้องตรงทุกตัวอักษร) |
| `contain`    | มีข้อความที่ระบุ (ไม่ต้องตรงทุกตัว) |
| `have.class` | มี CSS class ที่ระบุ                                       |
| `have.attr`  | มี attribute ที่ระบุ                                       |
| `be.enabled` | สามารถใช้งานได้ (ไม่ disabled)                    |
| `be.checked` | checkbox/radio ถูกเลือก                                     |

## ⏱️ wait()

**ใช้สำหรับ:** รอเวลาหรือรอ API response

### รอเวลาที่กำหนด

```javascript
// รอ 2 วินาที (2000 milliseconds)
cy.wait(2000)
```

:::warning ⚠️ ไม่แนะนำ
การใช้ `cy.wait()` แบบระบุเวลาตายตัวไม่ค่อยแนะนำ เพราะทำให้เทสช้า และไม่น่าเชื่อถือ
:::

### รอ API Response (แนะนำ)

```javascript
// กำหนด alias สำหรับ API
cy.intercept('GET', '/api/users').as('getUsers')

// ทำ action ที่จะเรียก API
cy.get('#load-users').click()

// รอจนกว่า API จะ response
cy.wait('@getUsers')

// ตรวจสอบ response
cy.wait('@getUsers').then((interception) => {
  expect(interception.response.statusCode).to.eq(200)
})
```

### รอหลาย API พร้อมกัน

```javascript
cy.intercept('GET', '/api/users').as('getUsers')
cy.intercept('POST', '/api/login').as('postLogin')

// รอทั้งสอง API
cy.wait(['@getUsers', '@postLogin'])
```

:::tip 💡 Best Practice
ควรใช้ `cy.wait('@alias')` แทน `cy.wait(ms)` เพื่อให้เทสทำงานได้เร็วและแม่นยำกว่า
:::

## ☑️ check() และ uncheck()

**ใช้สำหรับ:** เลือกหรือยกเลิก checkbox/radio button

### check() - เลือก checkbox/radio

```javascript
// เลือก checkbox
cy.get('#terms').check()

// เลือก radio button
cy.get('[type="radio"][value="male"]').check()

// เลือกหลาย checkbox พร้อมกัน
cy.get('[type="checkbox"]').check()

// เลือกตาม value
cy.get('[type="checkbox"]').check(['option1', 'option2'])

// เลือกแบบบังคับ
cy.get('#checkbox').check({ force: true })
```

### uncheck() - ยกเลิกการเลือก checkbox

```javascript
// ยกเลิก checkbox
cy.get('#terms').uncheck()

// ยกเลิกหลาย checkbox
cy.get('[type="checkbox"]').uncheck()

// ยกเลิกตาม value
cy.get('[type="checkbox"]').uncheck(['option1', 'option2'])
```

:::info ℹ️ หมายเหตุ
`uncheck()` ใช้ได้เฉพาะกับ **checkbox** เท่านั้น ไม่สามารถใช้กับ **radio button** ได้
:::

### ตัวอย่างการใช้งานจริง

```javascript
// ตรวจสอบสถานะก่อนและหลัง check
cy.get('#terms')
  .should('not.be.checked')
  .check()
  .should('be.checked')

// เลือก checkbox แล้วตรวจสอบผล
cy.get('#newsletter').check()
cy.get('.success-message').should('contain', 'Subscribed successfully')

// เลือก radio button แบบ conditional
cy.get('[name="gender"]').check('female')
cy.get('[name="gender"][value="female"]').should('be.checked')
```

## 📝 สรุป

| Method            | หน้าที่                 | ตัวอย่าง          |
| ----------------- | ------------------------------ | ------------------------- |
| `cy.get()`      | เลือก element             | `cy.get('#btn')`        |
| `.click()`      | คลิก element               | `.click()`              |
| `.type()`       | พิมพ์ข้อความ       | `.type('text')`         |
| `.clear()`      | ล้างข้อความ         | `.clear()`              |
| `cy.contains()` | หาข้อความ             | `cy.contains('Submit')` |
| `.should()`     | ตรวจสอบเงื่อนไข | `.should('be.visible')` |
| `cy.wait()`     | รอเวลา/API               | `cy.wait(2000)`         |
| `.check()`      | เลือก checkbox/radio      | `.check()`              |
| `.uncheck()`    | ยกเลิก checkbox          | `.uncheck()`            |

## 🎯 แบบฝึกหัด

พร้อมทดสอบความเข้าใจของคุณแล้วหรือยัง?

👉 [แบบทดสอบ Short Quiz](https://docs.google.com/forms/d/1lrdSj34F_aFcNtdwzljzQ_1gOzyQISAqrn7wWhAa9DI/edit)

## 📚 เอกสารอ้างอิง

* [Cypress Official Documentation](https://docs.cypress.io/)
* [Cypress Commands API](https://docs.cypress.io/api/commands/get)
* [Best Practices Guide](https://docs.cypress.io/guides/references/best-practices)
