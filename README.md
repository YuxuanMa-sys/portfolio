# Personal Portfolio — Robotics / Industrial Automation

A zero-dependency static site (hand-written HTML + CSS + vanilla JS).
No build step, no Node required. Open `index.html` in a browser and it just works.

Dark "technical" theme, English content.

## File structure

```
portfolio/
├─ index.html              # all page content lives here
├─ assets/
│  ├─ css/styles.css       # all styling (design tokens at the top)
│  ├─ js/main.js           # nav, scroll reveal, project filtering
│  ├─ img/                 # put project images / photos / diagrams here
│  ├─ video/               # put project videos / GIFs here
│  └─ Yuxuan-Ma-CV.pdf     # ← add your resume PDF here
└─ README.md
```

## How to preview locally

Just double-click `index.html`.
(Fonts load from Google Fonts when online; system fonts are used offline.)

## How to edit content

Everything you need to replace is marked with `TODO` comments in `index.html`.
Search the file for `TODO` to find every spot. Key places:

| Section   | What to change |
|-----------|----------------|
| `<head>`  | Title, description, your name |
| Hero      | Name, tagline, one-line intro, social links, stats |
| About     | Bio paragraphs + the "Quick facts" card |
| Skills    | Add/remove `<span class="tag">…</span>` chips per category |
| Projects  | Duplicate a `<article class="proj-card">` block per project |
| Experience| Work + education timeline items |
| Contact   | Email, GitHub, LinkedIn, location |

### Adding a project

Copy any `<article class="proj-card" data-cat="...">` block in the Projects
section and edit it. To show a video instead of the placeholder, replace the
`<div class="placeholder">…</div>` with:

```html
<video src="assets/video/myproject.mp4" autoplay muted loop playsinline></video>
```

or an image:

```html
<img src="assets/img/myproject.jpg" alt="Short description" />
```

`data-cat` controls the filter buttons — use any of:
`robotics`, `automation`, `controls`, `perception` (space-separated for multiple).

## Changing colors

Open `assets/css/styles.css` — the `:root { … }` block at the top holds every
color. Change `--accent` (currently sky-cyan) to re-theme the whole site.

## Deploying (free)

**GitHub Pages** (recommended):
1. `git init` and push this folder to a GitHub repo.
2. Repo → Settings → Pages → deploy from `main` / root.
3. Live at `https://<username>.github.io/<repo>`.

**Or** drag the folder onto [Netlify Drop](https://app.netlify.com/drop) — instant URL.

## Later: upgrade path

When project count grows, this can migrate to **Astro + Markdown** (one file per
project) for easier maintenance. That needs Node installed. Until then, this
static version is faster to ship and has zero dependencies.
