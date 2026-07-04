# Mahalaxmi Somisetty — Portfolio

A single-page portfolio site. No build step, no framework — just HTML/CSS/JS reading from one data file, so it deploys anywhere in minutes.

## 1. Add your photo (required)

Drop your photo into the `assets` folder and name it exactly:

```
assets/profile.jpg
```

Until you add it, the About section shows your initials in a placeholder frame instead — the site still works, it just won't have your photo yet.

## 2. Fill in the blanks in `content.json`

Your resume content is already in there. A few fields are intentionally left empty for you to fill in:

- `meta.email` — your email address
- `meta.social.github` / `linkedin` / `leetcode` — full profile URLs (e.g. `https://github.com/yourusername`)
- `projects.items[].github` / `demo` — link for each project
- `certifications.items[].file` — link to a hosted certificate PDF, if you want "View Certificate" buttons

Everything else — bio, skills, project descriptions, achievements — is already populated from your resume. Edit any of it directly in `content.json`, save, refresh the page. That's the whole update workflow, forever.

## 3. Replace your resume PDF

Your uploaded resume is already placed at `assets/Resume_Mahalaxmi.pdf` and wired to the "Download Resume" button. Whenever you update your resume, just overwrite that file with the new version (keep the same filename), or change `meta.resumeFile` in `content.json` if you rename it.

## 4. Run it locally

No install needed — it's static files. Just serve the folder so `fetch('content.json')` works (opening `index.html` directly via `file://` will block that fetch in most browsers):

```bash
# from inside the portfolio folder
python3 -m http.server 8000
# then open http://localhost:8000
```

## 5. Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Framework preset: **Other** (it's static — no build command needed).
4. Output directory: leave as root (`.`).
5. Deploy.

Every time you edit `content.json`, swap the photo, or update the resume PDF, just commit and push — Vercel redeploys automatically.

## Structure

```
portfolio/
├── index.html          # page structure (sections only, no content)
├── content.json        # ← all your content lives here, edit this
├── css/style.css        # design system
├── js/script.js         # renders content.json into the page + animations
└── assets/
    ├── profile.jpg              # your photo (add this)
    ├── Resume_Mahalaxmi.pdf     # your resume (already added)
    └── projects/                 # optional: project screenshots
```

## Notes on the design

- Dark ink/teal/violet palette instead of the generic AI-template cream+terracotta look.
- The hero's animated node graph mirrors your actual Autonomous Data Analyst pipeline (Query Planner → Code Generator → Executor → Error Fixer → Visualizer → Insight Narrator) — it's generated straight from `hero.pipeline` in `content.json`, so if that pipeline evolves, just edit the array.
- Contact form opens the visitor's email client pre-filled (no backend). If you want silent in-page submission instead, wire it to Formspree or EmailJS — happy to do that if you want it.
