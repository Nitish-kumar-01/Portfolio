# Nitish Kumar — Software Developer Portfolio

Proof-driven personal portfolio for **Nitish Kumar** (IIT BHU '27) built with **React, Vite, Tailwind CSS, Framer Motion**, and **Vercel Serverless Functions**.

## Features

- **Vercel UI Project Showcase:** Interactive deployment frames (`ShopForge`, `ChatVista`, `SchedViz`) with live preview toggle (`links.live`), GitHub code links, and dedicated case studies (`/projects/:slug`) featuring clickable architecture diagrams.
- **Interactive SchedViz Web Simulator:** Live in-browser OS CPU scheduler (`FCFS`, `SJF`, `Round Robin`, `Priority + Aging`) with Gantt chart & AWT/TAT calculation on `/projects/schedviz`.
- **Live CP & GitHub Integrations (`/api/*`):** Serverless endpoints (`/api/cp-stats`, `/api/github-stats`) with 6-hour edge caching and verified resume fallbacks.
- **Recruiter UX & Developer Polish:** 30-second Proof Snapshot, Dark/Light themes, `Ctrl / ⌘ + K` command palette, `>_ Terminal` Easter egg, ATS-ready `/resume` view, UTM attribution, and honeypot-protected contact form (`/api/contact`).

## Local Setup

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run lint
npm run build
```

## Updating Content & Links

Edit `src/data/portfolio.json` to plug in:
- `projects[].links.github` and `projects[].links.live` (enables live Vercel iframe previews automatically)
- `competitiveProgramming.platforms[].handle` (enables live Codeforces/LeetCode API sync)

## Deploying to Vercel

1. Initialize Git and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio build"
   git branch -M main
   git remote add origin https://github.com/Nitish-kumar-01/Portfolio.git
   git push -u origin main
   ```
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Vite**).
3. *(Optional)* Add `RESEND_API_KEY` or `GITHUB_TOKEN` in **Project Settings → Environment Variables**.
4. Enable **Vercel Analytics** in your Vercel dashboard for click and page-view tracking.

## Off-Campus Application UTM Links

Use these channel links to track recruiter visits and contact attribution:
- LinkedIn: `https://nitishkumar.dev/?utm_source=linkedin`
- Resume PDF: `https://nitishkumar.dev/?utm_source=resume`
- Referrals: `https://nitishkumar.dev/?utm_source=referral`
