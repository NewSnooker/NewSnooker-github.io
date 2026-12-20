// Builds the resume PDFs in public/resume/ from the content below.
// Run from the repo root: node resume/build.mjs
// Needs Playwright with Chromium (require("playwright") must resolve).
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

const shared = {
  phone: "065-576-7707",
  email: "nu0075533@gmail.com",
  github: "github.com/NewSnooker",
  portfolio: "newsnooker.github.io",
  stacks: {
    acne: "Next.js · TypeScript · FastAPI · YOLO · MongoDB + Prisma · Auth.js · Docker Compose",
    pms: "Next.js · TypeScript · Prisma + MongoDB · NextAuth · Vercel",
    library: "Next.js · Prisma + MongoDB · NextAuth · Redux Toolkit · TanStack Query",
  },
};

const resumes = [
  {
    file: "Resume_Phanuwat_Mathito.pdf",
    lang: "th",
    title: "Resume - ภานุวัฒน์ มะธิโต",
    name: "นายภานุวัฒน์ มะธิโต",
    role: "นักศึกษาฝึกงาน Full Stack Developer (Programmer)",
    period: "ช่วงฝึกงาน 1 เมษายน – 11 มิถุนายน 2570",
    location: "จ.อุดรธานี",
    headings: {
      about: "เกี่ยวกับฉัน",
      projects: "ผลงาน / โปรเจกต์",
      experience: "ประสบการณ์ฝึกงาน",
      education: "การศึกษา",
      skills: "ทักษะ",
    },
    about:
      "นักศึกษาหลักสูตรเทียบโอนจาก ปวส. สาขาวิชาเทคโนโลยีสารสนเทศ มหาวิทยาลัยราชภัฏอุดรธานี สนใจด้าน Software Development และการพัฒนาแอปพลิเคชันที่ใช้ AI ชอบลงมือพัฒนาระบบตั้งแต่ออกแบบโครงสร้าง ฐานข้อมูล Frontend และ Backend ไปจนถึง deploy ให้ทดลองใช้งานได้ มีประสบการณ์ทำโปรเจกต์ทั้งแบบทีมและเดี่ยว และพร้อมเรียนรู้สิ่งใหม่จากการฝึกงาน",
    projects: [
      {
        title: "AcneAI – ระบบตรวจจับและจำแนกชนิดสิวจากภาพถ่ายใบหน้าด้วยเทคนิค Object Detection",
        year: "2569",
        context: "โครงงานปริญญาตรี",
        stack: shared.stacks.acne,
        desc: "เว็บแอปที่ให้ผู้ใช้อัปโหลดภาพใบหน้า แล้วใช้ AI ตรวจจับสิว 6 ชนิด ประเมินความรุนแรง และให้คำแนะนำ แยกเว็บกับ AI Service สื่อสารผ่าน REST API และรันทั้งระบบได้ด้วย Docker Compose",
      },
      {
        title: "ระบบบริหารจัดการโปรเจกต์ (Project Management System)",
        year: "2568",
        context: "โครงงาน ปวส. 2",
        stack: shared.stacks.pms,
        desc: "ระบบจัดการโปรเจกต์ งาน ลูกค้า ใบแจ้งหนี้ และการชำระเงิน มีบอร์ดงานแบบลากวาง (Kanban) สำหรับติดตามสถานะงาน รอทำ กำลังทำ และเสร็จแล้ว และล็อกอินด้วย Google/GitHub",
      },
      {
        title: "ระบบห้องสมุด (Library Management System)",
        year: "2567",
        context: "โครงงาน ปวส. 1",
        stack: shared.stacks.library,
        desc: "ระบบยืม-คืนหนังสือ รายการหนังสือโปรด และหลังบ้านสำหรับผู้ดูแล",
      },
    ],
    experience: {
      company: "บริษัท แกรนด์ เอทีเอส จำกัด, จ.ปทุมธานี",
      meta: "นักศึกษาฝึกงาน ฝ่ายไอทีซัพพอร์ต · 26 กุมภาพันธ์ – 3 พฤษภาคม 2567",
      tasks: [
        ["ติดตั้ง", "ระบบปฏิบัติการ Windows ให้คอมพิวเตอร์ เพื่อส่งมอบให้สถานศึกษา"],
        ["ทำแลป", "เชื่อมต่อเครือข่าย LAN → Firewall (Zyxel USG60) → Switch →\u00a0Access\u00a0Point และตั้งค่าอุปกรณ์ผ่านหน้า GUI"],
        ["เรียน", "พื้นฐาน Docker และ Java Spring Boot จากทีมนักพัฒนา"],
      ],
    },
    education: [
      {
        school: "มหาวิทยาลัยราชภัฏอุดรธานี", gpa: "3.87",
        degree: "วิทยาศาสตรบัณฑิต (ปริญญาตรี)",
        details: [
          "คณะวิทยาศาสตร์",
          "สาขาวิชาเทคโนโลยีสารสนเทศ",
          "กลุ่มวิชาการจัดการเทคโนโลยีสารสนเทศ",
          "หลักสูตรเทียบโอนจาก ปวส.",
          "2568 – ปัจจุบัน",
        ],
      },
      {
        school: "วิทยาลัยอาชีวศึกษาอุดรธานี", gpa: "3.78",
        degree: "ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)",
        details: [
          "ประเภทวิชาเทคโนโลยีสารสนเทศและการสื่อสาร",
          "สาขาวิชาเทคโนโลยีสารสนเทศ",
          "สาขางานซอฟต์แวร์และการประยุกต์",
          "2566 – 2568",
        ],
      },
    ],
    skills: [
      ["Frontend", "HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS"],
      ["Backend", "Node.js, Express, Elysia, FastAPI (Python)"],
      ["Mobile", "Flutter, Dart"],
      ["Database", "SQL, MongoDB, Prisma ORM"],
      ["Deploy / Tools", "Docker, Git, Vercel, Render, Supabase, Azure"],
      ["Design", "Figma"],
      ["AI", "YOLO Object Detection, Google Colab, Kaggle"],
      ["ภาษาอื่น", "Java, C++"],
    ],
  },
  {
    file: "Resume_Phanuwat_Mathito_EN.pdf",
    lang: "en",
    title: "Resume - Phanuwat Mathito",
    name: "Phanuwat Mathito",
    role: "Full Stack Developer (Programmer) Intern",
    period: "Internship period: April 1 – June 11, 2027",
    location: "Udon Thani, Thailand",
    headings: {
      about: "About Me",
      projects: "Projects",
      experience: "Internship Experience",
      education: "Education",
      skills: "Skills",
    },
    about:
      "Information Technology student at Udon Thani Rajabhat University in a transfer program from a Higher Vocational Certificate, interested in software development and AI-powered applications. I enjoy building systems hands-on, from designing the structure and database to the frontend and backend, and deploying them for trial use. I have worked on both team and individual projects, and I am ready to learn new things during my internship.",
    projects: [
      {
        title: "AcneAI – Facial Acne Detection and Classification System Using Object Detection",
        year: "2026",
        context: "Bachelor's degree project",
        stack: shared.stacks.acne,
        desc: "A web app where users upload a face photo and AI detects 6 types of acne, estimates the severity and gives basic care advice. The web app and the AI service are separate and communicate through a REST API, and the whole system runs with Docker Compose.",
      },
      {
        title: "Project Management System",
        year: "2025",
        context: "Higher Vocational Certificate project (Year 2)",
        stack: shared.stacks.pms,
        desc: "Manages projects, tasks, clients, invoices and payments. Includes a drag-and-drop Kanban board for tracking task status (to do, in progress, done), and sign-in with Google/GitHub.",
      },
      {
        title: "Library Management System",
        year: "2024",
        context: "Higher Vocational Certificate project (Year 1)",
        stack: shared.stacks.library,
        desc: "Book borrowing and returning system with a favorites list and a back office for administrators.",
      },
    ],
    experience: {
      company: "Grand ATS Co., Ltd., Pathum Thani",
      meta: "IT Support Intern · February 26 – May 3, 2024",
      tasks: [
        ["Installed", "Windows on computers to be delivered to schools"],
        ["Completed a lab", "connecting a LAN → Firewall (Zyxel USG60) → Switch →\u00a0Access\u00a0Point and configured the devices through their web GUI"],
        ["Learned", "the basics of Docker and Java Spring Boot from the development team"],
      ],
    },
    education: [
      {
        school: "Udon Thani Rajabhat University", gpa: "3.87",
        degree: "Bachelor of Science",
        details: [
          "Faculty of Science",
          "Major: Information Technology",
          "Track: IT Management",
          "Transfer program from Higher Vocational Certificate",
          "2025 – Present",
        ],
      },
      {
        school: "Udon Thani Vocational College", gpa: "3.78",
        degree: "Higher Vocational Certificate",
        details: [
          "Field: Information and Communication Technology",
          "Major: Information Technology",
          "Program: Software and Applications",
          "2023 – 2025",
        ],
      },
    ],
    skills: [
      ["Frontend", "HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS"],
      ["Backend", "Node.js, Express, Elysia, FastAPI (Python)"],
      ["Mobile", "Flutter, Dart"],
      ["Database", "SQL, MongoDB, Prisma ORM"],
      ["Deploy / Tools", "Docker, Git, Vercel, Render, Supabase, Azure"],
      ["Design", "Figma"],
      ["AI", "YOLO Object Detection, Google Colab, Kaggle"],
      ["Other Languages", "Java, C++"],
    ],
  },
];

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const sep = '<span class="sep">|</span>';

const renderResume = (r) => `<!doctype html>
<html lang="${r.lang}">
<head>
<meta charset="utf-8">
<title>${escape(r.title)}</title>
<link rel="stylesheet" href="resume.css">
</head>
<body>
<div class="page">
  <header class="header">
    <h1 class="name">${escape(r.name)}</h1>
    <p class="role">${escape(r.role)}</p>
    <p class="period">${escape(r.period)}</p>
    <p class="contact">${escape(r.location)}${sep}${shared.phone}${sep}${shared.email}<br>GitHub: ${shared.github}${sep}Portfolio: ${shared.portfolio}</p>
    <img class="photo" src="photo.png" alt="">
  </header>
  <div class="body">
    <div class="main">
      <section class="section">
        <h2>${escape(r.headings.about)}</h2>
        <p class="about">${escape(r.about)}</p>
      </section>
      <section class="section">
        <h2>${escape(r.headings.projects)}</h2>
        ${r.projects
          .map(
            (p) => `<div class="project">
          <div class="project-head"><div class="project-title">${escape(p.title)}</div><div class="year">${p.year}</div></div>
          <div class="context">${escape(p.context)}</div>
          <div class="stack">${p.stack.split(" · ").map((s) => `<span>${escape(s)}</span>`).join(" · ")}</div>
          <p class="desc">${escape(p.desc)}</p>
        </div>`,
          )
          .join("\n        ")}
      </section>
      <section class="section">
        <h2>${escape(r.headings.experience)}</h2>
        <div class="company">${escape(r.experience.company)}</div>
        <div class="context">${escape(r.experience.meta)}</div>
        <ul class="tasks">
          ${r.experience.tasks.map(([lead, rest]) => `<li><b>${escape(lead)}</b>${r.lang === "en" ? " " : ""}${escape(rest)}</li>`).join("\n          ")}
        </ul>
      </section>
    </div>
    <aside class="side">
      <section class="section">
        <h2>${escape(r.headings.education)}</h2>
        ${r.education
          .map(
            (e) => `<div class="school">
          <div class="school-name">${escape(e.school)} <span class="gpa">GPA ${e.gpa}</span></div>
          <div class="degree">${escape(e.degree)}</div>
          ${e.details.map((d) => `<div class="school-detail">${escape(d)}</div>`).join("")}
        </div>`,
          )
          .join("\n        ")}
      </section>
      <section class="section">
        <h2>${escape(r.headings.skills)}</h2>
        ${r.skills
          .map(([label, items]) => `<div class="skill"><div class="skill-label">${escape(label)}</div><div class="skill-items">${escape(items)}</div></div>`)
          .join("\n        ")}
      </section>
    </aside>
  </div>
</div>
</body>
</html>
`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const r of resumes) {
    const htmlPath = join(here, `resume-${r.lang}.html`);
    writeFileSync(htmlPath, renderResume(r));
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => {
      const columns = [...document.querySelectorAll(".main, .side")];
      return columns.some((c) => c.scrollHeight > c.clientHeight + 1);
    });
    if (overflow) throw new Error(`${r.file}: content does not fit on one page`);
    await page.pdf({ path: join(root, "public/resume", r.file), format: "A4", printBackground: true, preferCSSPageSize: true });
    console.log(`wrote public/resume/${r.file}`);
  }
} finally {
  await browser.close();
}
