# adnan/OS — Editor & Customization Guide

This page powers **adnan/OS** — the desktop-style portfolio at https://sh4dhub4b4.github.io/portfolio/.
Everything is a single file at the repo root: **`index.html`** (the whole OS, landing page, games, and resume are in there) plus **`data.js`** (the content/data you edit most often).

All the code is plain JavaScript with **zero dependencies**. If you can edit a text file with Notepad, you can customize this site.

---

## 1. Anatomy of the repo

| File | What it is | Edit how often? |
|---|---|---|
| `index.html` | The entire OS + landing page + games + resume generator | When adding features/customizing |
| `data.js` | Projects dataset (JSON) — the main content surface | **Every project change** |
| `EDITOR.md` | This guide | Never (it's a tutorial) |
| `README.md` | Repo readme | Rarely |
| `adnan_resume.tex` | LaTeX source of the resume | For your own use (admin only) |
| `wasm/`, `.gitignore` | Demo shell-flash binary + ignore rules | Rarely |

> **Deploying a change**: edit → save → `git add -A && git commit -am "msg" && git push`. GitHub Pages publishes the main branch automatically; wait ~60–90 s and hard-refresh the site.

---

## 2. Editing projects — the most common task

Open `data.js`. Each project is one JSON object:

```js
{
  "id": 3,
  "name": "ctf-platform",
  "group": "main",            // "main" | "completed" | "hobby"
  "status": "Finished",
  "cat": "Security / CTF",    // single string
  "case": "landing-project-1",
  "desc": "one-liner you write",
  "stack": "Go · WebAssembly · PostgreSQL",
  "approach": "how you built it (used in the editor + resume)",
  "outcome": "what you learned"
},
```

Rules that matter:

- **`id`** must be unique (it's the primary key everywhere).
- **`group`** decides where it shows: `main` → featured projects grid, `completed` → "Also completed", `hobby` → hobby/learning section.
- **`case`** is used by the landing-page "featured 3" — set it to `landing-project-N` (1,2,3) to pin which project the homepage front-and-center tiles show. Never assign the same N to two projects.
- **`cat`** is a plain string. Add it to `CATS` and `CAT_BLURBS` inside `index.html` (search `const CATS`) if you want the landing filter tab to show it and a description next to it.

> **The built-in editor**: in the OS, press `Start` → **＋ new project** (only visible when you're logged in as owner), or add `?admin` to the URL so the arm icon appears in the top-right. Save a project there and the OS shows you the generated `data.js` chunk to paste into the file. The file remains the source of truth — the editor is a generator, not a database.

---

## 3. Editing text

Everything text lives in `index.html`. Search for these to find each spot:

- **Hero name/tagline** — search `ADNAN` / `FULL-STACK DEVELOPER` near the top of the `<script>`.
- **About panel** — search `about` inside `bodyFor` (look for `About me —`);
- **Writings / essays** — search `const ESSAYS`; each entry is `["projectId", "Title", "one line"]`.
- **Terminal marketing lines** — search `CMD_*` / `slogans`; one line is shown each visit.
- **Terminal commands** — search `CMDS`; edit labels/help, bump `cmdVersion`+`catalogVersion` after changes. `help`, `about`, `projects`, `open`, `theme`, `wall`, `ls`, `resume`, `clear`, `whoami` are implemented in `runCmd`.
- **Resume** — see section 6.

---

## 4. Theming (colors, wallpaper, fonts)

The OS has dark-window theming and a light landing page.

- **OS accent / window colors** — search `ACCENTS` at the top of the script. Each entry is `[name, accent color, panel rgb, panel rgb(2)]` and drives the whole OS skin. A lock next to the accent in Settings marks your custom theme (an accent named literally `custom`).
- **Wallpaper** — search `const WALLS` — it's a list of `[<CSS gradient>, <name>]`. Add your own with any CSS `background` value. Scroll/stop on the wallpaper (or right-click → **Rotate wallpaper**, or `wall` in the terminal). Your choice is remembered.
- **Landing colors / fonts** — in the `<style>` block: `:root` near the top holds landing CSS vars (`--acc`, `--bg`, `--term` fonts, etc.). The hero 3D cloud scene reads `--acc` and `--acc2` — changing them reaccents the canvas. Fonts are hardcoded system stacks; the tilde/underscore accents come from the `--font` variable.
- **Boot easter egg** — search `keydown` + `heimatlan` / the Konami boot sequence if you want to rename it; the boot logo `adnan/OS` is its own div.

---

## 5. Games

Four window-apps live in `index.html` under the section `/* ================= games + file explorer ================= */`:

| Game | Function | How to tweak |
|---|---|---|
| **Snake** | `gsnakeState` | Speed = `acc < 115` (smaller = faster). Grid = `N=20`. |
| **2048** | `g2048State` | Tile colors in `COL`, board always `4×4`. |
| **Simon** | `simonState` | Flash speed `520` / `420`, pad colors in the `bodyFor` markup. |

The engine is shared: a single `requestAnimationFrame` loop (`gameLoop`) calls each window's `tick()` + `draw()`; keyboard input is routed through `activeGame` to the focused game window's `fn(e)` handler (return `true` = handled).

- **Add a game**: give it a kind starting with `g`, add a case to `bodyFor`, a `SZ` entry, a glyph + desktop entry in `renderIcons.apps`, a `start` menu entry in `appMenu`, and an `initGame` hook in `renderWin`. ~15 lines total — the Snake factory is a good template.

## 6. Files app

Open **Files** on the desktop (or Start → Files). It's a **read-only preview** of what's committed in the repo: `data.js`, `EDITOR.md`, `README.md`, `index.html`. Click a filename to preview it. Browse the live `data.js` here to double-check a published edit.

- The file list is the `FILES` array at the bottom of the games section. Add an entry (name + tooltip) to expose another committed, text-based file.
- Files that exist only locally (like the LaTeX resume) show a "not committed" notice — that's intentional, keep those out of the visitor-facing file list.

## 7. Resume — PDF for visitors, LaTeX for you

The resume has **two tiers**:

- **Visitors**: the prominent **Download resume (PDF)** buttons, `Resume` in the nav, footer link, and terminal `resume` generate a clean single-page **PDF on the fly** — no libraries, written by hand inside `downloadPdf()` (A4, filters your projects by group, auto-paginates). No file to maintain.
- **Admin (only when signed in)**: `?admin` turns the same places into **LaTeX** download links instead (`downloadTex()` writes `adnan_resume.tex`). Edit `adnan_resume.tex` freely — that's your master copy.

To change what appears on the PDF: edit the section headers/sizes inside `downloadPdf()` (search `bd("SELECTED PROJECTS"`).

## 8. Adding a whole new app

1. **`bodyFor`** — add `if(w.kind==="myapp")return ['…html…']`.
2. **`SZ(kind)`** — give it a window size.
3. **`renderIcons`** — add a `glyph.myapp` shortcut icon (`IC('<svg path>')`) and push `["myapp","My App",glyph.myapp,<hue>]` onto `apps`.
4. **`openApp` map** — add `myapp:"My App"` so desktop double-click works.
5. **`appMenu`** — add a Start-menu row.
6. (optional) **behavior** — use the `wire` / `initX` hooks in `renderWin`, the same way the games do.

---

## 9. Housekeeping

- **Testing locally**: `cd` into the repo and run `python -m http.server 8123 --bind localhost`, then open http://localhost:8123. Note: it must be served over HTTP — opening `index.html` straight from disk blanks the OS (the site is data-URL checked).
- **Saved preferences** live in `localStorage` (`adnanos_v1`). Clear site data in DevTools if a theme/wallpaper looks stuck.
- **Never commit secrets.** Nothing here calls an external API or sends data anywhere; keep it that way.
- Type `help` in the terminal to see the full command catalog.

## 10. The admin lock (who can edit projects)

The admin surface (`?admin` arm icon, ＋ new project) used to open for anyone who appended `#admin` to the URL. It's now password-protected:

- Go to `https://sh4dhub4b4.github.io/portfolio/#admin` → you're asked for a **passcode**.
- **Default passcode: `adnan-mint`** (lowercase). Once entered, admin stays unlocked for that browser tab until you close it.
- Guests who type a wrong passcode just get "Wrong passcode." — they can't create, edit, delete, or export projects.

**Changing the passcode**: in `index.html`, search `ADMIN_HASH` — it holds the SHA-256 hex of the passcode (so the passcode itself never appears in the source). To set a new one, compute its SHA-256 and paste it in. Any terminal powershell one-liner:

```powershell
$m=[Security.Cryptography.SHA256]::Create().ComputeHash([Text.Encoding]::UTF8.GetBytes("your-new-passcode")); ($m|ForEach-Object{$_.ToString("x2")}) -join ""
```

and a browser one-liner (DevTools console):

```js
(async()=>{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("your-new-passcode"));console.log([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join(""));})()
```

> **Honest limitation**: this site is a static page on GitHub Pages — there's no server, so the check happens in your browser. A determined attacker who reads the source can technically bypass the gate by editing `owner` in DevTools. This stops casual visitors (which is what the complaint was about). If you ever need a lock that can't be bypassed client-side, that requires a real backend/login — say the word and I'll show you the options (a tiny Supabase/Auth0 login, or a forms-based contact in the meantime).

That's the whole surface. Most edits are "change a string in `data.js` or `index.html` → push → refresh".