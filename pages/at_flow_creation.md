---
outline: deep
---
# ขั้นตอนการสร้าง Automated Test Flow (AT Flow)

คู่มือนี้จะอธิบายขั้นตอนการสร้าง Test Scenario ใหม่บนระบบ PEAK ตั้งแต่การเตรียมข้อมูลไปจนถึงการรัน Test

## 1️⃣ เตรียมความพร้อม (Preparation)

### Google Sheet Test Flow

เปิดไฟล์ Google Sheet เพื่อดูว่า Flow ที่ได้รับมอบหมายมีขั้นตอนอะไรบ้าง

* **สำคัญ:** ชื่อและตัวเลขกำกับ Scenario ใน Sheet (เช่น `02/02/001`) จะถูกนำไปใช้เป็น **ชื่อไฟล์ (.cy.js)** และ **ชื่อ Data Test**

### Git Preparation

เปิดโปรแกรม Fork (Git Client) เพื่อดึงโค้ดล่าสุด

1. เลือก Branch ที่ทำงานอยู่ เช่น `feature/main_edit_fix_revenue`
2. กด **Fetch** และ **Pull** เพื่ออัปเดตโค้ดล่าสุด ป้องกัน Conflict และเพื่อให้เห็นไฟล์ใหม่ๆ ที่คนอื่นทำไว้

## 2️⃣ ค้นหา Flow ต้นแบบ (Find Existing Flow)

อย่าเริ่มเขียนศูนย์! ให้หาไฟล์ที่มีลักษณะใกล้เคียงกันเพื่อนำมาเป็นต้นแบบ (Reuse)

* **ตำแหน่งไฟล์:** `peakautomatedtestswithcypress/cypress/e2e/newpeak/tests`
* **วิธีหา:** ใน VS Code กด `Ctrl + P` แล้วพิมพ์คีย์เวิร์ด เช่น "Invoice", "Deposit", "Payment"
* **การสร้างไฟล์ใหม่:**
  1. Copy ไฟล์ `.cy.js` ที่ใกล้เคียง
  2. Paste และเปลี่ยนชื่อให้ตรงกับ Scenario ใน Google Sheet (เช่น `CheckInvoiceSummary.cy.js`)

## 3️⃣ เตรียม Data Test (JSON)

ทุก Flow ต้องมีไฟล์ข้อมูลทดสอบ (Data Test) แยกต่างหาก เพื่อความสะอาดของโค้ด

1. ค้นหาไฟล์ JSON ที่มีโครงสร้างคล้ายกัน (เช่น มีการสร้าง Contact หรือเลือกสินค้าเหมือนกัน)
2. Copy และสร้างไฟล์ใหม่ในโฟลเดอร์ `fixtures/datatest/`
3. **การแก้ไขข้อมูลภายในไฟล์:**
   * เปลี่ยนชื่อ Key Object ให้เป็นเลข TS ของเรา (เช่น `"TS0202001001"`)
   * **Email:** เปลี่ยน `username` ให้เป็นอีเมลใหม่ ไม่ให้ซ้ำกับ Flow อื่น
   * **Org Name:** เปลี่ยนชื่อกิจการให้สอดคล้องกับ TS

```json
{
  "TS0202001001": { 
      "ACCOUNT": {
          "username": "QAPEAK173@grr.la", 
          "password": "Test123!",
          "org": "กิจการทดสอบ_TS0202001001 [Test]"
      }
  }
}
```

## 4️⃣ เชื่อมโยง Data เข้ากับ Code

กลับมาที่ไฟล์ `.cy.js` ที่เราสร้างไว้ และทำการแก้ไขให้ดึงข้อมูลจากไฟล์ Data Test ตัวใหม่

### Import ไฟล์ Data Test:

```javascript
const dataTest1 = require('../../../../fixtures/datatest/ชื่อไฟล์ใหม่.json')
```

### เปลี่ยนตัวแปรเรียกใช้ข้อมูล:

ใช้ `Ctrl + F` ค้นหาชื่อ Object เก่า แล้วแทนที่ด้วยชื่อใหม่ให้หมด

```javascript
// เปลี่ยนจาก dataTest1.TS_OLD เป็น TS_NEW
cy.loginCreateMerchant(dataTest1.TS0202001001.ACCOUNT.username, ...)
```

## 5️⃣ เพิ่ม Run Script ใน package.json

เพื่อให้สามารถรัน Test ผ่าน Command Line ได้ง่าย ให้เพิ่ม Script ในไฟล์ `package.json`

### รูปแบบคำสั่ง:

```json
"scripts": {
  "run:tsNew": "cypress run -b chrome --env host=prod_new --spec cypress/e2e/newpeak/tests/new_scenario/ชื่อไฟล์.cy.js --config video=false --headed --no-exit"
}
```

* `--spec`: ระบุ path ของไฟล์ test ที่เราเพิ่งสร้าง
* `--headed --no-exit`: เปิดบราวเซอร์ขึ้นมาและไม่ปิดเมื่อเทสเสร็จ (เหมาะสำหรับ Debug)

## 📋 สรุป Flow การทำงาน

```
Sheet ➔ Git Pull ➔ Copy .cy.js ➔ Copy .json ➔ Edit Data ➔ Link Data to Code ➔ Add Script ➔ Run 🚀
```
