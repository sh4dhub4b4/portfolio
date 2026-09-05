---
title: Portfolio Knowledge Base
type: index
created: 2026-09-05
tags: [portfolio, knowledge-base, map]
---

# Portfolio Knowledge Base — Obsidian Map

> Obsidian-style note for the mapped project files. Wikilinks `[[...]]` render as nodes
> in the Obsidian graph. Source of truth: [[final_projects_list]], [[projects_context_map]],
> [[collected_projects]].

## Clusters

```mermaid
graph TD
  CFT[["ctf-platform (D1)"]] --> POLY[["polyglot-microservices (A1)"]]
  POLY --> DEB[["debian-browser-terminal (A3)"]]
  CFT --> FBS[["FB scrap (F5)"]]

  SRS[["Smart-Rent-System (B3)"]] --> THI[["Smart-Thikana (A4)"]]
  THI --> RM[["RentMatch (E1)"]]
  RM --> CFT

  CHEF[["Chef Alaadin (A10)"]] --> LB[["LocalBrain (C1)"]]
  LB --> OAW[["Organizational Agentic Workflow (F4)"]]

  MD[["mdToHtml (B5)"]] --> ST[["startech.wuaze (B4)"]]
  ST --> SA[["ScraperApp/DataForge (D4)"]]
  SA --> AP[["Apify event-scrapers (G1)"]]

  CHAT[["chatapp / chatcallapp (O1/O2)"]] --> SRS[["Smart-Rent-System (B3)"]]
```

## Project notes (wikilinks)

### Security / CTF
- [[ctf-platform]] — Go/Next.js CTF platform (paused, ~70%)
- [[polyglot-microservices]] — C++/K8s sandboxed code execution
- [[debian-browser-terminal]] — Docker Debian in the browser
- [[FB scrap]] — FB posts → Go+Groq structured CSV

### Web Full-Stack
- [[Smart-Rent-System]] — MERN Airbnb-style rental (SWoC OSS)
- [[Smart-Thikana]] — BD housing w/ gov tax-key verification
- [[Document Management System]] — doc mgmt + PDF/email (Express/Mongo)

### AI / Agents
- [[Chef Alaadin]] — AI recipe recommender (Mistral/pollinations)
- [[LocalBrain]] — agent-gpt session → MCP/OpenAI API proxy
- [[Organizational agentic workflow]] — multi-agent routing + context compiler (TS/MiniSearch)

### Computer Vision / AR
- Interested in similar exploration: hand-tracked AR effects / computer vision (OpenCV,
  MediaPipe) — exploration only, **not authored**.

### Backend / Microservices / Mobile
- [[RentMatch]] — Go microservices + Expo RN rental matching
- [[Cloudflare tunneling]] — FastAPI WebSocket arena over CF tunnel (in progress)

### Tooling / Scraping
- [[ScraperApp]] — Go GUI scraper builder w/ cleaning DSL
- [[Apify my-event-scrapers]] — TS/Crawlee event Actor (in progress)
- [[startech.wuaze]] — Selenium e-commerce uploader (in progress, ⚠ hardcoded creds)
- [[mdToHtml_converter]] — bash/sed markdown→html (in progress)

### Code-Recording
- [[Scrimba feature clone]] — Monaco + MediaRecorder teaching tool (in progress)

### Realtime / Chat (OnlineGDB — new)
- [[chatapp]] — Python HTTP chat server w/ sessions + SQLite (in progress)
- [[chatcallapp]] — hmac-session cookies + WebRTC-style signaling (in progress)

---

## Effective context (per project — see [[projects_context_map]] for the full relation graph)

- **[[ctf-platform]]**: auth/teams/challenges/flag validation/leaderboard; Go+Gin+GORM+Redis. *(paused ~70%)*
- **[[polyglot-microservices]]**: zero-trust K8s runtime isolation for code execution; C++ executors. *(in progress)*
- **[[debian-browser-terminal]]**: nginx/supervisord/git-sync container→browser tunnel.
- **[[FB scrap]]**: Playwright login-session scraping + Go/Groq structured parsing (⚠ TOS-grey). *(in progress)*
- **[[Smart-Rent-System]]**: Redux+Socket.io+Cloudinary+Leaflet+Passport+Joi+Helmet+Docker; most mature web build.
- **[[Smart-Thikana]]**: gov API trust layer, division→district→thana modeling. *(in progress)*
- **[[Document Management System]]**: Express/Mongoose/pdfmake/Nodemailer/React19/Vite7; spec-driven.
- **[[Chef Alaadin]]**: LLM + image-gen API chaining in React.
- **[[LocalBrain]]**: Playwright session proxy → Anthropic/OpenAI/MCP endpoints; SSE tap; 99 tests.
- **[[Organizational agentic workflow]]**: deterministic context compiler (MiniSearch) w/ provenance.
- **[[RentMatch]]**: 2 Go services + Expo RN swipe UX + Supabase + orval codegen; cold-start product.
- **[[Cloudflare tunneling]]**: WebSocket pub/sub realtime over CF Tunnel. *(in progress)*
- **[[ScraperApp]]**: visual scraper builder + formula DSL + CSV/JSON export (Go; Python proto superseded).
- **[[Apify my-event-scrapers]]**: Apify SDK + Crawlee Actor for public events. *(in progress)*
- **[[startech.wuaze]]**: Selenium bulk browser data-entry; creds leak — fix before sharing. *(in progress)*
- **[[mdToHtml_converter]]**: sed/bash pipeline → static site. *(in progress)*
- **[[chatapp]]**: Python http.server + SQLite; sessions, request routing. *(in progress)*
- **[[chatcallapp]]**: hmac session cookies + WebRTC-style signaling (120s TTL). *(in progress)*

---

## Usage
- Open this folder in Obsidian as a vault → graph view shows the clusters.
- The two files [[projects_context_map]] and this note are the **knowledge base** for the
  portfolio build phase. `collected_projects.md` = raw evidence; `final_projects_list.md` =
  the vetted list.