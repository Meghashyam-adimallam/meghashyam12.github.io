# Meghashyam Adimallam — AI/ML Engineer Portfolio

## Original Problem Statement
Build a modern, premium, production-grade AI/ML Engineer portfolio website positioning the candidate as an AI Engineer / ML Engineer / Generative AI Engineer / LLM Systems Engineer / Applied AI Engineer. Should NOT feel like a student/beginner portfolio — should feel comparable to portfolios from engineers at OpenAI, Anthropic, Cohere, NVIDIA. Production-focused, technically strong, clean, premium.

## Architecture
- **Frontend:** React 19 + Tailwind + Framer Motion + Lucide React + Shadcn UI components
- **Backend:** FastAPI + Motor (MongoDB async)
- **Database:** MongoDB (`db.contact_submissions`, `db.status_checks`)
- **Routing:** Single page anchor-scroll (`/`)
- **Assets:** Resume PDF served from `/app/frontend/public/Meghashyam_Resume.pdf`

## User Choices Captured
- Theme: Deep black + monochrome white/gray + Electric Cyan (`#00E5FF`) single accent
- Hero: Real profile photo (grayscale + corner brackets + cyan glow)
- Contact: Working form persisted to MongoDB (no email service yet — user opted to skip Resend)
- Resume: Live download from `/Meghashyam_Resume.pdf`

## Implemented (May 11, 2026)
- **Sections:** Navbar (sticky), Hero, About (5 paragraphs + focus card), Experience timeline (3 roles), Featured Projects (3 cards with metrics + Read case study + GitHub), Tech Stack (4 categories), Certifications (4), Education (UAB), Contact (form + direct links), Footer
- **Typography:** Manrope (display) + Instrument Serif (italic accents) + JetBrains Mono (technical/metrics)
- **Animations:** Framer Motion section reveals, marquee tech ticker, hover lifts, smooth scroll
- **Backend endpoints:**
  - `GET /api/health`
  - `POST /api/contact` (validated, stores submission, returns submission with id)
  - `GET /api/contact` (lists submissions, newest first, `_id` excluded)
  - `GET /api/status`, `POST /api/status` (legacy)

### Iteration 2 (May 11, 2026) — SEO + Case Studies
- **SEO**: Full meta tags in `index.html` — title, description, keywords, Open Graph (og:type=profile, og:title/desc/url/image with 1200×630 dims), Twitter summary_large_image, canonical, JSON-LD Person schema with knowsAbout array, sameAs LinkedIn/GitHub, alumniOf UAB.
- **OG image**: Custom-branded 1200×630 PNG at `/og-image.png` (262 KB) — rendered via `og.html` + headless Chrome.
- **Case study pages**: Route `/projects/:id` with sections — Hero (tagline, role, year, source), Metrics bar, Problem, Architecture (step-by-step flow with cyan dots), Key Decisions (D1–D4 with body), Results bullets, Lessons + What's Next (paired cards), Stack + Next-Project link (cycles last→first), Back to portfolio.
- **Project card dual CTAs**: Each card now exposes both "Read case study" (in-app link) and "GitHub" (external).
- **Smart navbar**: When on `/projects/:id`, nav links emit `/#anchor` so they navigate home and scroll.
- **Adaptive metrics grid**: 4-col when ≥4 metrics, 3-col when 3 metrics (qa project).
- **Testing:** 13/13 backend pytest + frontend e2e — 100%/100% pass on iteration 2.

## Files
- `/app/frontend/src/data/mock.js` — all content
- `/app/frontend/src/pages/Portfolio.jsx` — page composition
- `/app/frontend/src/components/{Navbar,Hero,About,Experience,Projects,TechStack,Certifications,Education,Contact,Footer}.jsx`
- `/app/backend/server.py` — API
- `/app/frontend/public/Meghashyam_Resume.pdf` — resume asset

## Backlog
**P1 (high impact)**
- Wire Resend (or SendGrid) so contact submissions email to `meghashyamadimallam311@gmail.com` in real time (currently stored only)
- SEO meta tags + OG image (LinkedIn/Twitter previews)
- Custom domain deploy → `meghashyamadimallam.com`

**P2 (polish)**
- Per-project case-study deep-link pages (`/projects/[id]`) with architecture diagrams
- Blog section for writeups (MDX)
- Lightweight visit analytics (Plausible / Umami)
- Add admin route to view contact submissions in-browser (currently only via `GET /api/contact`)
