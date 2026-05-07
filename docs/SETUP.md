# Setup & Deployment Guide

## Option 1 — GitHub Pages + Teams Tab (Recommended)

### Step 1: Create GitHub Account & Repository

1. Go to [github.com](https://github.com) and sign up for a free account
2. Click **New repository** (green button top right)
3. Name it: `moruga-football`
4. Set to **Public** (required for free GitHub Pages)
5. Click **Create repository**

### Step 2: Upload the Project Files

**Option A — GitHub web interface (no Git required):**
1. On your new repo page click **uploading an existing file**
2. Drag and drop all project files maintaining the folder structure:
   - `index.html`
   - `src/styles.css`
   - `src/app.js`
   - `README.md`
3. Click **Commit changes**

**Option B — Git command line:**
```bash
cd moruga-football
git init
git add .
git commit -m "Initial commit — Moruga IT Football"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/moruga-football.git
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. In your repository go to **Settings**
2. Scroll to **Pages** in the left sidebar
3. Under **Source** select **Deploy from a branch**
4. Branch: **main** | Folder: **/ (root)**
5. Click **Save**
6. Wait 2–3 minutes then visit:
   `https://YOUR_USERNAME.github.io/moruga-football`

### Step 4: Add as a Teams Tab

1. Open Microsoft Teams
2. Go to your IT team channel
3. Click **+** (Add a tab) at the top
4. Search for **Website**
5. Tab name: `Football`
6. URL: `https://YOUR_USERNAME.github.io/moruga-football`
7. Click **Save**

Every tech on the team now has the Football pinned in Teams.

### Step 5: Updating the Checklist

Whenever you make changes to the files:
```bash
git add .
git commit -m "Added telephony checks to daily tab"
git push
```
GitHub Pages auto-deploys in ~2 minutes. Everyone gets the update next time they refresh.

---

## Option 2 — IIS on an Internal Server

If you prefer to keep it fully internal on your network:

1. Open **IIS Manager** on a server you manage
2. Right-click **Sites → Add Website**
   - Site name: `Football`
   - Physical path: folder containing your project files
   - Port: pick an available port (e.g. 8080)
3. Copy the project files to that physical path
4. Browse to `http://SERVERNAME:8080`
5. Share that URL with your team via Teams or email

**To update:** just copy the changed files to the physical path folder.

---

## Option 3 — SharePoint + Microsoft Graph Backend

This replaces localStorage with SharePoint Lists so all techs share the same live history.

### Prerequisites
- Microsoft 365 tenant with SharePoint
- Azure AD (Entra ID) access to register an app
- Basic familiarity with Azure Portal

### Step 1: Register App in Azure AD

1. Go to [portal.azure.com](https://portal.azure.com)
2. Navigate to **Azure Active Directory → App registrations → New registration**
3. Name: `Moruga IT Football`
4. Supported account types: **Single tenant**
5. Redirect URI: **Single-page application (SPA)** → enter your hosted URL
6. Click **Register**
7. Copy **Application (client) ID** and **Directory (tenant) ID**

### Step 2: Add API Permissions

1. In your app registration go to **API permissions**
2. **Add a permission → Microsoft Graph → Delegated**
3. Add: `Sites.ReadWrite.All` and `Lists.ReadWrite.All`
4. Click **Grant admin consent for [your org]**

### Step 3: Create SharePoint Lists

On your SharePoint site create two lists:

**List 1: FootballHistory**
| Column | Type |
|--------|------|
| Title (rename to TaskKey) | Single line |
| TaskLabel | Single line |
| TabName | Single line |
| SectionName | Single line |
| TechName | Single line |
| Status | Single line |
| Reason | Multiple lines |
| Note | Multiple lines |
| EntryTime | Single line |

**List 2: FootballChecks**
| Column | Type |
|--------|------|
| Title (rename to TaskKey) | Single line |
| CheckState | Single line |

**List 3: FootballNotes**
| Column | Type |
|--------|------|
| Title (rename to NoteId) | Single line |
| TechName | Single line |
| NoteText | Multiple lines |
| EntryTime | Single line |

### Step 4: Update app.js

Add your credentials at the top of `src/app.js`:
```javascript
var GRAPH_CONFIG = {
  clientId: 'YOUR_CLIENT_ID',
  tenantId: 'YOUR_TENANT_ID',
  siteUrl: 'https://YOURTENANT.sharepoint.com/sites/IT'
};
```

The app can then be updated to call Graph API instead of localStorage.
Contact your Claude assistant to generate the updated app.js with full Graph API integration once you have these credentials.

---

## Keeping the Football Updated

When you add new checklist items or sections via the UI, those changes live in localStorage only. To make them permanent defaults for new users:

1. Open `src/app.js` in VS Code
2. Find the `CATS` object near the top
3. Add your new items/sections to the appropriate tab array
4. Save, commit, and push to GitHub

---

## Troubleshooting

**Sections and tasks not showing:**
- Make sure you're opening `index.html` through a web server, not directly from the file system via `file://` on a remote share
- Use GitHub Pages, IIS, or any HTTP server
- Do not open via SharePoint document library — use an embedded page or Teams tab

**History not persisting:**
- localStorage is tied to the browser and domain — same URL must be used every time
- Clearing browser cache/cookies will wipe localStorage
- For persistent shared history, use the SharePoint backend (Option 3 above)

**Teams tab shows blank page:**
- Check that the URL is HTTPS (GitHub Pages provides this automatically)
- Some orgs block external URLs in Teams tabs — check with your M365 admin
- If blocked, use the IIS option and host internally
