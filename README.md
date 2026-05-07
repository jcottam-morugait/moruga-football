# 🏈 Football — Moruga IT Checklist

A daily operations checklist tool for the Moruga IT managed services team. Tracks daily, weekly, and monthly tasks with full audit history, technician notes, incident logging, and shift handoff reporting.

---

## Features

- **Daily / Weekly / Monthly** tabbed checklists
- **Task audit trail** — logs who completed each task, when, status, reason if skipped, and notes
- **Technician Notes** — timestamped notes per tech, persisted across sessions
- **Incident Log** — quick timestamped incident entries per shift
- **Pass the Football** — generates a full handoff report to copy into a ticket or Teams message
- **Full History view** — filterable table of all task log entries
- **Export** — Checklist status CSV, full history CSV, and print-to-PDF report
- **Add / Edit / Delete** sections and items inline — no code changes needed
- **Priority tags** — Critical / High / Normal on every item

---

## Project Structure

```
moruga-football/
├── index.html          ← Main app entry point
├── src/
│   ├── styles.css      ← All styling
│   └── app.js          ← All application logic and data
├── docs/
│   └── SETUP.md        ← Hosting & deployment guide
├── .gitignore
├── package.json
└── README.md
```

---

## Quick Start (Local)

Just open `index.html` in any modern browser. No build step, no dependencies, no server required for local use.

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/moruga-football.git
cd moruga-football

# Open directly
open index.html        # macOS
start index.html       # Windows
```

---

## Hosting on GitHub Pages (Recommended)

1. Push this repo to GitHub
2. Go to **Settings → Pages → Source → main branch → / (root)**
3. Save — GitHub will publish to `https://YOUR_USERNAME.github.io/moruga-football`
4. Add as a **Teams tab**: Teams channel → **+** → Website → paste the URL

See [`docs/SETUP.md`](docs/SETUP.md) for the full step-by-step guide.

---

## Data Storage

Currently uses **localStorage** in the browser. History and notes persist on each tech's machine. 

For shared history across all techs, the next step is wiring to a backend:
- **Microsoft Graph API + SharePoint Lists** (recommended — already in your M365 tenant)
- **Supabase** (free hosted Postgres)
- **Node.js + SQLite** (self-hosted on your own server)

See [`docs/SETUP.md`](docs/SETUP.md) for the SharePoint backend guide.

---

## Customizing Checklists

All tasks and sections are defined at the top of `src/app.js` in the `CATS` object. You can:
- Edit items directly in the UI (click the ✎ pencil icon)
- Add new items using the **+ Add custom check** row at the bottom of each section
- Add new sections using the **+ Add Section** button at the bottom of each tab
- Delete items or sections using the 🗑 delete buttons

Changes made in the UI are **not** saved back to `app.js` — they live in localStorage. To make permanent changes to the default checklist, edit the `CATS` object in `src/app.js`.

---

## Tech Stack

- Vanilla HTML / CSS / JavaScript — zero frameworks, zero build tools
- Google Fonts (Barlow Condensed, Share Tech Mono, Barlow)
- localStorage for persistence (upgradeable to any backend)

---

## License

Internal use — Moruga IT. Not for public distribution.
