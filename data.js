// adnan/OS — Unified Portfolio & Resume Data. THIS IS THE SOURCE OF TRUTH.
// This single source of truth powers:
// 1. The static web portfolio
// 2. The desktop OS environment & apps
// 3. The client-side dynamic PDF resume (adnan_resume.pdf)
// 4. The LaTeX export (adnan_resume.tex)

window.PORTFOLIO_PROFILE = {
  name: "Adnan Sami",
  title: "Developer & Security Enthusiast",
  headline: "Full-stack developer — security tooling, rental-marketplace platforms, AI agents",
  location: "Dhaka 1212, Bangladesh",
  phone: "+88 01848130253",
  email: "20020110imas@gmail.com",
  github: "github.com/sh4dhub4b4",
  githubUrl: "https://github.com/sh4dhub4b4",
  linkedin: "linkedin.com/in/adnan-sami-7993b7332",
  linkedinUrl: "https://www.linkedin.com/in/adnan-sami-7993b7332",
  summary: "Computer Science undergraduate (GPA 3.95/4.00, BOSS Award) and AWS Certified Cloud Practitioner. Full-stack developer in Golang, React, and Python with a focus on microservices architecture, agentic AI tooling, and web security. Builds range from CTF platforms and code-execution systems to React Native mobile products and rental-marketplace websites. Gold badge holder on HackerRank and LeetCode.",
  education: [
    {
      institution: "University of Information Technology Sciences (UITS)",
      location: "Dhaka",
      degree: "B.Sc. in Computer Science & Engineering",
      period: "Autumn 2023 — Present",
      gpa: "GPA: 3.95/4.00",
      awards: "BOSS Award (Autumn 2023); Champion — Logicraft 2024"
    },
    {
      institution: "Uttara High School and College",
      location: "Dhaka",
      degree: "Higher Secondary Certificate (HSC)",
      period: "2021"
    }
  ],
  skills: [
    { category: "Languages", items: "Golang, Python, C++, Java, JavaScript, TypeScript, SQL" },
    { category: "Frontend/UX", items: "React.js, Next.js, Redux, Vite, Tailwind CSS" },
    { category: "Mobile", items: "React Native (Expo), Flutter" },
    { category: "Backend", items: "Gin, FastAPI, Flask, Express, Supabase, Clerk, Redis, PostgreSQL (Neon), Render" },
    { category: "Infra", items: "Docker, Kubernetes, Nginx, Cloudflare Tunnel, Git/GitHub Actions" },
    { category: "AI/Agents", items: "MCP, Playwright, agent orchestration, LLM API integration (Mistral, Groq)" },
    { category: "Concepts", items: "Data Structures, Algorithms (DSU, Segment Trees), Cybersecurity (CTF), Microservices" }
  ],
  experience: [
    {
      company: "Inovace Technologies Ltd",
      location: "Dhaka",
      role: "Intern",
      period: "Mar 2025 — May 2025",
      bullets: [
        "Designed product schematics and implemented QA procedures improving assembly accuracy.",
        "Collaborated with engineering teams to meet production goals."
      ]
    },
    {
      company: "UITS Cyber Security Wing",
      location: "Dhaka",
      role: "Member",
      period: "Nov 2023 — Present",
      bullets: [
        "Mentored new members in CTF strategies and web security.",
        "Managed collaborations with external university cybersecurity clubs."
      ]
    }
  ],
  achievements: [
    "AWS Certified Cloud Practitioner (2026)",
    "Finalist — MIST Hackathon (2025)",
    "Champion — Logicraft (UITS Skillathon, 2024)",
    "BOSS Award — Best Outstanding Student, Autumn Semester (2023)",
    "Top 10 — UITS Cyber Security Contest (2023)",
    "Gold badge — HackerRank, LeetCode"
  ],
  languages: "English: Fluent • Bangla: Native"
};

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