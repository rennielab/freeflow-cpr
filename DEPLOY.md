# FreeFlow CPR — Deploy Handoff

Hand this file (and the whole project folder) to Claude Code or Cowork. Everything they need is below.

---

## What this is

A clickable hi-fi prototype of **FreeFlow CPR**, a Winner Foundation initiative. Static site, zero build step, designed to deploy to Vercel via GitHub and open on a phone.

## What I need you to do

1. Push this folder to a new private GitHub repo named `freeflow-cpr`.
2. Deploy that repo to Vercel.
3. Send me the production URL.

That's it. Don't modify any source files.

---

## Step 1 — Push to GitHub

From the project root:

```bash
git init
git add .
git commit -m "FreeFlow CPR — initial prototype"
git branch -M main
```

Then create the repo and push. If the GitHub CLI is installed:

```bash
gh repo create freeflow-cpr --private --source=. --remote=origin --push
```

If not, create the repo manually at <https://github.com/new>:
- Name: `freeflow-cpr`
- **Private**
- Do NOT add a README, .gitignore, or license (we already have them)

Then:

```bash
git remote add origin https://github.com/<username>/freeflow-cpr.git
git push -u origin main
```

## Step 2 — Deploy to Vercel

Easiest path — Vercel dashboard:

1. Go to <https://vercel.com/new>
2. Import the `freeflow-cpr` GitHub repo
3. **Framework Preset:** Other
4. **Build Command:** leave blank
5. **Output Directory:** leave blank
6. **Install Command:** leave blank
7. Click **Deploy**

~30 seconds later you'll get a URL like `https://freeflow-cpr-xxx.vercel.app`.

Or via CLI:

```bash
npx vercel --yes        # first deploy
npx vercel --prod       # promote to production
```

## Step 3 — Verify

Open the production URL. You should land on the **FreeFlow CPR onboarding screen**:
- Coast aerial photo background
- Winner Foundation logo (top-left)
- Big wordmark: "FreeFlow CPR" (CPR in sand colour)
- Caption: "A Winner Foundation initiative"
- Two buttons: "Create account" and "I already have an account"

Send me the URL when it's live.

---

## Why no build step?

- React 18 (UMD) + Babel-standalone are loaded from a CDN in `FreeFlowCPR.html`
- All JSX is transpiled in the browser
- `vercel.json` already rewrites `/` → `/FreeFlowCPR.html`
- `manifest.webmanifest` configures the PWA so users can Add to Home Screen
- `.gitignore` excludes the screenshots/uploads/notes folders

## Known caveats (don't fix)

- The **Coach (Dave)** screen calls `window.claude.complete()`, which only exists in the design tool. In production it shows a graceful fallback. Leave as-is.
- All other 11 screens are fully wired and self-contained.

## Files of note

```
FreeFlowCPR.html      # entry point
app.jsx               # router
screens/              # 12 screens
media/                # photography + winner-logo.png
styles.css
manifest.webmanifest  # PWA manifest
vercel.json           # routing config
.gitignore
README.md             # human-friendly project intro
```
