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

### Iteration 3 (May 11, 2026) — Visual Redesign + Content Corrections
- **Colorful glassmorphism redesign**: Deep navy (#07061A) backdrop with animated mesh-gradient blobs (violet/cyan/pink/indigo) drifting via CSS keyframes. Glassmorphism cards with gradient borders, gradient text headings (aurora gradient: violet → indigo → cyan → fuchsia), glowing CTA buttons, soft neon glow shadows.
- **Per-card accent system**: New `accentTokens` map (violet/cyan/pink/indigo) in `mock.js`. Each experience, project, tech-stack category, certification, and education card gets a coherent color theme — text, gradient ring, blob, chip, and glow tokens.
- **New `AnimatedBackground` component**: Fixed-position layer of 5 colorful blurred blobs + grid overlay + noise texture. Rendered behind Portfolio + ProjectDetail.
- **Content fixes**:
  - Experience #1 company is now `Current` (was "Independent / Contract"). Description matches user copy verbatim.
  - About paragraph #5 now reads "Graduated with a Master's in Data Science from UAB in May 2026" (was "currently pursuing").
  - Education is now an array of two entries — UAB MS (GPA 4.0, Graduated) + BV Raju Institute B.Tech CSE+Business Systems (Graduated). Both render as side-by-side glassmorphism cards.
- **New project + case study**: `Ensemble Anomaly Detection for Healthcare Cybersecurity` at `/projects/healthcare-cyber` with full case study (problem, architecture, decisions, results, lessons, what's next). Links to https://github.com/Meghashyam-adimallam/ML_HealthCare_CyberSecurity_Project.
- **OG image refreshed** to match the new colorful aesthetic.
- **Testing**: 13/13 backend pytest + full frontend e2e — 100%/100% pass. All testids preserved; new ones for the additional project + 2-entry education.

### Iteration 4 (May 11, 2026) — Final Palette + Content Polish
- **Palette rebalanced** away from purple-dominant: new accent palette is **cyan / teal / sky / coral / amber / pink**. Aurora gradient now flows `#22D3EE → #2DD4BF → #FB923C → #F472B6`. Animated background blobs use cyan/teal/rose/amber/sky/pink. Body bg `#060818`. Buttons + scrollbar + selection all rethemed.
- **Hero badges (×3)**: `Available for AI/ML Engineering Roles` + `Open to Remote & Relocation` (animated emerald dot) + `3+ years experience` — distinct testids.
- **Hero copy**: intro now reads "AI/ML Engineer with 3+ years of experience…"
- **About paragraph 0**: leads with "3+ years of experience"
- **Certifications replaced (4 new, all 2025)**: AWS CCP (Credly link), IBM Generative AI Professional (Coursera link), IBM Data Science Professional (Coursera link), Deep Learning Specialization (Packt — no link, "Course certificate" label). Each card now has a `View Credential ↗` button.
- **Tech Stack expanded to 6 categories**: AI / LLM Systems · Machine Learning · **Data Science & Analytics** (NEW — NumPy, Pandas, Matplotlib, Scikit-Learn, Power BI, Tableau) · Backend & Deployment · Data & Infrastructure · Tooling & Collaboration. New `BarChart3` and `Wrench` Lucide icons for the new categories.
- **OG image refreshed** to the new cyan/teal/coral palette.
- **Testing**: 13/13 backend pytest + full frontend e2e — **100%/100% pass**. All testids verified, credential URLs exact-match.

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
