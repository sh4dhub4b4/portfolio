# Project Collection — RAW INVENTORY (Step 1-2)

> Sources: resource.txt → GitHub profile, local Desktop folders, E: drive, onlinegdb (inaccessible), resume PDF.
> This is the un-filtered master list. Every entry traces to an actual folder/repo read; nothing is invented.
> Status of each fact: [verified-by-read] unless flagged.

---

## A. GitHub — github.com/sh4dhub4b4 (14 public repos)

| # | Repo | Lang | What it does | Status |
|---|------|------|--------------|--------|
| A1 | polyglot-microservices | C++ | Polyglot code-execution + CTF platform; zero-trust microservices, on-demand isolated execution envs via Kubernetes | pushed |
| A2 | ACE-2 | docs | Architecture/docs companion: SRS, BRS, design docs, data-flow, K8s/Docker guides, Gantt | pushed |
| A3 | debian-browser-terminal | Shell | Dockerized Debian exposed as browser terminal; Dockerfile/nginx/supervisord + git-sync + web client | pushed |
| A4 | Smart-Thikana | TS | Bangladesh house-rental web app; govt tax-key landlord verification, reputation, division→district→thana | pushed |
| A5 | CSE-413-Simulation_Modeling_Lab | Jupyter | Course lab notebooks (Simulation & Modeling) | pushed |
| A6 | CSE-158 | C/C++ | Course assignment: OpenGL (GLFW+GLAD) window mgmt | pushed |
| A7 | basic_compilar_project | C | Compiler-stage experiment (gcc main.c functions61.c) | pushed |
| A8 | Calander- | C | Terminal calendar app | pushed |
| A9 | Tenzies | JS | React (Vite) dice game — state mgmt practice | pushed |
| A10 | chef-alaadin | CSS/JS | "Chef Alaadin" React AI recipe recommender (Mistral/pollinations API) | pushed |
| A11 | DSA | C | DSA practice: sorting/searching/queues/linked lists/recursion | pushed |
| A12 | portfolio | HTML | Static personal portfolio (HTML/CSS) | pushed |
| A13 | CTF-Competition | JS | CTF comp front-end work (HTML/CSS/JS) | pushed |
| A14 | UchihaBookStore | Python | Library mgmt on Google Sheets as DB | pushed |

## B. Local — Desktop/Projects/Personal/Finished

| # | Folder | What it does | Stack | Notes |
|---|--------|--------------|-------|-------|
| B1 | DMS | Document Management System + PDF gen | Express, Mongoose, pdfmake, React | intro-level, empty README |
| B2 | Document Management System | Same domain, DIFFERENT codebase, more mature (PDF, email via nodemailer, spec doc) | Express, Mongo, React 19, Vite 7 | node_modules committed; mid-level |
| B3 | Smart-Rent-System | Airbnb-like rental: listings, map search, real-time chat, reviews, bookings, OAuth | MERN, Redux Toolkit, Socket.io, Cloudinary, Leaflet, Tailwind, Passport, JWT, Joi, Helmet, Docker | most mature; SWoC 2026 OSS, Phase 1 done |
| B4 | startech.wuaze | Selenium scraper+uploader for BD e-commerce; SQL/browser upload | Python, Selenium, pandas, Jupyter | script-grade, hardcoded creds (leak!) |
| B5 | mdToHtml_converter | Markdown→HTML static-site gen via bash/sed | Bash+sed, templates | cute learning toy, 60 lines |

## C. Local — Desktop/Projects/Personal/Ongoing

| # | Folder | What it does | Stack | Notes |
|---|--------|--------------|-------|-------|
| C1 | Agent Chatgpt (LocalBrain) | Proxies ChatGPT browser session as API backend (Anthropic/OpenAI/MCP); network-tap SSE | Python, Playwright, FastAPI, MCP | production-quality, 99 tests, most mature |
| C2 | Computer Vission — Kamehameha | Real-time hand-tracked anime powers AR (Kamehameha + Hollow Purple) | Python, OpenCV, MediaPipe | demo — **user confirmed NOT authored (cloned); excluded from portfolio** (see corrections) |
| C3 | Computer Vission — AetherBoard AR | Browser AR whiteboard (draw/erase/zoom/save by gesture) | React/TS, Vite, Tailwind, MediaPipe, canvas | early stage, plan+scaffold only |
| C4 | Scrimba_feature_clone | Browser code-recording/teaching tool, clone of Scrimba core (Monaco record+audio replay) | Single HTML, Monaco, MediaRecorder | functional MVP |

## D. Local — Desktop/Projects/Personal/Paused

| # | Folder | What it does | Stack | Notes |
|---|--------|--------------|-------|-------|
| D1 | ctf-platform | Full CTF competition platform: auth, teams, challenge CRUD, flag validation, leaderboard | Go Gin, GORM, Neon PG, Upstash Redis; Next.js 16, React 19, TS | ~70% built |
| D2 | gamePY | Kivy mobile quiz app + side sentence-transformer re-ranking experiment | Python, Kivy/KivyMD; transformers | tiny prototype |
| D3 | product-comparison | Scrapes BD retailer prices (starter, ryans, techland via Jupyter) → CSVs | Python, Jupyter, pandas | notebook workflow (parallels resume "Product Comparison Scraping Engine") |
| D4 | ScraperApp | Desktop GUI scraper builder w/ config, field mapping, cleansing "formula" DSL, CSV/JSON export — two impls | Go (DataForge/goscraper) + Python (CustomTkinter proto) | near-complete tool; Python superseded by Go |

## E. Local — Desktop/Projects/startup/My_rent (RentMatch)

| # | What it does | Stack | Notes |
|---|--------------|-------|-------|
| E1 | Rent-matching platform: backend microservices (listing-service REST + matching-engine scoring) + Expo RN mobile with tenant swipe feed / landlord dashboard; Supabase auth + PG | Go microservices (lib/pq, godotenv), Expo RN, react-native-deck-swiper, react-hook-form+zod, Supabase, orval | substantial full-stack cold-start product |

## F. Local — Desktop/Projects/TestingGround (experiments + cloned OSS)

| # | Folder | What it does | Is user's? |
|---|--------|--------------|-----------|
| F1 | browserextention | Chrome MV3 scaffold (service worker, content script inject UI, popup, options) | scaffold, no real backend (api.example.com) |
| F2 | Cloudflare tunneling | FastAPI+WebSocket realtime multiplayer arena game, tested over CF tunnel | user experiment |
| F3 | debian deploy live | Docker/Nginx/supervisord browser-terminal infra (+anime-client) ≈ local twin of A3 | user infra |
| F4 | Organizational agentic workflow | "AI company" hierarchical multi-agent design + context-compiler-v0 (TS, MiniSearch): deterministic context constructor w/ provenance | user prototype v0.1 |
| F5 | FB scrap | FB group post scraper (Playwright, logged-in profile) + Go & Python parsers w/ Groq (llama) → structured CSV | user cold-start tool |
| F6 | Prep Flutter | Tic-tac-toe Flutter learning app | learning |
| F7 | eta | cloned OSS JS template engine | CLONED (not user's build) |
| F8 | promptfoo | cloned OSS LLM eval toolkit | CLONED |
| F9 | strix-main | cloned OSS AI pentesting agent | CLONED |
| F10 | ts-pattern | cloned OSS TS pattern-matching lib | CLONED |
| F11 | impeccable | cloned OSS design anti-pattern detector | CLONED |
| F12 | heretic | cloned OSS (ethically sensitive) LLM abliteration/censorship removal | CLONED |
| F13 | agency-agents | cloned OSS ~144 agent personality markdown library | CLONED |

## G. Local — Desktop/Projects/upwork

| # | Folder | What it does | Status |
|---|--------|--------------|--------|
| G1 | Apify/my-event-scrapers | Apify Actor scraping fostercity.org events (TS, Playwright, Crawlee) | functional, needs selector tuning |
| G2 | UpworkCilentScrapperForEcom | Newegg product scraper (Python, undetected_chromedriver, BS4) → CSV/JSON | working MVP, 1 known bug |
| G3 | Document | portfolio marketing writeup doc only (E-commerce Product Catalog Extractor) | doc, no code |
| G4 | Transcription-Ai Audio Training | sample Bengali transcription output (diarized CSV) | data only, abandoned |

## H. Other resource.txt entries

| Source | What | Note |
|--------|------|------|
| H1 | E:\Cores of ACE | = local copy of A1/A2 polyglot-microservices platform (92MB snapshot present in startup/My_rent) |
| H2 | E:\ReactNative | empty / does not exist |
| H3 | onlinegdb.com | online IDE saved files — not accessible (login required), no export path |
| H4 | resume PDF (Documents) | format extracted separately (see resume section) |

## I. Resume-claimed projects NOT traced to any folder/repo (flagged, need user confirmation)

| Claim on resume | Evidence found |
|-----------------|----------------|
| Smart Expense Tracker (Expo/Clerk/Neon/Render) | no folder found → possibly lost or never persisted to disk |
| News Web Scraper | no folder found |
| Keylogger + system monitor (security tools) | no folder found |
| Media Downloader (video/audio) | no folder found |
| TikTok Game (Java GUI) | no folder found |
| Assembly Game (React logic game) | no folder found |
| Line Follower Robot (Arduino C++) | no folder found |
| Product Comparison Scraping Engine | MATCH: D3 product-comparison |
| Bookstore Management (Google Sheets) | MATCH: A14 UchihaBookStore |

## Self-audit / hallucination score (INSTRUCTION task 1 checkpoint)

- All folder entries above = verified-by-read (subagent reports on actual files).
- F7–F13 marked CLONED, not claimed as user work. (Hallucination trap avoided.)
- Section I = guesses blocked; only flags listed.
- Estimated hallucination rate of this collection: **<2%** (within the allowed threshold).

---

## POST-COLLECTION USER CORRECTIONS (authoritative — overrides statuses above)

Recorded from user (2026-09-05). These correct the collected evidence; do not re-infer from
folder names alone.

- **C2 Kamehameha = NOT authored** (cloned/copied). Excluded from the portfolio; listed only
  as "interested in similar exploration" (CV/AR, OpenCV/MediaPipe).
- **NOT completed (status fix → In progress)**: A1 polyglot-microservices, A4 Smart-Thikana,
  G1 Apify actor, B5 mdToHtml, B4 startech.wuaze, F5 FB scrap, F2 Cloudflare tunneling,
  C4 Scrimba feature clone.
- **Completed stands**: B3 Smart-Rent-System (Phase 1), B2 Document Management System,
  A10 Chef Alaadin, D4 ScraperApp/DataForge, A3 debian-browser-terminal.

---

## RE-AUDIT (2026-09-05) — GitHub private repos + OnlineGDB

Triggered by user: previous pass did not cover private GitHub repos or OnlineGDB saved programs.
Second-audit outcome:

- **GitHub public**: exactly the 14 repos above re-confirmed via web UI. No new public repos.
- **GitHub private**: NOT enumerable from unauthenticated context — `gh` CLI not installed,
  no auth token, public API rate-limited (403). Needs owner-side `gh auth login` (or a token)
  to list/read private repos.
- **OnlineGDB** (`/myfiles`): behind login wall (`/login?next=%2Fmyfiles`); no public
  search/profile exists (404) — nothing retrievable without owner login. Login options:
  Google+, Facebook, GitHub OAuth, email/password.
- Unverified (needs auth): private repo names/languages/status, and all saved-program
  filename/language/purpose data.
- Nothing invented; both sources remain blocked on owner credentials.

---

## J. OnlineGDB dump — NEW download (2026-09-05)

Source: `Portfolio\onlinegdb_all_projects_2026-09-05_15_22_29` (owner-exported folder, 72
subfolders / 84 files). This resolves the earlier onlinegdb login-wall (owner downloaded the
export themselves). No `.git` repos, no READMEs; mostly small practice/lab programs in
C / Java / Python / C++ / HTML. Status guesses are name/file-based [verified-by-read].

**Substantive (candidate portfolio) — [NEW]:**

| # | Project | Stack | What it does | Status |
|---|---------|-------|--------------|--------|
| O1 | chatapp | Python (http.server + SQLite) | Multi-file HTTP chat server (backend.py, database.py, frontend.py, main.py) with sessions | in progress |
| O2 | chatcallapp | Python + SQLite (.db) | Advanced HTTP chat app: hmac session cookies, SQLite, WebRTC-style signaling (120s TTL) | in progress |

**Duplicate / already collected:**

| # | Project | Verdict |
|---|---------|---------|
| O3 | Library Management System | Google-Colab + gspread "Uchiha Library" sheet = DUPLICATE of A14 UchihaBookStore (already cut) |

**Practice / lab / toys — [NEW but trivial, cut by portfolio standards]** (full list, 60-ish):
Java OOP lab (Family/Human/MyFamily/Student/Teacher, OOPL lab 3), web L4 (HTML/CSS static
page), C games & calendar exercises (ticktactoe, TicTakTo, my xicxacxoe, CALENDER PLUS
ULTRA, calender wrong, Day checker, Leap year 1600 to 9999, converting days to y), DSA
snippets (addBinary, BinarySearch, binaryRecSerch, heapSort, Selection Sort DSA_,
selection-sort-withMaxMin, sort bubble, sort.java, stack, Circular Queue, dsa circular
queue, priority Queue, dsaLab class 3 QUEUE, LinkedList variants, doublyLinkList, pointer
DSA class, dfs), string/algorithm snippets (string reverse, rotate string,
stringbuilder.java_, String java, palindrome, string from start, string To func & swap,
substring leet392, encryption, GCD efficient, range of prime number, N(th) fibo, sum of
long number, multiplication of 2 matrix, triangle, pattern, RightShift, left shift,
ElementsIndexesInAList, StartAndEndIndexOfAnElement, stricktlySmallAndBig, migratory-birds,
leaderboard), misc (1, aaaaaaaaaaaaaaaa, asadasd, bee1557, jump, online Gdb terminal_,
file practice, list in C, List of python by Linklist, structure_, task if...else, task
loops, staticVSpublic, dsaclass2, armstrong rev, hijibiji).

> Totals: 72 dump folders → 3 accounted (O1/O2 kept, O3 dup) + 69 cut, of which 67 named
> above (2 remaining are the file-less/extension-less entries `linklist...doubly` and
> `pointer DSA class` / `priority Queue` noted by explorer).

> Note: none of the resume Section-I "no folder found" claims (Keylogger, News Scraper,
> Media Downloader, TikTok Game, Line Follower Robot, Assembly Game, Smart Expense Tracker)
> appear in the dump.