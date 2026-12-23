// --- PROJECT & CASES DATA ---
export const PROJECTS_DATA = [
  {
    id: 8,
    title: "Any Code — Local-First AI Coding IDE",
    category: "python-ai",
    categories: ["python-ai", "full-stack", "frontend"],
    tags: ["TypeScript", "Electron", "React", "Monaco", "SQLite", "MCP"],
    image: "assets/images/any-code.png",
    client: "Open Source (MIT License)",
    date: "December 2026",
    role: "Creator & Systems Engineer",
    demoUrl: "https://github.com/ra901625072-boop/Any-Code",
    demoLabel: "GitHub Repository",
    githubUrl: "https://github.com/ra901625072-boop/Any-Code",
    description: `Open-source desktop AI coding IDE and agent uniting 18+ local and cloud model presets across 3 protocol adapters, a 9-preset MCP Hub, and Git-ref undo checkpoints with zero telemetry.`,
    body: `
      <div class="case-study-section">
        <h4><span class="cs-num">01</span> The Problem</h4>
        <p>Developers using AI coding tools often get locked into a single cloud provider, lose privacy over local source trees, or risk destructive shell edits with weak rollback controls. Any Code brings local and cloud models into one sandboxed desktop IDE.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">02</span> Isolated 4-Layer Architecture</h4>
        <p>Structured as a pnpm TypeScript monorepo (99.6% TypeScript, 67 commits to v1.0.0) where <code>@anycode/agent-core</code> has zero Electron, React, or DOM imports and accesses files, shell, Git, and the OS keychain strictly through audited port interfaces.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">03</span> Multi-Provider Routing &amp; MCP Hub</h4>
        <p>Unified <strong>18+ model presets</strong> (Ollama, LM Studio, vLLM, OpenAI, Anthropic, Gemini, OpenRouter, Groq, DeepSeek, and more) across <strong>3 protocol adapters</strong> (<code>openai-compatible</code>, <code>anthropic</code>, <code>google</code>) with multi-key rotation and automatic failover. Includes a 1-click <strong>MCP Hub</strong> (9 presets + custom stdio/HTTP/SSE + OS keychain secrets) and open standards support (<code>AGENTS.md</code>, <code>SKILL.md</code>, <code>hooks.json</code>).</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">04</span> Security &amp; Recovery</h4>
        <p>Hardened Electron shell (<code>contextIsolation: true</code>, <code>nodeIntegration: false</code>, <code>sandbox: true</code>, strict CSP, electronFuses), <strong>12-rule command blocklist</strong>, <strong>700+ fuzz-tested path-guard cases</strong>, 4 permission modes (Plan, Ask, Auto-edit, Full-auto), WAL-mode SQLite storage, and hidden Git-ref undo checkpoints.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">05</span> Key Deliverables &amp; Results</h4>
        <ul>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Dual Conversation &harr; IDE mode with Monaco Editor, diff review, xterm.js terminal, and loopback-only Live Preview.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> 9 built-in tools, 9 MCP presets, and 18+ local/cloud model presets with zero telemetry.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> MIT-licensed v1.0.0 release built across 67 commits with Windows, macOS, and Linux packaging scripts.</li>
        </ul>
      </div>
    `
  },
  {
    id: 1,
    title: "JARVIS 14-Agent Voice Assistant",
    category: "python-ai",
    categories: ["python-ai"],
    tags: ["Python", "LiveKit WebRTC", "Multi-Agent System", "ChromaDB", "FastAPI"],
    image: "assets/images/multi-agent-automation.jpg",
    client: "Personal Project / Open Source",
    date: "August 2026",
    role: "Lead AI Systems Architect",
    demoUrl: "https://github.com/ra901625072-boop/Jarvis-Voice-Assistant",
    githubUrl: "https://github.com/ra901625072-boop/Jarvis-Voice-Assistant",
    description: `A real-time, voice-first AI assistant coordinating 14 specialized agents over LiveKit WebRTC audio sessions with a two-speed learning loop backed by SQLite and ChromaDB vector memory.`,
    body: `
      <div class="case-study-section">
        <h4><span class="cs-num">01</span> The Problem</h4>
        <p>Standard LLM assistants struggle with continuous hands-free voice interactions, multi-step system workflows, and persistent memory across execution sessions. The goal was building an assistant capable of routing commands across specialized domain agents over WebRTC audio with MCP tool support.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">02</span> System Architecture & Swarm Design</h4>
        <p>Engineered a <strong>14-Agent Orchestration Network</strong> where a central <strong>Supervisor Agent</strong> manages real-time session state and delegates work to 13 domain specialists on a high-throughput in-memory event bus (Coordinator, Planning, Execution, Verification, Recovery, Memory, Browser, Coding, Debugging, Integration, Vision, Interaction, and Language).</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">03</span> Two-Speed Real-Time Learning Loop</h4>
        <p>Integrated a dual learning architecture:
          <br/>• <strong>Fast Loop:</strong> Calculates instantaneous Exponential Moving Average (EMA) capability scores and tracks failure streaks immediately after each task.
          <br/>• <strong>Slow Loop:</strong> A nightly memory consolidation pipeline (running via ChromaDB and SQLite) that cleans up stale context, decays old weights, and persists permanent behavioral lessons.
        </p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">04</span> Technical Challenges & Solutions</h4>
        <p><strong>Challenge (Real-Time Audio Latency):</strong> Traditional HTTP/WebSocket audio polling introduced noticeable lags during voice command interactions.</p>
        <p><strong>Solution:</strong> Deployed <strong>LiveKit WebRTC</strong> for bi-directional audio streaming paired with Google Gemini Multimodal Live API and FastAPI endpoints, enabling low-latency real-time voice interaction.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">05</span> Key Deliverables & Results</h4>
        <ul>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> 14 coordinated specialist agents operating over non-blocking asynchronous Python message buses.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Persistent vector memory retrieval via ChromaDB with automated nightly consolidation.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Self-healing recovery agent capable of diagnosing syntax/execution errors and verifying fixes automatically.</li>
        </ul>
      </div>
    `
  },
  {
    id: 2,
    title: "Zoodlego — Tap Arrows & Blast Shapes",
    category: "game-mobile",
    categories: ["game-mobile", "frontend"],
    tags: ["Unity", "C#", "Android", "AdMob", "Google UMP"],
    image: "assets/images/zoodlego-games.png",
    client: "Zoodlego (Co-Founded Studio)",
    date: "Nov 2026 - Present",
    role: "Co-Founder & Unity Game Developer",
    demoUrl: "https://www.zoodlego.com/",
    demoLabel: "Visit Zoodlego",
    githubUrl: null,
    description: `Touch-first Android puzzle games built in Unity and C# at Zoodlego (founded Nov 2026, Wyoming, USA): Zoodlego: Tap Arrows (Google Play closed test track) and Blast Shapes: ZoodleGo across a 5-game studio pipeline.`,
    body: `
      <div class="case-study-section">
        <h4><span class="cs-num">01</span> Overview &amp; Studio Context</h4>
        <p>Co-founded <strong>Zoodlego</strong> (founded November 4, 2026; Wyoming, USA), an Android-first independent mobile game studio with a 4-person team and a 5-title pipeline spanning puzzle, 3D arcade, and atmospheric platformer genres.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">02</span> Zoodlego: Tap Arrows (Directional Puzzle)</h4>
        <p>Built core puzzle logic and UI for <strong>Zoodlego: Tap Arrows</strong> (<code>com.wisaxis.arrowpuzzle</code>, in Google Play Closed Test Track) featuring interlocking directional arrow pathfinding, handcrafted logic stages, local device save integrity checks, and In-App Review support.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">03</span> Blast Shapes: ZoodleGo (Grid Block Puzzle)</h4>
        <p>Engineered <strong>Blast Shapes: ZoodleGo</strong> (<code>com.zoodlego.blockblast</code>, Coming Soon to Google Play) in Unity and C# with grid-clearing combo mechanics, unlockable skins, daily streaks, and local gameplay persistence using Unity PlayerPrefs.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">04</span> Monetization &amp; Google Play Compliance</h4>
        <p>Integrated <strong>Google AdMob</strong> (banner, native, app-open, rewarded, and rewarded interstitial formats) alongside <strong>Google UMP</strong> consent flows across both builds to meet GDPR, CCPA, COPPA, and Google Play Data Safety requirements.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">05</span> Key Deliverables &amp; Results</h4>
        <ul>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Zoodlego: Tap Arrows live on the Google Play Console Closed Test Track.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Blast Shapes: ZoodleGo prepared for Google Play release with Unity PlayerPrefs save state.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Full AdMob &amp; UMP consent integration across 2 Android builds in a 5-game studio pipeline.</li>
        </ul>
      </div>
    `
  },
  {
    id: 3,
    title: "JHS GLOBAL (B2B Export Portal)",
    category: "full-stack",
    categories: ["full-stack", "frontend"],
    tags: ["React 18", "Node.js", "PostgreSQL 16", "RAG AI"],
    image: "assets/images/jhs-global.png",
    client: "JHS Global (B2B Agro & Specialty Export)",
    date: "October 2026",
    role: "Full-Stack Systems Architect",
    demoUrl: "https://jhs-global.onrender.com",
    githubUrl: "https://github.com/ra901625072-boop/JHS-GLOBAL",
    description: `Full-stack B2B agro and specialty export platform built with React 18, Node.js/Express, and PostgreSQL 16 (3NF + JSONB), serving 102 listed products across 10 categories with HS-code search, quote basket, and an AI trade assistant.`,
    body: `
      <div class="case-study-section">
        <h4><span class="cs-num">01</span> The Problem</h4>
        <p>International agro, nutraceutical, and specialty exporters need a reliable digital portal handling technical product specifications, structured quote inquiries without public retail pricing, and rapid buyer triage across time zones.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">02</span> Monorepo &amp; Hybrid PostgreSQL Architecture</h4>
        <p>Built a <strong>React 18 + Node.js/Express + PostgreSQL 16</strong> workspace monorepo powered by Sequelize ORM with hybrid <strong>3NF relational normalization + JSONB</strong> commodity specifications covering <strong>102 listed products across 10 priority categories</strong> (9 numbered divisions plus custom COA sourcing), Zod validation, Pino logging, and JWT httpOnly cookie rotation.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">03</span> Buyer Catalogue, RFQ Flow &amp; RAG Assistant</h4>
        <p>Implemented multi-page routing (<code>/products</code>, <code>/quality</code>, <code>/export-process</code>, <code>/sample-request</code>, <code>/faq</code>, <code>/contact</code>), search by ingredient or HS code, a Quote Basket, a 5-field inquiry workflow (48-hour proforma turnaround), and a server-side <strong>RAG AI Trade Assistant</strong>.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">04</span> Testing &amp; Accessibility Checks</h4>
        <p>Added automated <strong>Vitest</strong> integration and client tests, <strong>Playwright</strong> E2E visual checks, <strong>Axe-core</strong> WCAG AA accessibility audits, and <strong>k6</strong> load test budgets.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">05</span> Key Deliverables &amp; Results</h4>
        <ul>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> 102 listed export products across 10 categories with HS-code search and quote basket.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Grounded server-side RAG AI trade assistant and statutory credentials (APEDA, FSSAI, FIEO, Spices Board, IEC).</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Automated Vitest, Playwright E2E, Axe-core, and k6 verification suite.</li>
        </ul>
      </div>
    `
  },
  {
    id: 4,
    title: "FamDoc (Family Keepsake & Document Ecosystem)",
    category: "full-stack",
    categories: ["full-stack", "game-mobile"],
    tags: ["Android (Kotlin)", "Jetpack Compose", "FastAPI", "Google Drive API", "PostgreSQL"],
    image: "assets/images/famdoc.png",
    client: "Family & Personal Project",
    date: "September 2026",
    role: "Full-Stack & Mobile Developer",
    demoUrl: "https://famdoc-ten.vercel.app",
    githubUrl: "https://github.com/ra901625072-boop/FamDoc",
    description: `Enterprise-grade resilient family document platform featuring a native Jetpack Compose Android app, FastAPI backend, multi-account Google Drive storage pooling, and dual-tier failover vault.`,
    body: `
      <div class="case-study-section">
        <h4><span class="cs-num">01</span> The Problem</h4>
        <p>Families require a secure, central location to preserve critical documents (identity records, property deeds, medical history, keepsakes). Existing cloud subscriptions are fragmented, lack family-code multi-tenancy, and pose privacy risks when unencrypted.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">02</span> Multi-Account Storage Pooling & Dual-Tier Vault</h4>
        <p>Architected a <strong>Multi-Account Storage Pooling Engine</strong> that connects multiple Google Drive storage quotas into a unified virtual vault. Implemented a <strong>Dual-Tier Resilient Storage Pipeline</strong>: direct streaming write to Google Drive with automatic failover to an encrypted local disk vault and a background sync worker that auto-promotes cached files once connectivity is restored.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">03</span> Native Android App (Jetpack Compose & Kotlin)</h4>
        <p>Built a companion native Android application following Modern Android Development (MAD) principles: Kotlin, Jetpack Compose, Material Design 3, Coroutine-based networking via Retrofit, encrypted token storage, and on-device thumbnail caching with dynamic preview loading animations.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">04</span> Security & Encryption Architecture</h4>
        <p>Integrated Fernet symmetric encryption for OAuth tokens and sensitive ID records. Applied single-session JWT enforcement (validating unique <code>jti</code> claims), role-based permissions (Admin vs Member), and SHA-256 vault code hashing.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">05</span> Key Deliverables & Results</h4>
        <ul>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Complete Native Android application with APK/AAB release build automation scripts.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Multi-account Google Drive pooling multiplying storage capacity at zero subscription cost.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Resilient offline-first upload queue with background failover and automatic retry sync.</li>
        </ul>
      </div>
    `
  },
  {
    id: 5,
    title: "WISAXIS AI Resume Maker & ATS Optimizer",
    category: "full-stack",
    categories: ["full-stack", "python-ai", "frontend"],
    tags: ["Python", "Flask", "OpenRouter AI", "ATS Scorecard", "SQLAlchemy"],
    image: "assets/images/resume-maker.png",
    client: "SaaS Project / Internship Initiative",
    date: "August 2026",
    role: "Full-Stack & AI Engineer",
    demoUrl: "https://resume-maker-five-bice.vercel.app",
    githubUrl: "https://github.com/ra901625072-boop/Resume-Maker",
    description: `Full-stack AI SaaS platform integrating OpenRouter AI (LLaMA 3.1 & Claude), CAR framework bullet generator, interactive career coach chat, real-time ATS scoring, and JSON extraction.`,
    body: `
      <div class="case-study-section">
        <h4><span class="cs-num">01</span> The Problem</h4>
        <p>Job seekers frequently struggle to craft resumes that pass modern Applicant Tracking Systems (ATS). Existing tools produce generic bullet points, lack real-time ATS feedback, and charge high subscriptions for basic formatting.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">02</span> AI Integration & CAR Prompt Engineering</h4>
        <p>Integrated <strong>OpenRouter API</strong> (supporting LLaMA 3.1, Claude 3.5, and GPT-4o models) through a modular <code>AIService</code> layer. Implemented prompt templates utilizing the <strong>CAR Framework</strong> (Challenge → Action → Result) to generate quantifiable, high-impact achievements tailored to specific job titles.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">03</span> Real-Time ATS Scoring & AI Career Coach</h4>
        <p>Developed an automated ATS compatibility evaluator returning structured JSON scores (0–100), key strengths, and keyword gap analysis. Built an interactive multi-turn career coach chatbot with sliding context-window management and per-user token auditing in SQLite/PostgreSQL.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">04</span> Technical Challenges & Solutions</h4>
        <p><strong>Challenge (Version Snapshots & PDF Fidelity):</strong> Users wanted to experiment with multiple templates without losing historical edits, while ensuring ATS-parseable vector exports.</p>
        <p><strong>Solution:</strong> Created a <code>ResumeVersion</code> snapshot engine capturing JSON diffs on each save (up to 20 versions) and used CSS print media rules (<code>@media print</code>) for 100% vector-clean, ATS-parseable PDF downloads.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">05</span> Key Deliverables & Results</h4>
        <ul>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Complete SaaS suite: AI Summary Generator, CAR Bullet Creator, ATS Scorecard, and Chat Coach.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> JSON resume parser & file extractor supporting multi-template dynamic switching.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Mobile-first responsive UI with bottom-sheet navigation and electric sapphire theme.</li>
        </ul>
      </div>
    `
  },
  {
    id: 6,
    title: "Pali CBDC Portal",
    category: "full-stack",
    categories: ["full-stack"],
    tags: ["Node.js", "Express", "Vercel Serverless", "Audit Logs", "Analytics"],
    image: "assets/images/cbdc-pali.png",
    client: "Panchayat Office (Pali)",
    date: "August 2026",
    role: "Full-Stack Freelance Developer",
    demoUrl: "https://pali-omega.vercel.app",
    githubUrl: "https://github.com/ra901625072-boop/pali",
    description: `A localized web application built to track beneficiary enrollment and validation for the Central Bank Digital Currency (CBDC) rollout in Pali village, featuring secure administrative analytics and date-filtered exports.`,
    body: `
      <div class="case-study-section">
        <h4><span class="cs-num">01</span> The Problem</h4>
        <p>During the national CBDC rollout, village-level administrators (Talatis) struggled to manage registrations using physical spreadsheets, leading to data discrepancies, duplicate enrollments, and an inability to track progress against governmental targets.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">02</span> User Research & Requirements</h4>
        <p>Field research at the Panchayat office revealed that local staff operated on basic computing hardware with slow, unstable rural networks. The portal had to be extremely lightweight, require minimal assets to load, and feature a simple, error-resistant input interface.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">03</span> Design Decisions & Architecture</h4>
        <p>Engineered a <strong>Node.js + Express</strong> backend architecture with JSON-based data persistence and automated data store initialization on startup. Search lookups were optimized for instant filtering across beneficiary records. The frontend was built with responsive CSS custom properties to ensure rapid load times over mobile networks.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">04</span> Technical Challenges & Solutions</h4>
        <p><strong>Challenge:</strong> Ensuring accurate beneficiary tracking without duplicate enrollments across repeated manual data entry sessions.</p>
        <p><strong>Solution:</strong> Implemented server-side validation logic with unique identifier checks and structured audit logging to prevent duplicate registrations and maintain data integrity across sessions.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">05</span> Key Deliverables &amp; Results</h4>
        <ul>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Lightweight public search portal built for slow rural cellular networks.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Secure administrative authentication dashboard with role authorization and audit logging.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Date-filtered export validation engine generating official compliance spreadsheets for 270+ village beneficiaries.</li>
        </ul>
      </div>
    `
  },
  {
    id: 7,
    title: "e-Grocery Mart (Inventory & Storefront)",
    category: "full-stack",
    categories: ["full-stack", "frontend"],
    tags: ["Python", "Flask", "SQLAlchemy", "E-commerce", "Chart.js"],
    image: "assets/images/e-grossary.png",
    client: "Retail Wholesale Client",
    date: "May 2026",
    role: "Full-Stack Freelance Developer",
    demoUrl: "https://glossary-mart.onrender.com",
    githubUrl: "https://github.com/ra901625072-boop/Glossary-Mart",
    description: `An inventory and supplier management system paired with an executive dashboard tracking metrics, revenue, and stock levels, alongside a customer-facing digital storefront.`,
    body: `
      <div class="case-study-section">
        <h4><span class="cs-num">01</span> The Problem</h4>
        <p>A mid-sized wholesale grocery business experienced significant inventory losses, inaccurate stock records, and no real-time oversight of daily revenue margins, relying on handwritten ledgers and manual supplier sheets.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">02</span> User Research & Requirements</h4>
        <p>Mapped out the warehouse workflow. Key requirements included: real-time stock levels, automated low-stock flags triggering alerts, a simple supplier directory linked to items, and a digital storefront where retail clients could order products online.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">03</span> Design Decisions & Architecture</h4>
        <p>Engineered a dual-portal application. The <strong>Storefront Portal</strong> uses clean JS cart managers and session storage to provide a fast checkout. The <strong>Management Portal</strong> connects directly to the core inventory database via Flask routes, rendering historical sales metrics using Chart.js on a responsive admin dashboard.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">04</span> Technical Challenges & Solutions</h4>
        <p><strong>Challenge:</strong> Inventory race conditions where multiple customers checked out the last item concurrently, causing database lock issues.</p>
        <p><strong>Solution:</strong> Implemented database transaction checks using SQLAlchemy sessions so stock availability is validated before decrementing inventory during checkout.</p>
      </div>

      <div class="case-study-section">
        <h4><span class="cs-num">05</span> Key Deliverables &amp; Results</h4>
        <ul>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Automatic low-stock highlighting dashboard generating re-order spreadsheets.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Interactive Chart.js dashboards visualising daily sales revenues and product categories.</li>
          <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Dual-portal storefront and supplier ledger deployed on Render for a wholesale grocery client.</li>
        </ul>
      </div>
    `
  }
];

// --- ACHIEVEMENTS DATA ---
export const ACHIEVEMENTS_DATA = [
  {
    id: 1,
    title: "Python & TypeScript Engineering",
    issuer: "Independent Software Dev",
    desc: "Built FastAPI/Flask backends, Electron/TypeScript AI tooling (Any Code), 14-agent voice pipelines, and cloud storage APIs across 13 public GitHub repositories.",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>`
  },
  {
    id: 2,
    title: "Native Android & Jetpack Compose",
    issuer: "Mobile Engineering",
    desc: "Engineered production Android apps using Kotlin, Jetpack Compose, Material Design 3, Coroutine networking, and on-device caching architectures.",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`
  },
  {
    id: 3,
    title: "Web Dev Internship Certificate",
    issuer: "Wixasis Pvt. Ltd.",
    desc: "Earned formal certification following an intensive web engineering internship, delivering functional client-facing web application features and AI integrations.",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path></svg>`
  },
  {
    id: 4,
    title: "Ethical Hacking Certificate",
    issuer: "HNGU University",
    desc: "Awarded academic certification in security fundamentals, pen-testing techniques, network configuration, and vulnerability analysis.",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"></path><path d="M12 2a4 4 0 0 1 4 4v7a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z"></path></svg>`
  },
  {
    id: 5,
    title: "Unity Mobile Game Production",
    issuer: "Zoodlego (Co-Founded Studio)",
    desc: "Built Android puzzle games in Unity and C# (Zoodlego: Tap Arrows in Google Play closed testing & Blast Shapes: ZoodleGo) with AdMob and UMP compliance.",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"></rect><path d="M6 12h4"></path><path d="M8 10v4"></path><circle cx="15" cy="11" r="1"></circle><circle cx="17" cy="13" r="1"></circle></svg>`
  }
];
