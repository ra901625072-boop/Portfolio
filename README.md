# Akshaysinh Rajput — Developer Portfolio

Official portfolio website of **Akshaysinh Kanaksinh Rajput** (commonly known as **Akshay Rajput**), a full-stack web designer, software developer, AI systems engineer, and Unity/C# game developer based in **Pali village, Unjha taluka, Mehsana district, Gujarat 384260, India** (distinct from Pali, Rajasthan). Co-founder of [Zoodlego](https://www.zoodlego.com/) and creator of [Any Code](https://github.com/ra901625072-boop/Any-Code).

Live site: **[https://www.portfolioakshay.in/](https://www.portfolioakshay.in/)**

![Akshaysinh Rajput — Full-Stack, Web, AI & Unity Game Developer](public/assets/images/og-image.png)

## Featured Projects

| Project | Stack | Links |
|---|---|---|
| **Any Code — Local-First AI Coding IDE** | TypeScript, Electron, React, Monaco, SQLite, MCP | [GitHub](https://github.com/ra901625072-boop/Any-Code) |
| **JARVIS 14-Agent Voice Assistant** | Python, LiveKit WebRTC, ChromaDB, FastAPI | [GitHub](https://github.com/ra901625072-boop/Jarvis-Voice-Assistant) |
| **Zoodlego — Tap Arrows & Blast Shapes** | Unity, C#, Android, AdMob, Google UMP | [Studio](https://www.zoodlego.com/) |
| **JHS GLOBAL (B2B Export Portal)** | React 18, Node.js, Express, PostgreSQL 16, RAG | [Live](https://jhs-global.onrender.com) · [GitHub](https://github.com/ra901625072-boop/JHS-GLOBAL) |
| **FamDoc** | Kotlin, Jetpack Compose, FastAPI, Google Drive API | [Live](https://famdoc-ten.vercel.app) · [GitHub](https://github.com/ra901625072-boop/FamDoc) |
| **WISAXIS AI Resume Maker & ATS Optimizer** | Python, Flask, OpenRouter AI, SQLAlchemy | [Live](https://resume-maker-five-bice.vercel.app) · [GitHub](https://github.com/ra901625072-boop/Resume-Maker) |
| **Pali CBDC Beneficiary Portal** | Node.js, Express, Vercel Serverless | [Live](https://pali-omega.vercel.app) · [GitHub](https://github.com/ra901625072-boop/pali) |
| **e-Grocery Mart** | Python, Flask, SQLAlchemy, SQLite, Chart.js | [Live](https://glossary-mart.onrender.com) · [GitHub](https://github.com/ra901625072-boop/Glossary-Mart) |

## Design & Technical Highlights

- **Swiss Editorial Design System**: Matte warm carbon dark theme (`#0e0e0d`) and archival paper light theme (`#f5f3ee`), `Archivo` / `IBM Plex Sans` / `IBM Plex Mono` typography, `1px` hairline layout grids, and WCAG AA+ verified contrast across both themes.
- **Static-First SEO, AEO & GEO**: All primary content, project entries, credentials, and FAQ answers are rendered directly in initial HTML (`index.html`), paired with a connected Schema.org `@graph` (`WebSite`, `ProfilePage`, `Person`, `Organization`, `SoftwareApplication`, `VideoGame`, `SoftwareSourceCode`, `WebApplication`, `ItemList`), `robots.txt` with explicit search vs. training crawler policies, `sitemap.xml`, `llms.txt`, `llms-full.txt`, and `index.md`.
- **Accessibility & Performance**: Roving `tabindex` keyboard tabs, `Escape`-dismissible modal/drawer with focus restoration, `aria-describedby`/`aria-invalid` inline validation, `prefers-reduced-motion` support, and lightweight Vite production output (`dist/assets/index.css` ~36 kB / ~7 kB gzipped).
- **Security Headers**: Strict CSP, HSTS (`max-age=63072000; includeSubDomains`), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` configured in `vercel.json`.

## Repository Structure

```text
portfolio/
├── assets/
│   ├── css/
│   │   ├── main.css              # Design tokens, typography, buttons, reduced-motion rules
│   │   └── sections.css          # Editorial section layouts, matrices, modal, drawer, forms
│   └── js/
│       ├── data/
│       │   └── projects-data.js  # Project case studies & milestones data
│       ├── modules/
│       │   ├── animations.js     # Subtle GSAP scroll reveals & counters
│       │   └── projects.js       # Editorial project grid, filters, accessible modal
│       └── app.js                # Navigation, theme toggle, tabs, form validation, Lenis
├── public/
│   ├── assets/                   # Optimized images (.webp + fallbacks) & resume HTML/PDF
│   ├── index.md                  # Markdown summary for agentic discovery
│   ├── llms.txt                  # Concise summary (optional non-Google AI context)
│   ├── llms-full.txt             # Full structured dossier (optional non-Google AI context)
│   ├── robots.txt                # Search, AI search citability & training policies
│   └── sitemap.xml               # XML sitemap for canonical URL
├── index.html                    # Semantic HTML5 entry & JSON-LD @graph
├── vercel.json                   # Security headers & MIME rules
└── vite.config.js                # Vite build configuration
```

## Local Development

```bash
git clone https://github.com/ra901625072-boop/Portfolio.git
cd Portfolio
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle into dist/
npm run preview  # Preview dist/ locally
```

## Contact

- **Portfolio**: [https://www.portfolioakshay.in/](https://www.portfolioakshay.in/)
- **Email**: [rajput.akshay.dev@gmail.com](mailto:rajput.akshay.dev@gmail.com)
- **Phone / WhatsApp**: [+91 9313840278](https://wa.me/919313840278)
- **LinkedIn**: [akshaysinh-rajput-170857451](https://www.linkedin.com/in/akshaysinh-rajput-170857451/)
- **GitHub**: [@ra901625072-boop](https://github.com/ra901625072-boop)
- **Instagram**: [@akshaysinh_rajput_01](https://www.instagram.com/akshaysinh_rajput_01/)
