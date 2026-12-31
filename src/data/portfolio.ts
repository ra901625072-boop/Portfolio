export type ProjectCategory = 'all' | 'python-ai' | 'full-stack' | 'game-mobile' | 'frontend';

export interface ProjectItem {
  id: number;
  title: string;
  shortTitle: string;
  slug: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  tags: string[];
  image: string | null;
  aspect: string;
  featured: boolean;
  chapter?: string;
  accentKey: 'fullstack' | 'ai' | 'game' | 'craft';
  client: string;
  date: string;
  role: string;
  demoUrl: string | null;
  githubUrl: string | null;
  summary: string;
  highlightStat: string;
  keyFeatures: string[];
  problemSolved: string;
  deliverables: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  employmentType: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  abbreviation: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  score: string;
  highlights: string;
}

export interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  date?: string;
  description: string;
  category: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  tagline: string;
  accentKey: 'ai' | 'game' | 'fullstack';
  features: string[];
}

export interface SkillGroup {
  label: string;
  description: string;
  items: { name: string; note: string }[];
}

export const PROFILE = {
  fullName: 'Akshaysinh Kanaksinh Rajput',
  displayName: 'Akshaysinh Rajput',
  shortName: 'Akshay',
  monogram: 'AR',
  tagline: 'Building with Logic, Designing Beyond Limits',
  roleHeadline: 'Full-Stack, AI Systems & Unity Game Developer',
  availability: 'Open for Freelance & Full-Time Roles',
  locationShort: 'Pali, Mehsana, IN',
  locationFull: 'Pali, Unjha, Mehsana, Gujarat - 384260, India',
  coordinates: '23.81°N · 72.41°E',
  mapsUrl: 'https://maps.google.com/?q=Pali,+Unjha,+Mehsana,+Gujarat+-+384260',
  bio: 'Full-stack engineer, AI tool builder, and Unity/C# mobile game developer pursuing Master of Computer Applications (MCA) at Gokul Global University. Co-founder of Zoodlego (Tap Arrows and Blast Shapes) and creator of Any Code, an MIT-licensed local-first AI coding IDE built with TypeScript, Electron, and React.',
  about:
    'I build full-stack web platforms (React 18, Node.js/Express, TypeScript, FastAPI, Flask), hybrid 3NF + JSONB PostgreSQL databases, open-source AI coding tools (Any Code), Unity/C# Android puzzle games, native Android apps with Kotlin and Jetpack Compose, and real-time 14-agent AI systems using LiveKit WebRTC and ChromaDB vector memory.',
  portraitWebp: '/assets/images/akshaysinh-rajput-portrait.webp',
  portraitJpg: '/assets/images/akshaysinh-rajput-portrait.jpg',
  resumeUrl: '/assets/docs/resume.pdf',
  contact: {
    email: 'rajput.akshay.dev@gmail.com',
    phone: '+91 93138 40278',
    whatsappUrl: 'https://wa.me/919313840278',
    portfolioUrl: 'https://www.portfolioakshay.in/',
  },
  socials: [
    { label: 'GitHub', handle: '@ra901625072-boop', url: 'https://github.com/ra901625072-boop' },
    {
      label: 'LinkedIn',
      handle: 'Akshaysinh Rajput',
      url: 'https://www.linkedin.com/in/akshaysinh-rajput-170857451/',
    },
    {
      label: 'Zoodlego',
      handle: 'zoodlego.com',
      url: 'https://zoodlego.com/',
    },
    {
      label: 'Instagram',
      handle: '@akshaysinh_rajput_01',
      url: 'https://www.instagram.com/akshaysinh_rajput_01/',
    },
    {
      label: 'WhatsApp',
      handle: '+91 93138 40278',
      url: 'https://wa.me/919313840278',
    },
  ],
  languages: [
    { name: 'Gujarati', level: 'Native' },
    { name: 'Hindi', level: 'Fluent' },
    { name: 'English', level: 'Professional Working' },
  ],
  interests: [
    'Open Source Software Development',
    'Unity Mobile Game Dev & Puzzle Mechanics',
    'Native Android & Jetpack Compose',
    'Agentic AI Swarms & Tool Execution',
    'UI/UX Design & Motion Systems',
    'Distributed Storage & DB Scalability',
  ],
} as const;

export const KEY_METRICS = [
  { value: '8+', label: 'Shipped & Open-Source Systems', meta: '9 listed incl. portfolio' },
  { value: '14', label: 'Public GitHub Repositories', meta: 'ra901625072-boop' },
  { value: '630', label: 'Annual GitHub Contributions', meta: '665 public repo commits' },
  { value: '24', label: 'Verified Core Technologies', meta: 'Web, AI, Mobile, Game' },
  { value: '14', label: 'Agents in JARVIS Swarm', meta: 'LiveKit + ChromaDB' },
  { value: '270', label: 'Pali CBDC Beneficiaries', meta: 'Verified live on Vercel' },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 2,
    title: 'ZoodleGo — Tap Arrows & Blast Shapes',
    shortTitle: 'ZoodleGo',
    slug: 'zoodlego-puzzle-games',
    category: 'game-mobile',
    categoryLabel: 'Game & Mobile',
    tags: ['Unity', 'C#', 'Android', 'Google AdMob', 'Google Play Console', 'Google UMP'],
    image: '/assets/images/zoodlego-logo-card.png',
    aspect: '1200 / 630',
    featured: true,
    chapter: '01',
    accentKey: 'game',
    client: 'Zoodlego (Co-Founded Studio)',
    date: 'Nov 2026 – Present',
    role: 'Co-Founder & Unity Game Developer',
    demoUrl: 'https://zoodlego.com/',
    githubUrl: null,
    summary:
      'Touch-first Android puzzle games built in Unity and C# and published live on Google Play at Zoodlego (founded Nov 4, 2026; Wyoming, USA): Tap Arrows and Blast Shapes inside a studio portfolio of 4 live games and 1 in development.',
    highlightStat: '4 studio games live · AdMob + UMP',
    keyFeatures: [
      'Zoodlego: Tap Arrows (com.wisaxis.arrowpuzzle, live on Google Play): 100 handcrafted directional path puzzles, local save integrity checks, and In-App Review',
      'Blast Shapes: ZoodleGo (com.zoodlego.blockblast, live on Google Play): 10×10 block puzzle with 100 levels, Endless mode, smart hints, combos, unlockable skins, and Unity PlayerPrefs persistence',
      'Monetization & Compliance: Google AdMob (banner, native, app-open, rewarded, rewarded interstitial) and Google UMP consent for GDPR/CCPA/COPPA/Data Safety',
    ],
    problemSolved:
      'Delivers responsive, offline-capable touch-first puzzle gameplay with compliant AdMob monetization live on Google Play.',
    deliverables: [
      'Zoodlego: Tap Arrows live on Google Play',
      'Blast Shapes: ZoodleGo live on Google Play',
      'Privacy policy and Play Data Safety compliance across studio lineup',
    ],
  },
  {
    id: 1,
    title: 'JARVIS Voice Assistant (14-Agent Swarm)',
    shortTitle: 'JARVIS: 14 Agents',
    slug: 'jarvis-voice-assistant',
    category: 'python-ai',
    categoryLabel: 'AI & Python',
    tags: ['Python 3.12', 'FastAPI', 'LiveKit WebRTC', 'ChromaDB', 'SQLite', 'Google GenAI', 'MCP'],
    image: '/assets/images/multi-agent-automation.webp',
    aspect: '1000 / 670',
    featured: true,
    chapter: '02',
    accentKey: 'ai',
    client: 'Personal Project / Open Source',
    date: 'Jun – Sep 2026',
    role: 'Lead AI Systems Architect',
    demoUrl: 'https://github.com/ra901625072-boop/Jarvis-Voice-Assistant',
    githubUrl: 'https://github.com/ra901625072-boop/Jarvis-Voice-Assistant',
    summary:
      'Real-time, voice-first AI assistant (91.3% Python, 18 commits) coordinating 14 specialized agents over LiveKit WebRTC audio streaming with a two-speed learning loop backed by SQLite and ChromaDB vector memory.',
    highlightStat: '91.3% Python · LiveKit + ChromaDB',
    keyFeatures: [
      '14 specialized domain agents (Supervisor, Coordinator, Planning, Execution, Verification, Recovery, Memory, Browser, Coding, Debugging, Integration, Vision, Interaction, Language)',
      'Bi-directional WebRTC audio streaming through LiveKit (livekit-agents) with Google GenAI',
      'Two-speed learning loop: Fast loop (instant EMA capability scoring) + Nightly slow loop (ChromaDB memory consolidation & stale rule purging)',
      'Self-healing recovery agent diagnosing code and system errors with automated verification',
      'Model Context Protocol (MCP) tool integration',
    ],
    problemSolved:
      'Standard conversational LLM assistants suffer from sluggish HTTP audio polling, inability to reliably orchestrate multi-step tool workflows, and loss of behavioral memory across sessions.',
    deliverables: [
      'Multi-agent asynchronous event bus architecture in Python',
      'Low-latency real-time voice pipeline using LiveKit and Google GenAI',
      'Persistent semantic memory indexing with ChromaDB and smoke/E2E test scripts',
    ],
  },
  {
    id: 8,
    title: 'Any Code — Local-First AI Coding IDE',
    shortTitle: 'Any Code',
    slug: 'any-code',
    category: 'python-ai',
    categoryLabel: 'AI & Systems',
    tags: ['TypeScript', 'Electron', 'React', 'Monaco Editor', 'SQLite', 'MCP'],
    image: '/assets/images/any-code.webp',
    aspect: '1344 / 756',
    featured: true,
    chapter: '03',
    accentKey: 'ai',
    client: 'Open Source (MIT License)',
    date: 'Dec 2026',
    role: 'Creator & Systems Engineer',
    demoUrl: 'https://github.com/ra901625072-boop/Any-Code',
    githubUrl: 'https://github.com/ra901625072-boop/Any-Code',
    summary:
      'MIT-licensed local-first desktop AI coding IDE and agent uniting 18+ local and cloud model presets across 3 protocol adapters, a 9-preset MCP Hub, and Git-ref undo checkpoints with zero telemetry.',
    highlightStat: '99.6% TypeScript · 67 commits · v1.0.0',
    keyFeatures: [
      '4-layer isolated pnpm TypeScript monorepo (99.6% TypeScript, 67 commits, v1.0.0 codebase) keeping @anycode/agent-core free of Electron/React/DOM imports',
      '18+ local/cloud provider presets (Ollama, LM Studio, vLLM, OpenAI, Anthropic, Gemini, OpenRouter, Groq, DeepSeek) via 3 protocol adapters with failover',
      '9-preset MCP Hub plus custom stdio/HTTP/SSE, OS keychain secret injection, and AGENTS.md / SKILL.md / hooks.json support',
      'Hardened Electron shell, 12-rule command blocklist, 700+ fuzz-tested path-guard cases, 4 permission modes, and hidden Git-ref undo checkpoints',
    ],
    problemSolved:
      'Gives developers a private, multi-provider desktop AI coding IDE with strict local safety boundaries and 1-click rollback instead of single-vendor lock-in.',
    deliverables: [
      'MIT-licensed v1.0.0 codebase with CI checks and Windows, macOS, and Linux packaging scripts',
      'Monaco Editor, diff review, xterm.js terminal, and loopback-only Live Preview',
      '9 built-in tools, WAL-mode SQLite storage, and zero telemetry',
    ],
  },
  {
    id: 4,
    title: 'FamDoc (Family Keepsake & Document Vault)',
    shortTitle: 'FamDoc',
    slug: 'famdoc',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    tags: ['Kotlin', 'Jetpack Compose', 'React 19', 'TypeScript', 'FastAPI', 'Supabase', 'Google Drive API'],
    image: '/assets/images/famdoc.webp',
    aspect: '1000 / 475',
    featured: true,
    chapter: '04',
    accentKey: 'fullstack',
    client: 'Family & Community Solution',
    date: 'Jun – Nov 2026',
    role: 'Full-Stack & Mobile Developer',
    demoUrl: 'https://famdoc-ten.vercel.app',
    githubUrl: 'https://github.com/ra901625072-boop/FamDoc',
    summary:
      'Cross-platform family document platform (204 commits) combining a native Kotlin/Jetpack Compose Android app, React 19 + TypeScript web SPA, FastAPI backend on Railway, Supabase PostgreSQL, and multi-account Google Drive pooling.',
    highlightStat: '204 commits · Kotlin + React 19 + FastAPI',
    keyFeatures: [
      'Multi-Account Storage Pooling Engine: Aggregates multiple Google Drive quotas into a single unified virtual vault',
      'Dual-Tier Resilient Storage Pipeline: Direct streaming to cloud with automatic failover to local encrypted disk and background sync queue',
      'Native Android Application: Kotlin, Jetpack Compose, Material Design 3, Coroutines, and biometric unlock',
      'Modern Web SPA: React 19, TypeScript, Vite 6, TanStack Query v5, Zustand, Motion, Zod, and IndexedDB upload queue hosted on Vercel',
      'Security & Encryption: Fernet AES symmetric encryption, single-session JWT with unique jti claims, and role-based access control',
    ],
    problemSolved:
      'Families struggle with fragmented cloud subscriptions, privacy risks on unencrypted drives, and lack of multi-account pooling for high-volume record preservation.',
    deliverables: [
      'Native Android APK build pipeline with biometric protection and offline caching',
      'React 19 + TypeScript web SPA deployed on Vercel',
      'FastAPI pooling backend deployed via Docker on Railway with Supabase PostgreSQL',
    ],
  },
  {
    id: 3,
    title: 'JHS GLOBAL (B2B Export & RAG AI Portal)',
    shortTitle: 'JHS GLOBAL',
    slug: 'jhs-global',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    tags: ['React 18', 'Node.js', 'Express', 'PostgreSQL 16', 'Sequelize', 'Zod', 'RAG AI', 'Playwright', 'Vitest', 'k6'],
    image: '/assets/images/jhs-global.webp',
    aspect: '1000 / 800',
    featured: false,
    accentKey: 'fullstack',
    client: 'JHS Global (B2B Agro & Specialty Export)',
    date: 'Oct – Dec 2026',
    role: 'Full-Stack Systems Architect',
    demoUrl: 'https://jhs-global.onrender.com',
    githubUrl: 'https://github.com/ra901625072-boop/JHS-GLOBAL',
    summary:
      'Full-stack React 18, Node.js/Express, and PostgreSQL 16 B2B export monorepo (106 commits) using hybrid 3NF + JSONB schemas, serving 104 live products across 10 categories with HS-code search, quote basket, and an AI trade assistant.',
    highlightStat: '106 commits · 104 live SKUs · k6 verified',
    keyFeatures: [
      'Hybrid 3NF + JSONB PostgreSQL 16 schema powering 104 live products across 10 categories',
      'Multi-page buyer catalogue, HS-code search, Quote Basket, 5-field inquiry workflow, and server-side RAG Trade Assistant with 0–100 lead scoring',
      'Automated Vitest suites (57 tests + 40 AI eval cases per repo docs), Playwright E2E checks, Axe-core WCAG AA audits, k6, and autocannon load tests',
    ],
    problemSolved:
      'Eliminates manual export RFQ coordination bottlenecks while grounding buyer inquiries in verified product lab specifications without leaking server secrets.',
    deliverables: [
      'Full-stack React 18 + Node.js/Express + PostgreSQL 16 monorepo (106 commits)',
      'Server-side RAG buyer assistant and staff admin lead triage suite',
      'Automated Vitest, Playwright E2E, Axe-core, k6, and autocannon verification suite',
    ],
  },
  {
    id: 5,
    title: 'WISAXIS AI Resume Maker & ATS Optimizer',
    shortTitle: 'AI Resume Maker',
    slug: 'resume-maker',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    tags: ['Python 3.12', 'Flask 3.1', 'OpenRouter AI', 'SQLAlchemy', 'pdfplumber', 'python-docx'],
    image: '/assets/images/resume-maker.webp',
    aspect: '1000 / 471',
    featured: false,
    accentKey: 'ai',
    client: 'SaaS Project / Wixasis Internship Initiative',
    date: 'May – Sep 2026',
    role: 'Full-Stack & AI Engineer',
    demoUrl: 'https://resume-maker-five-bice.vercel.app',
    githubUrl: 'https://github.com/ra901625072-boop/Resume-Maker',
    summary:
      'Full-stack Flask 3.1 AI SaaS platform (38 commits) with multi-tier OpenRouter LLM fallback routing, CAR framework bullet generator, career coach chat, PDF/DOCX extraction, and real-time ATS keyword scoring.',
    highlightStat: '38 commits · 20 version diffs · Vercel live',
    keyFeatures: [
      'Multi-tier OpenRouter fallback routing (openrouter/free, vision models including Gemma 4 & Nemotron VL, secondary reasoning, and emergency chain)',
      'CAR Framework Generator: Converts raw job tasks into quantifiable Challenge -> Action -> Result bullets',
      'Real-Time ATS Scorecard: Evaluates resume content against algorithmic ATS checks with 0–100 scores and keyword gap analysis',
      'Multi-Turn AI Career Coach Chatbot with sliding context window and per-user token auditing',
      'Document Parsing: Ingests existing PDF/DOCX resumes into structured JSON with pdfplumber and python-docx',
      'Resume Version Snapshot Engine saving up to 20 version diffs and vector-clean @media print PDF export',
    ],
    problemSolved:
      'Job seekers frequently fail automated Applicant Tracking System filters due to lack of keyword alignment, vague achievement descriptions, and malformed PDF exports.',
    deliverables: [
      'Full-stack Flask 3.1 web application deployed live on Vercel',
      'OpenRouter AI multi-tier fallback gateway with CSRF and rate limiting',
      'Vector-clean printable ATS PDF templates',
    ],
  },
  {
    id: 6,
    title: 'Pali CBDC Ration & Beneficiary Portal',
    shortTitle: 'Pali CBDC Portal',
    slug: 'pali-cbdc-portal',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    tags: ['Node.js', 'Express', 'JWT', 'bcryptjs', 'JSON Store', 'Vercel Serverless'],
    image: '/assets/images/cbdc-pali.webp',
    aspect: '1000 / 476',
    featured: false,
    accentKey: 'fullstack',
    client: 'Panchayat Office (Pali Village Administration)',
    date: 'Jul – Sep 2026',
    role: 'Full-Stack Freelance Developer',
    demoUrl: 'https://pali-omega.vercel.app',
    githubUrl: 'https://github.com/ra901625072-boop/pali',
    summary:
      'Localized Node.js/Express serverless civic portal (64 commits) built for Pali village Panchayat to coordinate CBDC beneficiary registrations for 270 residents using zero-DB JSON storage.',
    highlightStat: '64 commits · 270 verified residents',
    keyFeatures: [
      'Public Search Portal allowing residents to verify CBDC enrollment status instantly',
      'Talati Admin Dashboard with JWT authentication, bcryptjs password hashing, and tamper-evident audit logging',
      'Structured JSON data persistence (data/*.json) requiring zero external database dependencies',
      'Date-filtered reporting and compliance export generation',
      'Lightweight optimization for rural cellular bandwidth',
    ],
    problemSolved:
      'Village administrators (Talatis) struggled to manage CBDC registrations with paper sheets and spreadsheets, causing duplicate entries, data loss, and delays in government reporting.',
    deliverables: [
      'Production portal deployed on Vercel serving 270 verified village beneficiaries',
      'Lightweight search lookup optimized for slow networks',
      'Secure Talati administrative management console',
    ],
  },
  {
    id: 7,
    title: 'e-Grocery Mart (Inventory ERP & Storefront)',
    shortTitle: 'e-Grocery Mart',
    slug: 'glossary-mart',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    tags: ['Python', 'Flask 3.0', 'Flask-SQLAlchemy', 'SQLite', 'ReportLab', 'Chart.js'],
    image: '/assets/images/e-grossary.webp',
    aspect: '1000 / 478',
    featured: false,
    accentKey: 'game',
    client: 'Retail Wholesale Merchant Client',
    date: 'May – Sep 2026',
    role: 'Full-Stack Freelance Developer',
    demoUrl: 'https://glossary-mart.vercel.app',
    githubUrl: 'https://github.com/ra901625072-boop/Glossary-Mart',
    summary:
      'Dual-portal Flask 3.0 inventory ERP and customer-facing storefront (38 commits) with SQLAlchemy transaction safety, POS billing with ReportLab PDF invoices, Chart.js sales analytics, and 89 passing tests per repository docs.',
    highlightStat: '38 commits · 89 tests · Vercel live',
    keyFeatures: [
      'Dual-Portal Architecture: Customer-facing dynamic catalog/cart and manager-facing inventory ERP',
      'Database Transaction Validation: SQLAlchemy session checks verifying stock availability before decrementing inventory',
      'POS Billing & ReportLab PDF Invoices with CSV/PDF date-filtered transaction exports',
      'Real-Time Sales Visualizer: Interactive Chart.js charts breaking down 1-day, 7-day, and 30-day revenue and profit trends',
      '89 passing Pytest tests documented in repository',
    ],
    problemSolved:
      'Wholesale grocery merchant suffered inaccurate ledger counts and manual paper tracking across inventory and orders.',
    deliverables: [
      'Full-stack dual portal deployed live on Vercel',
      'Automated low-stock alerts and ReportLab POS invoice generator',
      'Interactive Chart.js financial reporting graphs',
    ],
  },
  {
    id: 9,
    title: 'Personal Developer Portfolio Architecture',
    shortTitle: 'Portfolio System',
    slug: 'developer-portfolio',
    category: 'frontend',
    categoryLabel: 'Frontend',
    tags: ['React 18', 'TypeScript', 'Vite', 'GSAP', 'Lenis', 'View Transitions API', 'Modern CSS'],
    image: null,
    aspect: '16 / 10',
    featured: false,
    accentKey: 'craft',
    client: 'Personal Portfolio',
    date: '2026',
    role: 'Creator & Frontend Architect',
    demoUrl: 'https://www.portfolioakshay.in/',
    githubUrl: 'https://github.com/ra901625072-boop/Portfolio',
    summary:
      'High-performance editorial portfolio combining dual-theme light-dark() tokens, View Transitions API circular toggle, native <dialog> case-study drawers, Ctrl/Cmd+K command palette, GSAP/Lenis scroll sync, and a lightweight Canvas2D blueprint field.',
    highlightStat: 'Zero Three.js · AA contrast verified',
    keyFeatures: [
      'Dual-theme system built on CSS light-dark() and <meta name="color-scheme"> with circular View Transitions API swap and FOUC prevention',
      'Native <dialog closedby="any"> Case Study drawer and Ctrl/Cmd+K quick-jump command palette with Safari & Firefox transition fallbacks',
      'Interactive Hero Discipline Lens shifting global accent, Canvas2D blueprint field, and recommended project highlights',
      'Lenis smooth scroll synced to gsap.ticker with hidden-tab pause and full prefers-reduced-motion bypass',
    ],
    problemSolved:
      'Presents engineering systems, AI architectures, and shipped games with clear hierarchy, rapid recruiter scanability, and strong Core Web Vitals.',
    deliverables: [
      'Production-ready Vite + React + TypeScript portfolio bundle',
      'SEO/AEO/GEO metadata, JSON-LD graph, sitemap, robots.txt, and llms.txt',
      'Direct downloadable vector-clean resume PDF',
    ],
  },
];

export const FILTER_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'python-ai', label: 'AI & Systems' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'game-mobile', label: 'Game & Mobile' },
  { id: 'frontend', label: 'Frontend' },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Backend & AI Swarms',
    tagline: 'High-throughput server architectures, 14-agent swarms, and RAG vector memory pipelines.',
    accentKey: 'ai',
    features: [
      'FastAPI, Flask & Node.js REST Microservices',
      '14-Agent Autonomous Swarms & LiveKit WebRTC',
      'ChromaDB, RAG & Vector Memory Caching',
    ],
  },
  {
    index: '02',
    title: 'Full-Stack, Mobile & Games',
    tagline: 'React/TypeScript web apps, Unity/C# mobile puzzle games, and native Android apps.',
    accentKey: 'game',
    features: [
      'React, TypeScript & Modern CSS Web Interfaces',
      'Unity & C# Mobile Puzzle Games (AdMob + UMP)',
      'Native Android Development (Kotlin & Jetpack Compose)',
    ],
  },
  {
    index: '03',
    title: 'Cloud & Storage Systems',
    tagline: 'Hybrid 3NF + JSONB relational schemas, multi-tenant storage pooling, and CI/CD pipelines.',
    accentKey: 'fullstack',
    features: [
      'PostgreSQL (3NF + JSONB) & SQLite with SQLAlchemy / Sequelize',
      'Google Drive Multi-Account Quota Pooling',
      'Docker, Playwright E2E, Vercel & Render Deployments',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    description: 'Typed systems, backend automation, mobile & gameplay logic.',
    items: [
      { name: 'Python', note: 'Primary · AI & APIs' },
      { name: 'TypeScript', note: 'Monorepos & UI' },
      { name: 'C#', note: 'Unity gameplay' },
      { name: 'Kotlin', note: 'Native Android' },
      { name: 'JavaScript', note: 'ES6+ & Web' },
      { name: 'SQL', note: 'Schemas & ACID' },
      { name: 'HTML5 & CSS3', note: 'Semantic & motion' },
    ],
  },
  {
    label: 'Frameworks & Engines',
    description: 'Web services, declarative mobile UIs, and touch-first game engines.',
    items: [
      { name: 'FastAPI', note: 'Async REST' },
      { name: 'Flask', note: 'Blueprints & Jinja2' },
      { name: 'React', note: 'Hooks & SPAs' },
      { name: 'Node.js & Express', note: 'B2B APIs & Zod' },
      { name: 'Unity', note: 'Android games' },
      { name: 'Jetpack Compose', note: 'Material 3' },
      { name: 'Android SDK', note: 'Coroutines & Retrofit' },
    ],
  },
  {
    label: 'AI, Realtime & Data',
    description: 'Vector retrieval, streaming audio, hybrid relational & pooled cloud vaults.',
    items: [
      { name: 'PostgreSQL', note: '3NF + JSONB' },
      { name: 'SQLite', note: 'WAL cache' },
      { name: 'ChromaDB', note: 'Vector memory' },
      { name: 'LiveKit WebRTC', note: 'Voice streaming' },
      { name: 'Multi-Agent Swarms', note: '14-agent bus' },
      { name: 'LLM Gateways', note: 'Gemini · OpenRouter' },
      { name: 'Drive Pooling', note: 'OAuth2 vault' },
    ],
  },
  {
    label: 'Cloud & Tooling',
    description: 'Shipping reproducible containers, automated checks, and live analytics.',
    items: [
      { name: 'Git & GitHub', note: 'CI/CD workflows' },
      { name: 'Docker', note: 'Containers' },
      { name: 'Supabase', note: 'Managed Postgres' },
      { name: 'Vercel', note: 'Edge hosting' },
      { name: 'Render', note: 'Web services' },
      { name: 'Vite', note: 'Bundling & HMR' },
      { name: 'Android Studio', note: 'Gradle & profiling' },
      { name: 'Chart.js', note: 'Analytics viz' },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Co-Founder & Unity Game Developer',
    company: 'Zoodlego',
    employmentType: 'Co-Founder / Studio',
    period: 'Nov 2026 – Present',
    location: 'Wyoming, USA (Remote)',
    description:
      'Building Android puzzle games in Unity and C# at Zoodlego (founded November 4, 2026), an Android-first independent game studio with a 4-person team, 4 games live on Google Play, and 1 in development.',
    achievements: [
      'Built gameplay logic, UI, and save-integrity checks in Unity and C# for Zoodlego: Tap Arrows (com.wisaxis.arrowpuzzle, live on Google Play) and Blast Shapes: ZoodleGo (com.zoodlego.blockblast, live on Google Play).',
      'Integrated Google AdMob (banner, native, app-open, rewarded, rewarded interstitial) and Google UMP consent SDKs across both Android builds for GDPR, CCPA, COPPA, and Play Data Safety compliance.',
    ],
    technologies: ['Unity', 'C#', 'Android', 'Google AdMob', 'Play Console', 'UMP Consent'],
  },
  {
    role: 'Independent Full-Stack Developer',
    company: 'Self-Employed (Client Solutions)',
    employmentType: 'Freelance / Contract',
    period: 'May 2026 – Present',
    location: 'Gujarat, India',
    description:
      'Building full-stack web applications and client platforms across export trade, civic administration, and wholesale retail.',
    achievements: [
      'Built JHS GLOBAL: React 18, Node.js/Express, PostgreSQL 16 (3NF + JSONB) serving 104 live products across 10 categories with HS-code search, quote basket, RAG trade assistant, and Vitest/Playwright checks.',
      'Built the Pali CBDC Beneficiary Portal using Node.js, Express, and Vercel Serverless with structured JSON storage, audit logs, and exports for 270 residents.',
      'Built e-Grocery Mart storefront and inventory ERP in Python (Flask 3.0, Flask-SQLAlchemy, SQLite) with Chart.js sales views, ReportLab PDF invoices, and low-stock alerts.',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'FastAPI', 'PostgreSQL', 'SQLite', 'Vercel', 'Render'],
  },
  {
    role: 'Web Development Intern',
    company: 'Wixasis Pvt. Ltd.',
    employmentType: 'Internship',
    period: 'Feb 2026 – 29 Apr 2026',
    location: 'Mehsana, Gujarat, India',
    description:
      'Completed an intensive web engineering internship developing end-to-end web modules, RESTful API endpoints, and AI integrations in collaborative production workflows.',
    achievements: [
      'Engineered full-stack features using Python, Flask, and JavaScript under senior mentorship.',
      'Integrated AI LLM APIs (OpenRouter multi-tier fallback routing) into live web applications.',
      'Earned formal graduation certification of internship completion on 29 April 2026.',
    ],
    technologies: ['Python', 'Flask', 'SQLAlchemy', 'OpenRouter AI', 'REST APIs', 'JavaScript'],
  },
  {
    role: 'Independent Software & Mobile Developer',
    company: 'Open Source & Personal R&D',
    employmentType: 'Independent Developer',
    period: '2024 – Present',
    location: 'Remote / Self-Directed',
    description:
      'Designing and deploying production-grade open-source applications, AI agent frameworks, and native Android applications.',
    achievements: [
      'Engineered JARVIS: real-time voice assistant with 14-agent swarm orchestration, LiveKit WebRTC, and ChromaDB vector memory.',
      'Created FamDoc: native Jetpack Compose mobile app with multi-account Google Drive storage pooling and local offline vault failover.',
    ],
    technologies: ['Kotlin', 'Jetpack Compose', 'FastAPI', 'LiveKit WebRTC', 'ChromaDB', 'Docker'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    abbreviation: 'MCA',
    institution: 'Gokul Global University',
    location: 'Sidhpur, Gujarat, India',
    period: '2026 – Present',
    status: 'Pursuing',
    score: 'In Progress',
    highlights:
      'Postgraduate study in backend systems architecture, distributed database schemas, AI agent orchestration, and enterprise software engineering.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    abbreviation: 'BCA',
    institution: 'Shri Sarvajanik BCA College / HNGU',
    location: 'Mehsana, Gujarat, India',
    period: '2023 – 2026',
    status: 'Completed',
    score: '7.8 CGPA (76%)',
    highlights:
      'Foundation in software engineering, RDBMS, object-oriented programming, data structures, and computer networking.',
  },
  {
    degree: 'Higher Secondary Certificate (12th)',
    abbreviation: 'HSC',
    institution: 'Shri Miradatar Sarvoday Vidyalay',
    location: 'Gujarat, India',
    period: '2021 – 2023',
    status: 'Completed',
    score: '70%',
    highlights: 'Senior secondary school education in science/general stream coursework.',
  },
  {
    degree: 'Secondary School Certificate (10th)',
    abbreviation: 'SSC',
    institution: 'Shri Miradatar Sarvoday Vidyalay',
    location: 'Gujarat, India',
    period: '2020 – 2021',
    status: 'Completed',
    score: '72%',
    highlights: 'Secondary foundational education in mathematics, science, and languages.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 1,
    title: 'Python Programming Mastery',
    issuer: 'Independent Software Development',
    description:
      'Structured FastAPI & Flask backends, 14-agent AI swarms, and resilient cloud storage pooling APIs.',
    category: 'Engineering',
  },
  {
    id: 2,
    title: 'Native Android & Jetpack Compose',
    issuer: 'Mobile Engineering',
    description:
      'Production Android apps in Kotlin, Jetpack Compose, Material 3, Coroutines, and offline caching.',
    category: 'Mobile',
  },
  {
    id: 3,
    title: 'Web Development Internship Certificate',
    issuer: 'Wixasis Pvt. Ltd., Mehsana',
    date: '29 April 2026',
    description:
      'Formal certification following delivery of client-facing full-stack web features and AI integrations.',
    category: 'Internship',
  },
  {
    id: 4,
    title: 'Ethical Hacking & Network Security',
    issuer: 'Hemchandracharya North Gujarat University (HNGU)',
    description:
      'Academic certification covering security fundamentals, pen-testing, networking, and vulnerability analysis.',
    category: 'Security',
  },
  {
    id: 5,
    title: 'Unity Mobile Game Production',
    issuer: 'Zoodlego (Co-Founded Studio)',
    description:
      'Unity/C# Android puzzle games (Tap Arrows & Blast Shapes) live on Google Play with AdMob and UMP consent compliance.',
    category: 'Game Dev',
  },
];

export const NAV_ITEMS = [
  { id: 'work', label: 'Work', chapter: '01' },
  { id: 'projects', label: 'Archive', chapter: '02' },
  { id: 'capabilities', label: 'Stack', chapter: '03' },
  { id: 'about', label: 'About', chapter: '04' },
  { id: 'experience', label: 'Journey', chapter: '05' },
] as const;
