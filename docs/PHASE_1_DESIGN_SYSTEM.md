# Phase 1 — Design System & Wireframes

**Owner:** Nitish Kumar  
**Date:** 14 Dec 2026  
**PRD Alignment:** Section 7 (Phase 1 – Design System & Wireframes)  
**Design Direction:** *Vercel-meets-Systems-Engineer* — Dark-first precision UI with full Light Mode toggle, crisp 1px borders, monospace telemetry badges, and interactive project preview chrome.

---

## 1. Color Palette (Dark + Light, WCAG 2.1 AA)

| Token | Dark Mode (Default) | Light Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-primary` | `#09090B` (Obsidian Zinc) | `#FAFAFA` (Paper White) | Page canvas |
| `--bg-surface` | `#141418` | `#FFFFFF` | Cards, project frames, timeline cards |
| `--bg-surface-elevated` | `#18181D` | `#F4F4F5` | Hover surfaces, command palette, Vercel bar |
| `--text-primary` | `#FAFAFA` | `#09090B` | Headings, key metrics, active links |
| `--text-secondary` | `#A1A1AA` | `#52525B` | Body copy, descriptions |
| `--text-muted` | `#71717A` | `#71717A` | Timestamps, metadata labels |
| `--border-subtle` | `rgba(255,255,255,0.08)` | `#E4E4E7` | Card frames, section dividers |
| `--accent-primary` | `#22D3EE` (Electric Cyan) | `#0891B2` | Primary CTAs, active highlights, links |
| `--accent-emerald` | `#10B981` (Deploy Green) | `#059669` | "Open to Work" dot, Vercel "Ready" badge |

**Competitive Programming Platform Accents:**
- LeetCode (Knight): `#F59E0B` (Amber)
- Codeforces (Expert): `#3B82F6` (Blue)
- CodeChef (4★): `#EA580C` (Copper)

---

## 2. Typography

| Role | Font Family | Weights | Usage |
| :--- | :--- | :--- | :--- |
| **Heading** | `Space Grotesk` | `600`, `700` | Hero title, section headings, metric numbers |
| **Body** | `Inter` | `400`, `500`, `600` | Paragraph copy, bullets, buttons, nav |
| **Mono** | `JetBrains Mono` | `400`, `500` | Tech stack chips, `▲ vercel.app` URLs, `Ctrl+K` hint, CP ratings |

**Type Scale (Mobile → Desktop):**
- Hero H1: `2.25rem` (36px) → `3.75rem` (60px), `tracking: -0.03em`, `line-height: 1.08`
- Section H2: `1.5rem` (24px) → `2rem` (32px), `tracking: -0.02em`
- Card H3: `1.125rem` (18px) → `1.25rem` (20px)
- Body: `0.95rem` (15px) → `1rem` (16px), `line-height: 1.65`
- Mono Tag: `0.75rem` (12px)

---

## 3. Spacing, Radius, Buttons & Vercel Card Anatomy

- **Container Width:** `max-w-6xl` (`1152px`), horizontal padding `px-4 sm:px-6 lg:px-8`
- **Section Rhythm:** `py-16 md:py-24` with subtle hairline dividers
- **Border Radius:** Cards `16px` (`--radius-lg`), Buttons & Inputs `10px`, Pills/Badges `9999px`
- **Buttons:**
  - *Primary CTA:* Solid accent (`#22D3EE` on dark / `#09090B` inverse option), bold text, subtle lift (`-translate-y-0.5`), keyboard focus ring.
  - *Secondary CTA:* `1px` bordered surface button with icon (GitHub, Live Demo, Copy Email).
  - *Navbar Persistent CTA:* Compact **"Resume ↗"** pill visible across desktop and mobile.
- **Vercel-Style Project Card (`ShopForge`, `ChatVista`, `SchedViz`):**
  1. **Browser / Vercel Top Chrome:** Traffic-light dots + `▲ shopforge.vercel.app` address pill + Emerald `Ready` deployment badge.
  2. **16:10 Preview Viewport:** Crisp interactive mockup/screenshot (with hover zoom & quick overlay to open Live Demo or Case Study).
  3. **Card Body:** Title + Year, 1-line value proposition, max 5–6 mono tech chips, and 3 clean actions: **Live Demo**, **GitHub**, **Case Study →**.

---

## 4. Low-Fi Wireframes (Mobile 360px & Desktop 1440px)

### 4.1 Home Page (`/`) — Desktop (1440px)

```text
+------------------------------------------------------------------------------+
| [NK.]  About   Experience   Projects   CP Stats   Skills   [Ctrl+K] [☀] [Resume]|
+------------------------------------------------------------------------------+
| [● Open to 2027 SDE Roles · IIT (BHU) Varanasi]                              |
|                                                                              |
|  Nitish Kumar                                    +------------------------+  |
|  Software Developer · CP (CF Expert, LC Knight)  | Quick Proof Snapshot   |  |
|  Building secure MERN backends, real-time apps,  | • IIT (BHU) CGPA 8.46  |  |
|  and high-efficiency C++ systems.                | • Beckkon Systems Intern| |
|                                                  | • Flipkart GRID 8.0 SF |  |
|  [Download Resume] [View Projects] [Contact]     | • LC 1980 | CF 1646    |  |
|  GitHub · LinkedIn · Email                       +------------------------+  |
+------------------------------------------------------------------------------+
| ABOUT & EDUCATION                                                            |
| [2-col: Crisp bio + IIT (BHU) / BSEB academic milestones]                    |
+------------------------------------------------------------------------------+
| EXPERIENCE & LEADERSHIP TIMELINE                                             |
| • Beckkon Systems — Software Developer Intern (May–Jul 2026)                 |
| • Technex'25 Marketing Executive  |  Kashi Yatra'25 Event Executive          |
+------------------------------------------------------------------------------+
| FEATURED PROJECTS (Vercel UI Showcase Grid)                                  |
| +-------------------------+ +-------------------------+ +------------------+ |
| | ●●●  shopforge.vercel.. | | ●●●  chatvista.vercel.. | | ●●●  schedviz.c++| |
| | [  ShopForge UI Mock  ] | | [  ChatVista UI Mock  ] | | [ Gantt/OS Sim ] | |
| | Stack chips             | | Stack chips             | | Stack chips      | |
| | [Live] [Code] [Case ->] | | [Live] [Code] [Case ->] | | [Sim][Code][Case]| |
| +-------------------------+ +-------------------------+ +------------------+ |
+------------------------------------------------------------------------------+
| COMPETITIVE PROGRAMMING & GITHUB PROOF                                       |
| [LeetCode Knight 1980] [Codeforces Expert 1646] [CodeChef 4★ 1842]           |
| [Flipkart GRID 8.0 Semifinalist Banner] + [GitHub Activity / Pinned Repos]   |
+------------------------------------------------------------------------------+
| GROUPED SKILLS (Languages | Frontend | Backend & RT | Infra | Core CS)       |
+------------------------------------------------------------------------------+
| CONTACT ("Let's build something reliable")                                   |
| [Direct Email / Copy + LinkedIn + GitHub] | [Working Contact Form + Honeypot]|
+------------------------------------------------------------------------------+
```

### 4.2 Home Page (`/`) — Mobile (360px)

```text
+-----------------------------------+
| [NK.]            [☀] [Resume] [☰] |
+-----------------------------------+
| [● Open to 2027 SDE Roles]        |
| Nitish Kumar                      |
| Full-Stack (MERN) · CP Programmer |
| 1-line pitch...                   |
| [Download Resume]                 |
| [View Projects]  [Contact]        |
+-----------------------------------+
| Quick Proof Grid (2x2 compact)    |
| [8.46 CGPA] [Beckkon Intern]      |
| [LC Knight] [CF Expert]           |
+-----------------------------------+
| Experience Cards (stacked)        |
+-----------------------------------+
| Project Card 1 (Vercel Chrome)    |
| Project Card 2 (Vercel Chrome)    |
| Project Card 3 (Interactive Sim)  |
+-----------------------------------+
| CP Stats Cards (stacked)          |
+-----------------------------------+
| Skills Accordion / Pill Groups    |
+-----------------------------------+
| Contact Form (full-width inputs)  |
+-----------------------------------+
```

### 4.3 Project Case Study Page (`/projects/:slug`, e.g. `/projects/shopforge`)

```text
+------------------------------------------------------------------------------+
| ← Back to Projects              [▲ Live Vercel Demo]   [GitHub Repository]   |
+------------------------------------------------------------------------------+
| ShopForge — Full-Stack E-Commerce Platform (2026)                            |
| 1-line summary + Role + Timeline + Stack Chips                               |
| +--------------------------------------------------------------------------+ |
| |  Vercel Deployment Frame / Interactive Preview / Screenshots             | |
| +--------------------------------------------------------------------------+ |
| [Overview & Problem]   [Users & Goals]                                       |
| [Interactive Architecture Diagram (React -> Express/JWT -> MongoDB/Razorpay)]|
| [Key Engineering Features]  |  [Hardest Technical Challenge & Solution]      |
| [Measurable Results]        |  [What I'd Improve Next (v2)]                  |
|                                                                              |
| Next Project: ChatVista ->                                                   |
+------------------------------------------------------------------------------+
```

---

## 5. Phase 1 Assets Created

- `src/styles/tokens.css` — Light & Dark CSS custom properties
- `public/favicon.svg` — Minimal `NK` monogram badge
- `public/og-image.svg` — 1200×630 Open Graph share preview
- `public/previews/shopforge-preview.svg` — ShopForge Vercel-framed UI preview
- `public/previews/chatvista-preview.svg` — ChatVista Vercel-framed real-time chat UI preview
- `public/previews/schedviz-preview.svg` — SchedViz terminal & Gantt chart preview
