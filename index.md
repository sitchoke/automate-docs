---
layout: home

hero:
  text: "Automate Document"
  tagline: "คู่มือการทำ Automation Testing ด้วย Cypress บนโปรแกรม PEAK "
  image:
    src: /image/index_image.png
    alt: Cypress Automation
  actions:
    - theme: alt
      text:  ดูเอกสารทั้งหมด
      link: /pages/basic_cypress_methods

features:
  - icon: 🎯
    title: Basic Cypress Methods
    details: เรียนรู้คำสั่งพื้นฐานของ Cypress ที่จำเป็นต้องรู้ เช่น cy.get(), click(), type(), should() และอื่นๆ พร้อมตัวอย่างการใช้งานจริง
    link: /pages/basic_cypress_methods
  
  - icon: 🧑‍💻
    title: JavaScript in Cypress
    details: พื้นฐาน JavaScript ที่นำมาใช้ใน Cypress
    link: /pages/javascript_in_cypress
  
  - icon: 📜
    title: Page Object Model
    details: Page Object Model (POM) คือ Design Pattern ที่ "แยกส่วนการควบคุมหน้าเว็บ (UI Actions)" ออกจาก "โค้ดที่เป็น Test Case"  
    link: /pages/page_object_model

  - icon: 🔍
    title: Locators
    details: วิธีการระบุตำแหน่งของ Element บนหน้าเว็บ เพื่อให้ Cypress เข้าไปจัดการ (คลิก, พิมพ์, ตรวจสอบ)
    link: /pages/locators
  
  - icon: 🎨
    title: Custom Commands
    details: ฟังก์ชันที่สร้างขึ้นมาเอง เพื่อรวบรวมคำสั่ง Cypress ที่ใช้งานบ่อยๆ เข้าไว้ด้วยกัน เปรียบเสมือนการสร้างคำสั่งลัด (Shortcut)  
    link: /pages/custom_commands

  - icon: 📦
    title: Helper Functions
    details: ช่วยแก้ปัญหานี้โดยการแยก Logic การกระทำหรือการตรวจสอบออกไปเป็นฟังก์ชัน
    link: /pages/helper_functions

  - icon: 🚨
    title: Async UI Problems
    details:  สาเหตุหลักใน Cypress มักเกิดAsync UI เช่น หน้าเว็บโหลดเสร็จแล้ว แต่ข้อมูลยังไม่มา หรือ Animation ยังเล่นไม่จบ
    link: /pages/async_ui_problems

  - icon: 📟
    title: Cypress API
    details: การใช้ API บน Cypress
    link: /pages/cypress_api_101
---
## 🛠️ Setup Automate Tools - Cypress

### ขั้นตอนการติดตั้ง

#### 1️⃣ ติดตั้ง Node.js

ดาวน์โหลดและติดตั้ง Node.js จากเว็บไซต์ทางการ

🔗 [https://nodejs.org/en](https://nodejs.org/en)

---

#### 2️⃣ ติดตั้งโปรแกรม VS Code

ดาวน์โหลดและติดตั้ง Visual Studio Code

🔗 [https://code.visualstudio.com/](https://code.visualstudio.com/)

---

#### 3️⃣ ติดตั้ง Extensions ใน VS Code

ติดตั้ง Extensions ต่อไปนี้เพื่อเพิ่มประสิทธิภาพในการทำงาน:

| Extension                        | คำอธิบาย                                     | Link                                                                                                          |
| -------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Add Only**               | เพิ่ม `.only` ใน test ได้ง่ายๆ      | [ติดตั้ง](https://marketplace.visualstudio.com/items?itemName=ub1que.add-only)                            |
| **Copy Relative Path**     | คัดลอก path ของไฟล์แบบ relative      | [ติดตั้ง](https://marketplace.visualstudio.com/items?itemName=alexdima.copy-relative-path)                |
| **Excel Viewer**           | เปิดดูไฟล์ Excel ใน VS Code              | [ติดตั้ง](https://marketplace.visualstudio.com/items?itemName=GrapeCity.gc-excelviewer)                   |
| **Material Icon Theme**    | ไอคอนสวยงามสำหรับไฟล์ต่างๆ | [ติดตั้ง](https://marketplace.visualstudio.com/items?itemName=PKief.material-icon-theme)                  |
| **Bracket Pair Color DLW** | ระบายสีวงเล็บให้อ่านง่าย     | [ติดตั้ง](https://marketplace.visualstudio.com/items?itemName=BracketPairColorDLW.bracket-pair-color-dlw) |

---

#### 4️⃣ ติดตั้งโปรแกรม Fork

Git Client ที่ใช้งานง่ายสำหรับจัดการ Repository

🔗 [https://git-fork.com/](https://git-fork.com/)

---

#### 5️⃣ Clone Repository ลงเครื่อง

Clone โปรเจกต์จาก GitLab:

```bash
git clone https://gitlab.com/sutatpanpeak/peakautomatedtestswithcypress
```

🔗 [Repository Link](https://gitlab.com/sutatpanpeak/peakautomatedtestswithcypress)

---

#### 6️⃣ ติดตั้ง Packages

เปิด Terminal ในโปรเจกต์ แล้วรันคำสั่ง:

```bash
npm install
```

รอจนกว่าการติดตั้ง packages ทั้งหมดเสร็จสิ้น

## 🚀 คำสั่งในการรัน Cypress

### 1. เปิด Cypress Test Runner (GUI Mode)

```bash
npx cypress open
```

**ใช้สำหรับ:** เปิดตัว Runner GUI ของ Cypress เพื่อรัน test แบบ interactive

:::tip 💡 การเปลี่ยน Environment
กรณีต้องการเปลี่ยน environment ในการรัน ให้แก้ไขที่ไฟล์ `cypress.config.js`:

```javascript
env: {
  host: "prod_new",  // เปลี่ยนค่านี้
}
```

:::

---

### 2. รัน Test แบบ Headless (CI/CD Mode)

```bash
npm run {ชื่อ script}
```

**ตัวอย่าง:**

```bash
npm run run:tsA
```

**ใช้สำหรับ:** รันแบบไม่เปิด GUI - เป็นคำสั่งที่ใช้รันใน **Staging** และ **Production**

:::info 📋 ดู Scripts ทั้งหมด
คุณสามารถดู scripts ทั้งหมดได้จากไฟล์ `package.json` ในส่วน `"scripts"`
:::

---

### การกำหนด Environment ในการรัน

เปลี่ยนค่า `host` ตาม environment ที่ต้องการ:

| Environment          | ค่า host     | ตัวอย่างคำสั่ง            |
| -------------------- | --------------- | --------------------------------------- |
| **SIT**        | `sit_new`     | `npm run run:tsA -- host=sit_new`     |
| **Staging**    | `staging_new` | `npm run run:tsA -- host=staging_new` |
| **Production** | `prod_new`    | `npm run run:tsA -- host=prod_new`    |

**ตัวอย่าง:**

```bash
# รันใน SIT environment
npm run run:tsA -- host=sit_new

# รันใน Staging environment
npm run run:tsA -- host=staging_new

# รันใน Production environment
npm run run:tsA -- host=prod_new
```

<style>
.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin: 30px 0;
}

.feature-card {
  padding: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  border-color: #667eea;
}

.feature-card h3 {
  margin-top: 0;
  color: #1f2937;
}

.feature-card p {
  margin-bottom: 0;
  color: #6b7280;
}

.dark .feature-card {
  background: #1f2937;
  border-color: #374151;
}

.dark .feature-card:hover {
  border-color: #667eea;
}

.dark .feature-card h3 {
  color: #f9fafb;
}

.dark .feature-card p {
  color: #9ca3af;
}
</style>
