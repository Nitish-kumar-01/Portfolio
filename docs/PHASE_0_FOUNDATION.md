# Phase 0 — Foundation & Planning Specification

**Owner:** Nitish Kumar  
**Date:** 14 Dec 2026  
**PRD Alignment:** Section 3 (Content Inventory) & Section 7 (Phase 0 Deliverables)  
**Status:** Ready for Phase 0 Sign-off (confirmed resume data populated; remaining external links & metrics marked `[GAP]`)

---

## 1. Positioning & Target Roles

- **Target Roles:** Software Development Engineer (SDE-1 / Intern), Backend Engineer (Node.js / Distributed Systems / C++), Full-Stack Developer (MERN)
- **Target Companies:** High-growth tech startups, product-based MNCs, FinTech / E-Commerce / SaaS teams
- **Availability:**
  - Graduating: **May 2027** (B.Tech, IIT (BHU) Varanasi)
  - Internship / Full-Time Availability: `[GAP: Confirm exact availability window for off-campus SDE roles]`
- **Recommended One-Line Positioning Statement:**
  > *"IIT (BHU) Software Developer & Competitive Programmer (CF Expert, LC Knight) building secure, scalable MERN backends and real-time web systems."*
  - *Alternative (shorter for Hero):* *"Building production-grade backends, real-time apps, and high-efficiency algorithms."*

---

## 2. Stack & Architecture Decision

| Layer | Chosen Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | **React + Vite** (SPA with `/projects/:slug` & `/resume`) | Matches Nitish's MERN expertise, ultra-fast builds, <200 KB gzipped bundle target, zero runtime bloat |
| **Styling** | **Tailwind CSS** | Rapid, consistent design tokens, mobile-first responsiveness, clean dark/light theme support |
| **Motion** | **Framer Motion** (lightweight, `prefers-reduced-motion` aware) | Smooth micro-interactions and layout transitions without hurting Lighthouse/LCP |
| **Icons & Diagrams** | **Lucide React** + clean interactive SVG architecture diagrams | Crisp developer iconography and interactive system architecture visuals inside case studies |
| **Serverless APIs** | **Vercel Serverless Functions (`/api/*`)** | Handles live CP stats fetching + caching, GitHub pinned/activity proxy, and contact form submission without exposing secrets |
| **Content Layer** | **`src/data/portfolio.json`** | Single source of truth for easy updates without a heavy CMS |
| **Hosting & Analytics** | **Vercel** + Vercel Analytics + UTM tracking | Free tier, auto-deploy on `main`, preview URLs, meets PRD "Vercel UI / live preview" goal |

---

## 3. Domain & Reference Benchmarks

### Domain Name Candidates
1. `nitishkumar.dev` *(top recommendation for SDE branding)*
2. `nitish.dev`
3. `nitishkumar.me`

### 3 Reference Portfolio Benchmarks (Why They Work)
1. **Vercel / Linear Aesthetic (Developer Precision):** Dark-first high-contrast surfaces, subtle 1px hairline borders, monospace metadata tags, and crisp status badges (ideal for showcasing live Vercel deployments).
2. **Lee Robinson (`leerob.io`) (Clarity & Proof):** Above-the-fold identity in <5 seconds, clean experience timeline, zero fluff, every claim backed by a link.
3. **Brittany Chiang (`brittanychiang.com`) (Scannable Hierarchy):** Clean sticky navigation, grouped skill chips (no fake percentage bars), and focused project cards with direct Live + Code actions.

---

## 4. Complete Content Inventory (Resume-Synced)

### 4.1 Identity & Contact
- **Name:** Nitish Kumar
- **Role Line:** `Software Developer · Competitive Programmer · Full-Stack (MERN)`
- **Education:**
  - **B.Tech in Mining Engineering and Technology** — Indian Institute of Technology (BHU) Varanasi (2023–2027) · **CGPA: 8.46**
  - **Senior Secondary (XII)** — Gaya College, Gaya (BSEB, 2023) · **85.80%**
  - **Matriculation (X)** — Utkramit High School, Dobhi, Gaya (BSEB, 2021) · **90.60%**
- **Public Links:**
  - Email: `nitishkumarnh45@gmail.com`
  - GitHub: `https://github.com/Nitish-kumar-01`
  - LinkedIn: `https://www.linkedin.com/in/nitish-kumar-40099a285/`
  - Location: `Varanasi, India (Open to Relocation)`
  - Phone (`+91-7319890280`): `[GAP: Confirm whether to show publicly or keep email-only for privacy]`

### 4.2 Experience
- **Beckkon Systems** — *Software Developer Intern* (May 2026 – Jul 2026) · *Smart Campus Platform*
  - Developed RESTful backend APIs using **Node.js** and **Express.js** for core modules including attendance tracking and student data management.
  - Contributed to **MongoDB** collection design and optimized queries for efficient student data storage and retrieval.
  - Implemented **JWT authentication** and **role-based access control (RBAC)** to secure API endpoints by role.
  - Structured backend into modular routes, controllers, and middleware with request validation and centralized error handling.
  - Tested and debugged APIs with **Postman**; collaborated using **Git & GitHub**.
  - `[GAP: Quantifiable impact numbers — e.g., X APIs built, Y% query/latency reduction, Z users/modules served]`
  - `[GAP: Optional mentor/team-lead testimonial quote]`

### 4.3 Featured Projects (v1)
> **Naming Note:** User confirmed **ShopForge** is the updated name for **CartNest** (same project).

1. **ShopForge** *(formerly CartNest)* — *Full-Stack E-Commerce Platform* (2026)
   - **Stack:** MongoDB, Express.js, React.js, Node.js, Razorpay, Tailwind CSS, JWT, Multer, ImageKit, bcrypt
   - **Highlights:** Product catalog, cart, order management, Razorpay payments with HMAC signature verification, JWT + RBAC, rate limiting, NoSQL injection sanitization, indexed MongoDB search, atomic stock updates preventing overselling, cloud image uploads, role-based frontend routes.
   - **GitHub Repo:** `[GAP: Exact GitHub repo URL, e.g. https://github.com/Nitish-kumar-01/CartNest or ShopForge]`
   - **Live Vercel URL:** `[GAP: Live Vercel deployment URL]`
   - **Visual Assets / Vercel Preview:** `[GAP: Screenshots / live iframe compatibility check]`

2. **ChatVista** — *Real-Time Chat Application* (2026)
   - **Stack:** React.js, Node.js, Express.js, Socket.IO, MongoDB, JWT, bcrypt, ImageKit, Vercel
   - **Highlights:** Direct & group messaging via Socket.IO rooms, persisted chat history in MongoDB, live typing indicators & online/offline presence with inactivity auto-clear, JWT auth + bcrypt, ImageKit profile uploads, group admin controls, socket lifecycle/cleanup, deployed on Vercel.
   - **GitHub Repo:** `[GAP: Exact GitHub repo URL]`
   - **Live Vercel URL:** `[GAP: Live Vercel deployment URL]`

3. **SchedViz** — *Process Scheduling Analyzer* (Dec 2025)
   - **Stack:** C++, STL, Operating Systems, Dynamic Programming, OOP
   - **Highlights:** Console-based C++ OS simulator implementing FCFS, SJF, and Round Robin; Priority Aging to prevent starvation; DP-based Multi-Core Scheduling Optimizer; ASCII Gantt charts & AWT/TAT comparison tables; modular OOP + STL architecture.
   - **GitHub Repo:** `[GAP: Exact GitHub repo URL]`
   - **Interactive Web Demo:** `[PLAN: Build interactive browser-based SchedViz simulator + ASCII/visual Gantt chart inside /projects/schedviz]`

### 4.4 Technical Skills (Grouped)
- **Languages:** `C++`, `JavaScript`, `SQL`, `HTML`, `CSS`
- **Frontend:** `React.js`, `Tailwind CSS`
- **Backend & Real-Time:** `Node.js`, `Express.js`, `REST APIs`, `Socket.IO`, `WebSockets`, `JWT`, `bcrypt`, `Razorpay`, `Multer`, `ImageKit`
- **Databases & Infra:** `MongoDB`, `Mongoose`, `Redis`, `Docker`, `Vercel`, `Git`, `GitHub`, `Postman`
- **Core CS & Concepts:** `Data Structures & Algorithms`, `Operating Systems`, `DBMS`, `OOP`, `Computer Networks`, `System Design`, `MVC Architecture`, `API Security`, `Database Indexing`, `Dynamic Programming`

### 4.5 Competitive Programming & Achievements
- **Flipkart GRID 8.0 (2026):** Semifinalist in national-level Software Development competition (**1.65 lakh+ participants**)
- **LeetCode:** **Knight** · Max Rating **1980** · Global Rank **655** & **840** in Weekly Contests 510 & 513 (25,000+ participants) · `[GAP: LeetCode username/handle]`
- **Codeforces:** **Expert** · Max Rating **1646** · Global Rank **1058** in Round 1107 (Div. 3) among 25,000+ participants · `[GAP: Codeforces handle]`
- **CodeChef:** **4 Star** · Max Rating **1842** · Global Rank **108** in Starters 247 & **124** in Starters 245 · `[GAP: CodeChef handle]`

### 4.6 Positions of Responsibility
- **Marketing Executive — Technex'25, IIT (BHU) Varanasi** (Jan 2025 – Mar 2025): Managed event promotions and brand outreach, pitching companies via calls and securing sponsorships. `[GAP: Optional sponsorship/outreach numbers]`
- **Event Executive — Kashi Yatra'25, IIT (BHU) Varanasi** (Dec 2024 – Jan 2025): Planned and executed multiple events, coordinating with participants for smooth flow and higher participation.

---

## 5. Phase 0 Exit Criteria Checklist

- [x] Target roles & positioning defined
- [x] Stack decided (React + Vite + Tailwind + Framer Motion + Vercel Serverless Functions)
- [x] Resume content & updated project naming (`ShopForge` = formerly `CartNest`) synced
- [x] Structured content data created (`src/data/portfolio.json`)
- [ ] Project GitHub & Vercel live URLs provided by Nitish
- [ ] CP handles (Codeforces, LeetCode, CodeChef) provided by Nitish
- [ ] Beckkon Systems impact metrics & privacy/design preferences confirmed by Nitish
- [ ] Resume PDF file added to `public/Nitish_Kumar_Resume.pdf`
