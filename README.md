# Akshaysinh Rajput — Developer Portfolio

Official portfolio website of **Akshaysinh Kanaksinh Rajput** (commonly known as **Akshay Rajput**), a full-stack developer, AI systems engineer, and Unity/C# mobile game developer based in **Pali village, Unjha taluka, Mehsana district, Gujarat 384260, India** (distinct from Pali, Rajasthan). Co-founder of [Zoodlego](https://zoodlego.com/) and creator of [Any Code](https://github.com/ra901625072-boop/Any-Code).

Live site: **[https://www.portfolioakshay.in/](https://www.portfolioakshay.in/)**

![Akshaysinh Rajput — Full-Stack, AI & Unity Game Developer](public/assets/images/og-image.png)

## Flagship Systems (01–04)

| # | Project | Stack | Links |
|---|---|---|---|
| **01** | **ZoodleGo — Tap Arrows & Blast Shapes** | Unity, C#, Android, AdMob, Google UMP | [Studio](https://zoodlego.com/) · [Tap Arrows](https://play.google.com/store/apps/details?id=com.wisaxis.arrowpuzzle) · [Blast Shapes](https://play.google.com/store/apps/details?id=com.zoodlego.blockblast) |
| **02** | **JARVIS: 14 Agents** | Python 3.12, LiveKit WebRTC, ChromaDB, FastAPI, MCP | [GitHub](https://github.com/ra901625072-boop/Jarvis-Voice-Assistant) |
| **03** | **Any Code — Local-First AI Coding IDE** | TypeScript (99.6%), Electron, React, Monaco, SQLite, MCP | [GitHub](https://github.com/ra901625072-boop/Any-Code) |
| **04** | **FamDoc (Family Keepsake & Document Vault)** | Kotlin, Jetpack Compose, React 19, TypeScript, FastAPI, Supabase | [Live](https://famdoc-ten.vercel.app) · [GitHub](https://github.com/ra901625072-boop/FamDoc) |

## Additional Shipped Projects

| # | Project | Stack | Links |
|---|---|---|---|
| **05** | **JHS GLOBAL (B2B Export Portal)** | React 18, Node.js, Express, PostgreSQL 16 (3NF + JSONB), RAG AI | [Live](https://jhs-global.onrender.com) · [GitHub](https://github.com/ra901625072-boop/JHS-GLOBAL) |
| **06** | **WISAXIS AI Resume Maker & ATS Optimizer** | Python 3.12, Flask 3.1, OpenRouter AI, SQLAlchemy | [Live](https://resume-maker-five-bice.vercel.app) · [GitHub](https://github.com/ra901625072-boop/Resume-Maker) |
| **07** | **Pali CBDC Beneficiary Portal** | Node.js, Express, Vercel Serverless, JSON Store | [Live](https://pali-omega.vercel.app) · [GitHub](https://github.com/ra901625072-boop/pali) |
| **08** | **e-Grocery Mart** | Python, Flask 3.0, Flask-SQLAlchemy, ReportLab, Chart.js | [Live](https://glossary-mart.vercel.app) · [GitHub](https://github.com/ra901625072-boop/Glossary-Mart) |

## Stack & Technical Highlights

- **Frontend & Motion:** React 18, TypeScript, Vite 6, GSAP + ScrollTrigger, Lenis smooth scroll, Lucide icons, dual-mode `light-dark()` tokens with circular View Transitions API swap, lazy-loaded Three.js morphing particle field (`ParticleField`), zero-reflow `OrbRibbon` and `HeroNameWave` animations, native `<dialog>` Case Study drawer, and `⌘K` Command Palette.
- **Performance:** Code-split `three` & `ParticleField` chunks off the critical entry bundle, external FOUC-free `/theme-init.js` script, crisp `FAST_INTRO` preloader, WebP media, and full `prefers-reduced-motion` support.
- **SEO, AEO & GEO:** Pre-rendered content-equivalent static HTML inside `#root`, connected Schema.org `@graph` (`WebSite`, `ProfilePage`, `Person`, `Organization`, `VideoGame`, `SoftwareApplication`, `SoftwareSourceCode`, `WebApplication`, `ItemList`), `robots.txt` separating search vs. training crawlers, `sitemap.xml`, `index.md`, `llms.txt`, and `llms-full.txt`.
- **Security Headers:** Strict CSP (`script-src 'self'`), HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` in `vercel.json`.

## Repository Structure

```text
portfolio/
├── public/
│   ├── assets/
│   │   ├── docs/             # resume.html & resume.pdf
│   │   └── images/           # WebP visuals, portrait, official Zoodlego logo, favicons
│   ├── theme-init.js         # Strict-CSP color-scheme initializer (zero inline script)
│   ├── index.md              # Markdown summary for agentic discovery
│   ├── llms.txt              # Concise optional context for non-Google AI tools
│   ├── llms-full.txt         # Full structured dossier
│   ├── robots.txt            # Search, AI citability & training policies
│   └── sitemap.xml           # XML sitemap with image entries
├── src/
│   ├── components/           # Header, Hero, MetricsAndWork, FamDocVaultCard, ParticleField, etc.
│   ├── data/portfolio.ts     # Single typed source of truth for profile & projects
│   ├── hooks/                # useTheme, useDialogAnimation
│   ├── lib/                  # particleShapes, scrollState, motionMath, tilt3d
│   ├── styles/main.css       # Design tokens, glass surfaces, layout & motion rules
│   ├── App.tsx
│   └── main.tsx
├── index.html                # SEO/AEO/GEO meta, @graph JSON-LD & pre-rendered fallback HTML
├── tsconfig.json
├── vite.config.ts
└── vercel.json
```

## Local Development

```bash
git clone https://github.com/ra901625072-boop/Portfolio.git
cd Portfolio
npm install
npm run dev      # Start Vite dev server
npm run build    # Type-check (tsc --noEmit) & build into dist/
npm run preview  # Preview dist/ locally
```

## Contact

- **Portfolio**: [https://www.portfolioakshay.in/](https://www.portfolioakshay.in/)
- **Email**: [rajput.akshay.dev@gmail.com](mailto:rajput.akshay.dev@gmail.com)
- **Phone / WhatsApp**: [+91 9313840278](https://wa.me/919313840278)
- **LinkedIn**: [akshaysinh-rajput-170857451](https://www.linkedin.com/in/akshaysinh-rajput-170857451/)
- **GitHub**: [@ra901625072-boop](https://github.com/ra901625072-boop)
- **Instagram**: [@akshaysinh_rajput_01](https://www.instagram.com/akshaysinh_rajput_01/)
