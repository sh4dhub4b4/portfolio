# Projects Context Map — Interlinked Knowledge Base (Step 6)

> NOT a resume, NOT a summary. This maps every project in final_projects_list.md to
> the others: why they exist, what they share, what feeds what. Read order: top to bottom.
> Companion: obsidian_vault.md (Obsidian graph view).

---

## 0. The Spine — three master threads

The 19 projects are not isolated. They hang on three threads that feed each other:

1. **Security / CTF thread** — ctf-platform → polyglot (code exec) → debian-browser-terminal → FB scrap
2. **Rental-marketplace thread** — Smart-Rent-System → Smart-Thikana → RentMatch (mobile)
3. **AI / agent tooling thread** — LocalBrain → agentic workflow → Chef Alaadin, then forks into scraping automation

> Status (per user): `In progress` = polyglot, Smart-Thikana, Apify, mdToHtml, startech,
> FB scrap, Cloudflare, Scrimba, chatapp, chatcallapp. `Completed` = Smart-Rent-System (Phase 1),
> DMS, Chef Alaadin, DataForge, debian-browser-terminal. Kamehameha (C2) is **not authored**
> (exploration only).

A deliberate skills pyramid builds across all three: **Web (React/TS) is the constant
substrate; Go appears in the backend/terminals; Python appears in automation/AI/vision;
Kubernetes/Docker appear at the infrastructure layer.**

---

## 1. Thread: Security / CTF

```
ctf-platform ──feeds practice & infra knowledge──► polyglot-microservices
     ▲                                                    │
     │ shared theme                                    runs code
     │ (flag validation, isolation)                       ▼
CTF-Competition(won)                            debian-browser-terminal (Docker/K8s)
```

| Project | Role in thread | Effective context (what it proves) |
|---------|----------------|-------------------------------------|
| **ctf-platform** (D1) | Auth/teams/challenges/leaderboard; the "product" side | Backend architecture: Go + Gin + GORM + Redis sessions + JWT; team-state modeling; Next.js admin UI. Where the security interest turns into a tool others use. |
| **polyglot-microservices** (A1) | The "engine" side: sandboxed, on-demand code execution | Zero-trust + K8s resource isolation; multi-language runtime; the hard infra behind any CTF/web-judge. C++ in the executor services. |
| **debian-browser-terminal** (A3) | Infra harness: container → browser bridge (nginx/supervisord/git-sync) | Dockerfile authoring, process supervision, reverse-proxy wiring; a live, always-available demo of "browser as terminal". |
| **FB scrap** (F5) → parser (Go+Groq) | Security-adjacent craft: automation + LLM data structuring on real, messy posts | Browser automation (Playwright) + prompt-based structured extraction (Groq/llama) + Go re-implementation. Ties the security/nethunting mindset to practical data tooling. |

> Cross-links: ctf-platform shares flag-validation patterns with polyglot; both reuse the
> Docker/K8s knowledge proved in debian-browser-terminal.

---

## 2. Thread: Rental-Marketplace (3 generations of the same idea)

```
Smart-Rent-System (v1, MERN web, Airbnb-style)
        │  lessons: socket.io chat, maps, auth
        ▼
Smart-Thikana (v2, TS web, gov verification + reputation)
        │  lessons: gov API, trust/reputation modeling
        ▼
RentMatch (v3, Golang microservices + Expo RN mobile, matching algorithm)
```

This is the single clearest **evolution story** in the portfolio — three generations on
the same domain (housing), each upgrading a different layer. It shows iteration and
domain depth, not just "I built things".

| Project | Generation | What it uniquely contributes |
|---------|------------|------------------------------|
| **Smart-Rent-System** (B3) | v1 — breadth | Broadest stack exposure: Redux + Socket.io + Cloudinary + Leaflet + Passport + Joi + Helmet + Docker. OSS-contribution maturity (SWoC 2026). |
| **Smart-Thikana** (A4) | v2 — trust layer | Verification against City-Corporation records; reputation systems; government API integration. TS typed stack. |
| **RentMatch** (E1) | v3 — architecture | Go microservices (listing + matching-engine); Expo React Native; Supabase auth/PG; zod + react-hook-form; OpenAPI codegen. The mobile + backend-architecture capstone. |

> Cross-links: RentMatch's Go microservices reuse patterns from ctf-platform's Go backend
> (sessions/JWT). Smart-Thikana's verification insight carries into RentMatch's landlord trust.

---

## 3. Thread: AI / Agent Tooling

```
Chef Alaadin (first LLM call, simple API chaining)
      │
      ▼
LocalBrain (agent infrastructure: intercept/proxy a session, expose MCP/OpenAI API)
      │
      ▼
Organizational Agentic Workflow (multi-agent routing, context compiler)
```

| Project | Role in thread | Effective context |
|---------|----------------|-------------------|
| **Chef Alaadin** (A10) | Entry point: real LLM + image-gen API integration in React | LLM prompting, API key handling, image generation; basic AI UX. |
| **LocalBrain** (C1) | The infrastructure play: turns a proprietary chat into your own API + MCP server | Playwright browser driving, SSE stream interception, API-dialect translation (Anthropic/OpenAI/MCP), session persistence, 99 tests. Frame as research/local-bridge. |
| **Organizational Agentic Workflow** (F4) | The design play: what an "AI company" looks like; deterministic context compilation | 1874-line design doc → coded v0.1 context-compiler (TS/MiniSearch): dependency graph + provenance + benchmark/ablation. Bridges system design and AI tooling. |

> Cross-links: LocalBrain's MCP/proxy knowledge feeds the agentic workflow's tool routing.
> CV/AR (OpenCV/MediaPipe hand-tracking) is an **exploration interest only** — not authored,
> so it stays out of the AI thread as a built artifact.

---

## 4. Thread: Scraping / Automation Tooling

```
mdToHtml_converter ──► startech.wuaze ──► product-comparison(D3 — cut) ──► ScraperApp(D4, DSL)
       │                    │                                        │
       │                    └──► FB scrap (LLM parsing)              ▼
       └── Unix data bash                                              Apify Actor (G1)
             │
             └──► Document Management (doc-gen/email)
```

Progression: **text munging (bash) → browser automation (Selenium) → dataset tooling
(Jupyter/pandas) → reusable product (GUI builder + DSL) → commercial-grade Actor (Apify).**

| Project | Role | Effective context |
|---------|------|-------------------|
| **mdToHtml_converter** (B5) | Sparks | sed/bash text processing, template engines, pipeline philosophy. |
| **startech.wuaze** (B4) | Browser automation | Selenium + pandas bulk data-entry on real e-commerce site; SQL/browser upload — but HARDCODED CREDS (fix before sharing). |
| **ScraperApp / DataForge** (D4) | The product | Visual scraper builder = config model + custom cleaning formula DSL + pagination + CSV/JSON + Go GUI. Shows DSL design + tool-building instinct. |
| **Apify my-event-scrapers** (G1) | Commercial polish | Apify SDK + Playwright + Crawlee + TS; Actor packaging — the professional-facing version of the whole thread. |

> Cross-links: ScraperApp's cleaning-DSL is conceptually reused by FB scrap's structured parse.
> startech.wuaze and product-comparison (cut) both target BD retailers — the domain knowledge
> repeats across the thread.

---

## 5. Standalone (connect via shared skills only)

| Project | Why it's worth keeping | What it links to |
|---------|------------------------|------------------|
| **Document Management System** (B2) | Full CRUD + PDF/email delivery, spec-driven | Web thread (Express/Mongo like Smart-Rent v1 backend layer) |
| **Scrimba Feature Clone** (C4) | Monaco + MediaRecorder; teaching-tool craft | Frontend tooling thread (shells for playground experiences) |
| **Cloudflare Tunneling** (F2) | Realtime multiplayer over CF tunnel; WebSocket pub/sub | Infra: complements debian-browser-terminal by being browser-accessible |
| **chatapp / chatcallapp** (O1/O2, from onlinegdb dump) | Python HTTP chat: sessions/SQLite → hmac-cookie auth + WebRTC-style signaling | Realtime-chat thread: the pure-Python progression behind the Socket.io chat in Smart-Rent-System (v1) and the tunnel in Cloudflare-test — session security focus (hmac) echoes ctf-platform's auth |

---

## 6. The "learning to career" mapping (what the portfolio will later show)

| Demonstrated capability | Backing projects |
|-------------------------|------------------|
| Microservices/system design | RentMatch, ctf-platform, polyglot |
| Mobile development | RentMatch (Expo RN) |
| Full-stack web | Smart-Rent-System, Smart-Thikana, DMS, Chef Alaadin |
| Backend languages | Go (RentMatch, ctf-platform, ScraperApp), Python (LocalBrain, scraping), C++ (polyglot) |
| AI/LLM integration | LocalBrain, agentic workflow, Chef Alaadin, FB scrap (Groq) |
| Computer vision / AR | exploration interest only (OpenCV/MediaPipe) — not authored |
| DevOps / infra | debian-browser-terminal, Cloudflare, Docker/K8s (polyglot) |
| Security | ctf-platform, polyglot (isolation), CTF comps + mentoring |
| Tool building / DSL | DataForge, LocalBrain's API bridge |
| Data engineering | ScraperApp, Apify Actor, FB scrap pipeline |

---

## 7. Knowledge-base usage note (for next phase)

- This map + obsidian_vault.md = the **knowledge base** phase-2 will build the portfolio from.
- **Resume framing (per user, 2026-09-05)**: formal bullets only for "sayable" projects (ctf-platform,
  Smart-Rent-System, RentMatch, LocalBrain, polyglot, Smart-Thikana, DataForge, Agentic Workflow,
  DMS, Chef Alaadin, Debian-browser-terminal). Everything exploratory/grey (chatapp, chatcallapp,
  FB scrap, Apify, browser code-recorder, Cloudflare game, CV/AR, startech, mdToHtml) must be
  presented as **"also interested in / doing in my hobby time"** — never as headline resume items.
- Portfolio narrative arc to use: "security-minded full-stack builder who scales from scraping
  scripts to microservices and mobile, and who treats AI as both generator and infrastructure."
- Highest-signal projects to feature first (by reviewer consensus): **RentMatch, ctf-platform,
  LocalBrain (carefully framed), Smart-Rent-System, polyglot, DataForge**. The CV/AR interest
  stays as an "exploration / interested" line, not a featured build. notch-risk: scrape/TOS
  items need reframing or removal per context (B4 creds MUST be removed).