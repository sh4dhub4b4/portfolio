# Final Portfolio Project List — PRIME (Step 4)

> Curated by @general-1 (elimination), @general-2 (verification), @general-3 (final arbiter).
> Source inventory: collected_projects.md
>
> **Cut summary:** Removed all cloned OSS (F7-F13), empty scaffolds, trivial one-offs (A5-A9, A11-A12, D2, F6), redundant duplicates (B1, F3, H1), data-only remnants (G3, G4), resume claims with no traceable code (Section I), and Kamehameha (C2, not authored — kept as exploration-interest only). Kept borderline scraper projects with liability flags.

---

## Security / CTF

| # | Project | One-liner | Learning points | Status |
|---|---------|-----------|-----------------|--------|
| 1 | **ctf-platform** (D1) | Full CTF competition platform: auth, teams, challenge CRUD, flag validation, leaderboard | Go (Gin/GORM); PostgreSQL (Neon); Redis (Upstash); Next.js 16 + React 19 + TS; team state management; REST API design | Paused (~70%) |

## Web Full-Stack

| # | Project | One-liner | Learning points | Status |
|---|---------|-----------|-----------------|--------|
| 2 | **Smart-Rent-System** (B3) | Airbnb-like rental platform: listings, map, real-time chat, reviews, bookings, OAuth | MERN + Redux; Socket.io; Cloudinary; Leaflet; Passport/JWT/OAuth; Helmet; Joi; Docker; community contribution (SWoC 2026) | Finished (Phase 1) |
| 3 | **Smart-Thikana** (A4) | Bangladesh house-rental web app; govt City-Corporation tax-key landlord verification | TypeScript; gov API integration; reputation systems; division→district→thana modeling | In progress |
| 4 | **Document Management System** (B2) | Doc management with PDF generation + email | Express, Mongoose, pdfmake, Nodemailer, React 19, Vite 7; spec-driven dev | Finished |

## AI / Agents

| # | Project | One-liner | Learning points | Status |
|---|---------|-----------|-----------------|--------|
| 5 | **LocalBrain** (C1) | Proxies ChatGPT browser session as API backend (Anthropic/OpenAI/MCP dialects) | Playwright automation; SSE network-tap; FastAPI; MCP protocol; session-based auth proxying; 99 offline tests | Ongoing (near-complete) |
| 6 | **Organizational Agentic Workflow** (F4) | Hierarchical multi-agent "AI company" design + deterministic context-compiler with provenance | Multi-agent orchestration; context construction (MiniSearch); TypeScript; deterministic LLM context assembly | Ongoing (v0.1) |
| 7 | **Chef Alaadin** (A10) | AI recipe recommender from on-hand ingredients | Mistral API; Pollinations image gen; React; API chaining | Finished |

> ⚠️ C1 optics: session-proxy pattern is ethically grey — frame as "local API bridge / research tool", not scraping.

## Computer Vision / AR

**Interested in similar exploration** — hand-tracked AR effects / computer vision (OpenCV,
MediaPipe). Exploration only, not authored; excluded from the portfolio project list.

## Backend / Microservices

| # | Project | One-liner | Learning points | Status |
|---|---------|-----------|-----------------|--------|
| 8 | **RentMatch** (E1) | Rental matching: Go microservices + Expo RN mobile (swipe feed, landlord dashboard) | Go (lib/pq, godotenv); microservice decomposition; Expo RN; deck-swiper UX; react-hook-form+zod; Supabase auth/PG; OpenAPI codegen (orval) | Ongoing (cold-start) |
| 9 | **polyglot-microservices** (A1) | Polyglot code-execution + CTF platform; on-demand isolated K8s exec environments | C++; Kubernetes; zero-trust; runtime isolation; microservice decomposition | In progress |
| 10 | **debian-browser-terminal** (A3) | Dockerized Debian exposed as browser-accessible terminal | Docker; nginx; supervisord; git-sync; container→web bridging | Finished |

## Tooling / Scraping / Scripting

| # | Project | One-liner | Learning points | Status |
|---|---------|-----------|-----------------|--------|
| 11 | **ScraperApp / DataForge** (D4) | Desktop GUI scraper-builder: config, field mapping, cleansing formula DSL, CSV/JSON export (Go; Python proto) | Go (DataForge); Python CustomTkinter (superseded prototype); DSL design; GUI tool architecture | Finished (Go) |
| 12 | **Apify my-event-scrapers** (G1) | Apify Actor scraping public events calendar | Apify SDK; Playwright; Crawlee; TypeScript; Actor deployment; selector extraction | In progress |
| 13 | **mdToHtml_converter** (B5) | Markdown→HTML static-site generator via bash/sed | Bash; sed/regex; template engines; Unix pipeline philosophy | In progress |
| 14 | **startech.wuaze** (B4) | Selenium scraper + uploader for BD e-commerce | Selenium; pandas; Jupyter; SQL/browser upload automation | In progress |
| 15 | **FB scrap** (F5) | FB group post scraper + LLM-structured parsing to CSV | Playwright (logged-in profile); Go + Python parsers; Groq (llama) structured extraction | In progress |

> ⚠️ TOS/security liabilities: B4 has hardcoded credentials (FIX before showing); F5 uses logged-in FB session (TOS risk); G2/G1 scraping is TOS-grey. Keep as research artifacts, never as production-service demos.

## Infra / DevOps

| # | Project | One-liner | Learning points | Status |
|---|---------|-----------|-----------------|--------|
| 16 | **Cloudflare Tunneling** (F2) | FastAPI + WebSocket realtime multiplayer arena over CF tunnel | Cloudflare Tunnel (zero-config HTTPS); WebSocket pub/sub; FastAPI async; real-time networking; tunnel debugging | In progress |

## Code-Recording

| # | Project | One-liner | Learning points | Status |
|---|---------|-----------|-----------------|--------|
| 17 | **Scrimba Feature Clone** (C4) | Browser code recording/replay teaching tool | Monaco Editor; MediaRecorder; single-page architecture; audio/video sync | In progress (MVP) |

## Realtime / Chat (OnlineGDB — new, 2026-09-05)

| # | Project | One-liner | Learning points | Status |
|---|---------|-----------|-----------------|--------|
| 18 | **chatapp** (O1) | Multi-file HTTP chat server with sessions | Python http.server; SQLite; request routing; session mgmt; multi-file backend/frontend structure | In progress |
| 19 | **chatcallapp** (O2) | Advanced HTTP chat: hmac-session cookies, SQLite, WebRTC-style signaling | Python, SQLite, hmac; secure session cookies; signaling w/ 120s TTL | In progress |

---

## Stats
Total kept: **19** · Categories: 8 (+CV/AR as exploration-interest) · Note: A2 ACE-2, A13, A14, D3, F3, C3, G2, G3, G4, C2-Kamehameha (not authored) and section I items were cut — see collected_projects.md for rationale. 2026-09-05 onlinegdb dump (72) added: only chatapp + chatcallapp kept; LibraryMGMT = dup of A14; 69 trivial practice/lab toys cut.