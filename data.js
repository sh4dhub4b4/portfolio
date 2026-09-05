// adnan/OS — portfolio data. THIS IS THE SOURCE OF TRUTH for the site.
// This file IS the edit surface: commit-able, reviewable, and only you can push it.
// To edit: change it directly, or use index.html#admin (edit → "Export data.js") and replace this file, then git push.
window.PORTFOLIO_DATA = [
  {
    "id": 1,
    "cat": "Security / CTF",
    "name": "ctf-platform",
    "desc": "CTF competition platform: teams, challenge CRUD, flag validation, leaderboard.",
    "stack": "Go (Gin/GORM), PostgreSQL (Neon), Redis (Upstash), Next.js 16 + React 19 + TS",
    "status": "Paused",
    "group": "main",
    "link": "",
    "ai": false,
    "case": {
      "problem": "Most CTF tooling is single-player jam bait; nothing served persistent teaching teams with challenge CRUD and clean flag validation.",
      "approach": "Go (Gin/GORM) API with Redis (Upstash) leaderboards and a Next.js 19/React front end; native flag hashing and per-team scoring carried ~70% of the feature set.",
      "outcome": "Paused at ~70% when the exec-sandbox idea moved to polyglot-microservices. Stays as the reference design for a faster v2."
    }
  },
  {
    "id": 2,
    "cat": "Web Full-Stack",
    "name": "Smart-Rent-System",
    "desc": "Airbnb-like rental platform: listings, map, chat, reviews, bookings, OAuth.",
    "stack": "MERN + Redux, Socket.io, Cloudinary, Leaflet, Passport/JWT/OAuth",
    "status": "Finished",
    "group": "main",
    "link": "",
    "ai": false,
    "case": {
      "problem": "Airbnb clones are everywhere, but none fit the local rental market where landlord verification decides trust.",
      "approach": "MERN + Redux with Leaflet maps, Socket.io chat, Cloudinary media, Passport/OAuth — one booking·review·chat flow end to end.",
      "outcome": "Shipped Phase 1 as the first of a 3-generation rental suite; the map + chat core carried straight into Smart-Thikana v2 and RentMatch v3."
    }
  },
  {
    "id": 3,
    "cat": "Web Full-Stack",
    "name": "Smart-Thikana",
    "desc": "Bangladesh house-rental web app, govt tax-key landlord verification.",
    "stack": "TypeScript, gov API integration, reputation systems",
    "status": "In progress",
    "group": "main",
    "link": "",
    "ai": false
  },
  {
    "id": 4,
    "cat": "Web Full-Stack",
    "name": "Document Management System",
    "desc": "Doc management with PDF generation + email.",
    "stack": "Express, Mongoose, pdfmake, Nodemailer, React 19, Vite 7",
    "status": "Finished",
    "group": "completed",
    "link": "",
    "ai": false
  },
  {
    "id": 5,
    "cat": "AI / Agents",
    "name": "LocalBrain",
    "desc": "Local API bridge: proxies a ChatGPT browser session as Anthropic/OpenAI/MCP backend.",
    "stack": "Playwright automation, SSE network-tap, FastAPI, MCP protocol, 99 offline tests",
    "status": "Ongoing",
    "group": "main",
    "link": "",
    "ai": true,
    "case": {
      "problem": "ChatGPT's browser chat can't be called programmatically — every local project wanted an LLM API with no key.",
      "approach": "Playwright drives a logged-in ChatGPT tab; an SSE network-tap streams its output into an Anthropic/OpenAI/MCP-shaped endpoint via FastAPI. 99 offline tests pin the contract.",
      "outcome": "LocalBrain proxies the browser session itself, so local models stay optional — and any MCP-aware agent tool can consume it."
    }
  },
  {
    "id": 6,
    "cat": "AI / Agents",
    "name": "Organizational Agentic Workflow",
    "desc": "Hierarchical multi-agent “AI company” design + deterministic context-compiler.",
    "stack": "Multi-agent orchestration, MiniSearch, TypeScript",
    "status": "Ongoing",
    "group": "main",
    "link": "",
    "ai": true
  },
  {
    "id": 7,
    "cat": "AI / Agents",
    "name": "Chef Alaadin",
    "desc": "AI recipe recommender from on-hand ingredients.",
    "stack": "Mistral API, Pollinations image gen, React",
    "status": "Finished",
    "group": "completed",
    "link": "",
    "ai": true
  },
  {
    "id": 8,
    "cat": "Backend / Microservices",
    "name": "RentMatch",
    "desc": "Rental matching: Go microservices + Expo RN mobile (swipe feed, dashboard).",
    "stack": "Go (lib/pq, godotenv), Expo RN, Supabase auth/PG, OpenAPI (orval)",
    "status": "Ongoing",
    "group": "main",
    "link": "",
    "ai": false
  },
  {
    "id": 9,
    "cat": "Backend / Microservices",
    "name": "polyglot-microservices",
    "desc": "Polyglot code-execution + CTF platform; isolated K8s exec environments.",
    "stack": "C++, Kubernetes, zero-trust, runtime isolation",
    "status": "In progress",
    "group": "main",
    "link": "",
    "ai": false
  },
  {
    "id": 10,
    "cat": "Backend / Microservices",
    "name": "debian-browser-terminal",
    "desc": "Dockerized Debian exposed as browser-accessible terminal.",
    "stack": "Docker, nginx, supervisord, git-sync",
    "status": "Finished",
    "group": "completed",
    "link": "",
    "ai": false
  },
  {
    "id": 11,
    "cat": "Tooling / Scraping / Scripting",
    "name": "DataForge",
    "desc": "Desktop GUI scraper-builder: config, field mapping, cleansing DSL, CSV/JSON export.",
    "stack": "Go, Python CustomTkinter (proto), DSL design",
    "status": "Finished",
    "group": "main",
    "link": "",
    "ai": false
  },
  {
    "id": 12,
    "cat": "Tooling / Scraping / Scripting",
    "name": "Apify my-event-scrapers",
    "desc": "Apify Actor scraping public events calendar.",
    "stack": "Apify SDK, Playwright, Crawlee, TypeScript",
    "status": "In progress",
    "group": "hobby",
    "link": "",
    "ai": false
  },
  {
    "id": 13,
    "cat": "Tooling / Scraping / Scripting",
    "name": "mdToHtml_converter",
    "desc": "Markdown→HTML static-site generator via bash/sed.",
    "stack": "Bash, sed/regex, template engines",
    "status": "In progress",
    "group": "hobby",
    "link": "",
    "ai": false
  },
  {
    "id": 14,
    "cat": "Tooling / Scraping / Scripting",
    "name": "startech.wuaze",
    "desc": "Selenium scraper + uploader for BD e-commerce (research artifact).",
    "stack": "Selenium, pandas, Jupyter, browser upload automation",
    "status": "In progress",
    "group": "hobby",
    "link": "",
    "ai": false
  },
  {
    "id": 15,
    "cat": "Tooling / Scraping / Scripting",
    "name": "FB scrap",
    "desc": "FB group post scraper + LLM-structured parsing to CSV (research artifact).",
    "stack": "Playwright (logged-in), Go + Python parsers, Groq (llama)",
    "status": "In progress",
    "group": "hobby",
    "link": "",
    "ai": true
  },
  {
    "id": 16,
    "cat": "Infra / DevOps",
    "name": "Cloudflare Tunneling",
    "desc": "FastAPI + WebSocket realtime multiplayer arena over CF tunnel.",
    "stack": "Cloudflare Tunnel, WebSocket pub/sub, FastAPI async",
    "status": "In progress",
    "group": "hobby",
    "link": "",
    "ai": false
  },
  {
    "id": 17,
    "cat": "Code-Recording",
    "name": "Scrimba Feature Clone",
    "desc": "Browser code recording/replay teaching tool.",
    "stack": "Monaco Editor, MediaRecorder, audio/video sync",
    "status": "In progress",
    "group": "hobby",
    "link": "",
    "ai": false
  },
  {
    "id": 18,
    "cat": "Realtime / Chat",
    "name": "chatapp",
    "desc": "Multi-file HTTP chat server with sessions.",
    "stack": "Python http.server, SQLite, request routing",
    "status": "In progress",
    "group": "hobby",
    "link": "",
    "ai": false
  },
  {
    "id": 19,
    "cat": "Realtime / Chat",
    "name": "chatcallapp",
    "desc": "HTTP chat: hmac-session cookies, SQLite, WebRTC-style signaling (120s TTL).",
    "stack": "Python, SQLite, hmac secure cookies, signaling",
    "status": "In progress",
    "group": "hobby",
    "link": "",
    "ai": false
  }
];