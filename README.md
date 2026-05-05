# FreeFlow CPR

Clickable hi-fi prototype for **FreeFlow CPR**, a Winner Foundation initiative.

This repo is a **zero-build static site** designed to deploy to Vercel and open on a phone.

## Deploy to Vercel via GitHub

1. **Push this repo to GitHub.**
   ```bash
   git init
   git add .
   git commit -m "FreeFlow CPR prototype"
   git branch -M main
   git remote add origin https://github.com/<your-user>/<repo>.git
   git push -u origin main
   ```

2. **Import to Vercel.**
   - Go to <https://vercel.com/new>
   - Pick the GitHub repo.
   - **Framework Preset:** Other
   - **Build Command:** *(leave blank)*
   - **Output Directory:** *(leave blank)*
   - Click **Deploy**.

3. **Open the URL on your phone.** Vercel gives you something like `https://freeflow-cpr-xxx.vercel.app`. The site auto-redirects `/` → `/FreeFlowCPR.html`.

## Phone tips

- The prototype is designed mobile-first — open it on your phone in Safari/Chrome.
- For a full-screen feel: in iOS Safari, tap **Share → Add to Home Screen**. The web app manifest (`manifest.webmanifest`) gives it a proper icon, name, and standalone launch.
- The app starts on Onboarding — swipe through to reach Home and the rest of the screens.
- Coach (Dave) needs a live AI runtime that doesn't exist in production yet — it shows a graceful demo response instead of crashing.

## What's in the box

12 interactive screens:

- **Onboarding · Login** — welcome → mission → course pick
- **Home** — daily entry: Stay Sharp, course filter, Foundation Story
- **Learn · Lesson** — 7-unit course grid → full-bleed vertical-video lesson
- **Stay Sharp** — 30-second visual-recall drill
- **Coach (Dave)** — AI CPR coach (demo response in prod)
- **Emergency** — hands-free coaching: 000 + red beat ring at 110 BPM
- **AED** — closest defibrillator (map + list)
- **Coverage** — national dot-density map
- **Stories** — opt-in survivor stories with audio
- **You** — readiness, streak, certificates

## Stack

- React 18 (UMD) + Babel-standalone — JSX runs in the browser
- Vanilla CSS, real photography in `media/`
- No bundler, no Node toolchain — just static files

## Local preview

```bash
python3 -m http.server 5173
# → http://localhost:5173/FreeFlowCPR.html
```

Or `npx serve .`

## Repo layout

```
FreeFlowCPR.html      # entry — loads React + JSX scripts in order
app.jsx               # router + screen state
primitives.jsx        # shared small components
icons.jsx             # icon set
styles.css            # design tokens + globals
tweaks-panel.jsx      # in-design tweak controls
screens/              # one file per screen
media/                # photography + assets (incl. winner-logo.png)
manifest.webmanifest  # PWA manifest for "Add to Home Screen"
vercel.json           # rewrite "/" → "/FreeFlowCPR.html"
```
