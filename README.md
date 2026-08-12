# Varsha Vuppulapati — Personal Portfolio

A pink-themed, single-page portfolio site. No build tools, no frameworks — just plain
HTML, CSS, and JavaScript. Sections: Hero, About, Skills, Experience, Projects, Awards,
and Contact, with a custom "VV" logo, smooth scroll animations, a mouse-follow hero
glow, and a mobile menu.

**Live site:** https://varshavuppulapati.github.io/personal-website/

---

## Files

```
├── index.html                  ← page content/structure (edit your text, links, projects here)
├── styles.css                  ← all the styling (edit colors/theme here)
├── script.js                   ← the interactions (rotating title, menu, animations)
├── .github/workflows/pages.yml ← publishes the site to GitHub Pages on every push to main
├── README.md                   ← this file
└── assets/                     ← photos, demo video/pptx, project reports, and the Config Audit Tool live tour
```

---

## Preview it locally

Clone the repo and double-click **`index.html`** — it opens in your browser. Keep all
the files in the same folder so the CSS and JS load. No install needed.

---

## How deployment works

Every push to `main` runs the workflow in `.github/workflows/pages.yml`, which uploads
the repo root as a Pages artifact and deploys it. There's no build step.

One-time setup: in the repo, go to **Settings → Pages** and set **Source** to
**GitHub Actions**. After that, every push to `main` deploys automatically — watch
progress under the **Actions** tab.

---

## Make it yours

Search the files for **`EDIT`** — each note marks something to personalize.

### In `index.html` (content & links)
| What | Do this |
|------|---------|
| **Project links** | Each project's links point at real Devpost/Figma/demo URLs, or files in `assets/`. Swap in new ones as projects change. |
| **Photo** | The About section photo is `assets/images/me.jpg` — replace the file (keep the name) to swap it. |
| **Any text** | All the resume content (bullets, dates, skills, awards) is plain text — edit it freely. |

*Your LinkedIn, email, and GitLab links are already filled in.*

### In `styles.css` (colors)
At the very top there's a `:root { ... }` block with all theme colors. Change `--rose`,
`--rose-2`, `--violet`, and `--grad` to shift the whole palette at once.

### In `script.js` (rotating title)
Edit the `ROLES` list near the top to whatever describes you best.

---

## Custom domain

**Settings → Pages → Custom domain** lets you point something like
`varshavuppulapati.com` at this site if you buy one.

---

## Optional: a real contact form

The Contact section uses email + social links (works everywhere, no backend). For a
message form with no backend, [Formspree](https://formspree.io) is the simplest — create
a free form and point a small `<form>` at your endpoint.
