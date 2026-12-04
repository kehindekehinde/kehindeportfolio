# Kenny Kehinde — Portfolio

React 18 + Vite + Tailwind CSS 3, with Framer Motion for animation and Lenis for smooth scrolling.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Deploy to Vercel

Push this folder to GitHub and import it in Vercel (framework: Vite). `vercel.json` already sends every
route (like `/work/savetown`) to the app, so case-study links work on refresh.

**Keep your CV:** copy `kkehindeResume.pdf` from your current project into `public/images/` so `/images/kkehindeResume.pdf` still works.

## Edit content

Everything lives in `src/data/projects.js`: projects, case-study text, images, experience, skills, tools and contact details.
Add a project by copying an entry. `images` takes Behance file names; mark very long boards with `tall: <pixel height>`
so they open in the scroll-through viewer.

## Images

Images load straight from Behance's CDN. To host them yourself (faster, and safe if you ever unpublish on Behance):

```bash
npm run fetch-images          # downloads everything into public/work
```

then set `USE_LOCAL_IMAGES = true` at the top of `src/data/projects.js`.

## What's where

- `src/components/FlowBoard.jsx` — the draggable process canvas in the hero
- `src/components/Filmstrip.jsx` — the tilted, drifting rows of project covers
- `src/components/WorkGrid.jsx` — filterable bento grid with parallax and tilt
- `src/pages/CaseStudy.jsx` — case-study pages, scroll-through boards and lightbox
- `src/components/CommandPalette.jsx` — ⌘K / Ctrl K quick actions
- `src/components/Cursor.jsx` — custom cursor (mouse only)
