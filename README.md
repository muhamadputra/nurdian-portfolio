# NURDIAN — Personal Developer Portfolio

A static, production-ready personal portfolio for **Muhamad Nurdian Saputra** —
Informatics student at Universitas Sultan Ageng Tirtayasa and aspiring web developer.

Built with plain **HTML5, CSS3, and vanilla JavaScript** — no frameworks, no build step,
no backend. Fully ready for GitHub Pages.

## Project structure

```
nurdian-portfolio/
├── index.html                      # The whole site (semantic, sectioned)
├── README.md
├── .nojekyll                       # Tells GitHub Pages to skip Jekyll processing
├── assets/
│   ├── images/                      # Real images go here (see assets/images/README.md)
│   │   ├── certificates/            # Certificate scans (coding-camp-revou.png, …)
│   │   └── placeholders/            # Designed SVG fallbacks shown until real images exist
│   └── icons/
│       └── favicon.svg
├── css/
│   └── style.css                    # Theme tokens, layout, components, responsiveness
└── js/
    └── script.js                    # Nav, scroll reveal, active links, image fallbacks
```

## Design system

| Token        | Value                | Usage                          |
| ------------ | -------------------- | ------------------------------ |
| Background   | `#080B12`            | Page canvas                    |
| Surface      | `#101827` / `#0D1420`| Cards, alternating sections    |
| Accent       | `#3B82F6`            | Primary actions, highlights    |
| Highlight    | `#22D3EE`            | Subtle cyan details            |
| Text         | `#F8FAFC`            | Headings                       |
| Secondary    | `#94A3B8`            | Body copy, labels              |

Typography: Inter (body) and Manrope (display), loaded from Google Fonts with
system-font fallbacks.

## Adding your content

All editable points are marked with `TODO` or `EDITABLE` comments in `index.html`.

1. **Profile photo** — already live at `assets/images/profile.png` (transparent PNG).
   To swap it, overwrite that file; an SVG placeholder still shows if the file is missing.
2. **Project previews** — `assets/images/grimerack.png` is live. `assets/images/findit.png`
   is still pending and falls back to an SVG placeholder until supplied.
3. **Project links** — replace the `href="#"` values carrying `data-placeholder`
   on the *View Code* / *Live Demo* buttons with your real repository/demo URLs,
   then remove the `data-placeholder` attribute so the buttons become normal links.
4. **Contact details** — live in the Contact section: email
   (`mailto:putramuhamad163@gmail.com`), GitHub
   (https://github.com/muhamadputra, opens in a new tab), and WhatsApp
   (https://wa.me/6282122838345, opens in a new tab). LinkedIn is not available yet,
   so it intentionally remains a labeled placeholder rather than a fake or broken link.
5. **Social links** — the GitHub icons in the hero and footer now link to the real
   profile in a new tab. LinkedIn icons remain labeled placeholders until a real URL
   exists.
6. **Learning journey** — the timeline entries in the Education section are plain
   `<li class="timeline-item">` elements; add, edit, or reorder them freely.
7. **Certificates** — the RevoU "Intro to Software Engineering" certificate is live
   (`assets/images/certificates/coding-camp-revou.png`) with a View Certificate button
   that opens an accessible lightbox (or a new tab without JS). To add another
   certificate, drop the image into `assets/images/certificates/` and duplicate the
   `<article class="certificate-card">` block in `index.html`.
8. **SEO / sharing** — fill the empty `og:url` and `og:image` meta tags with the
   absolute URL of the deployed site and a 1200x630 preview image.

The site intentionally shows **no** invented skill percentages, dates, certificates, or
links. Every placeholder is labeled so it is obvious what still needs real data.

## Running locally

Any static file server works. For example, from this folder:

```powershell
# Option A: Python (if installed)
python -m http.server 8080
# then open http://localhost:8080

# Option B: Node (if installed)
npx serve .
```

Opening `index.html` directly in a browser also works for a quick look; a local server is
closer to how GitHub Pages serves the site.

## Deploying to GitHub Pages

1. Create a repository (for example `nurdian-portfolio`) and push everything in this folder,
   including the `.nojekyll` file.
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your default
   branch (usually `main`) and the `/ (root)` folder, then save.
4. Your site goes live at `https://<username>.github.io/nurdian-portfolio/` within a few
   minutes.

All asset paths are relative (`css/style.css`, `js/script.js`, `assets/...`), so the site
works both from a repository subpath and from a user/organization root site.

## Quality notes

- Semantic HTML5 landmarks, skip link, and descriptive alt text.
- Keyboard-accessible mobile menu (focus styles, `aria-expanded`, Escape closes it).
- `prefers-reduced-motion` disables all animation and reveal transitions.
- No horizontal overflow from 320px upward; breakpoints at 1024px, 860px, and 480px.
- Images load lazily where appropriate and fall back to SVG placeholders on error.
