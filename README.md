# Esraa Gomaa — Portfolio

A polished, dependency-free static portfolio for **Esraa Gomaa**, Front-End Developer and Creative Thinker.
It presents her bio, toolkit, services, eight real projects, journey and contact details in a warm editorial design with a full dark mode.

---

## Open it locally

No build step, no install, no dependencies.

**Option 1 — double-click:** open `index.html` in any modern browser.

**Option 2 — local server (recommended for testing the share features):**

```bash
# from the esraa-portfolio folder
python -m http.server 8765
# then visit http://127.0.0.1:8765/
```

## Deploy it

Upload the whole `esraa-portfolio` folder to any static host: **GitHub Pages**, Netlify, Vercel, Cloudflare Pages or plain shared hosting.
The site uses relative paths only, so it works from a domain root or a sub-folder (e.g. `username.github.io/portfolio/`) without configuration.

---

## Features

- **Light / dark mode** — toggle in the header (and in the mobile menu). The choice is saved in `localStorage` under `esraa-theme`; with no saved choice the site follows the system preference and keeps following it live if the OS switches.
- **Real project previews** — every project card shows an actual screenshot of the running project (see below), not a hand-drawn mock-up.
- **Responsive layout** — single-column project grid below 880 px, adaptive featured cards, mobile navigation with a full-screen menu.
- **Accessible interactions** — skip link, focus-visible rings, keyboard-accessible mobile menu (focus trap, `Esc`, scroll lock, `inert`), `aria-pressed` on the theme toggle, meaningful image `alt` text, reduced-motion support.
- **Extras** — scroll-progress bar, scroll-reveal animations, animated counters, hero parallax, active navigation link, copy-email button, back-to-top button, downloadable CV PDF.
- **Self-contained** — fonts, images, CV and scripts are all local; there are no external requests.

---

## Project previews — where the screenshots come from

All eight `assets/images/project-*.webp` files are real captures of the real projects:

| Project | Screenshot source |
| --- | --- |
| ChefFest | Live site, `esraagomaa200.github.io/cheffest` |
| To-Do List | Live site, `esraagomaa021.github.io/to-do-list` |
| Ganna Eldahaoh Portfolio | Live site, `esraagomaa200.github.io/Ganna_Eldahaoh_Protifilio` |
| NajdaAI | Locally run React + FastAPI build, landing page |
| NexaCRM | Locally run React + Express + SQLite build, demo dashboard |
| DEPI Final Web Project | Locally run React storefront (`sherwit`) |
| Walmart Recommendation System | Locally run Flask app after a real "Old Spice" search |
| LifeDrop | Real Android debug build running on an emulator, welcome screen |

Links are kept truthful: each card links only to a repository that exists publicly. **LifeDrop** is a private repository, so its card shows a non-clickable “GitHub repo — not public yet” pill instead of a link.

### Live links

| Project | Link | What runs there |
| --- | --- | --- |
| ChefFest | `esraagomaa200.github.io/cheffest/` | Live site — rebuilt responsive static website: filterable menu + live search, `localStorage` cart drawer, story/map dialogs. Checkout, the newsletter and the kitchen video are labelled demo-only in the UI (no backend). |
| To-Do List | `esraagomaa021.github.io/to-do-list/` | Live site — the original app |
| Ganna Eldahaoh Portfolio | `esraagomaa200.github.io/Ganna_Eldahaoh_Protifilio/` | Live site — the original portfolio |
| NexaCRM | `esraagomaa200.github.io/nexacrm-demo/` | **Interactive demo** (`is-demo` link, marked “Demo”): the real dashboard UI with an in-browser backend seeded from the real `crm.db`; sign-in, products, orders, customers and analytics work. The AI assistant is a rule-based stand-in, not Gemini. |
| DEPI Final Web Project | `esraagomaa200.github.io/depi-store-demo/` | **Interactive demo** (storefront only): 195 real catalogue products with search, categories, cart and demo sign-in saved in `localStorage`. Checkout / payments and the admin dashboard are switched off and say so in the UI. |
| Walmart Recommendation System | `esraagomaa200.github.io/walmart-recommender-demo/` | **Interactive demo**: the same TF-IDF + cosine-similarity results, precomputed in Python from 5,000 products and running as a static site in the browser. |

Demo cards keep their GitHub repository link and add a `.live-link.is-demo` pill with a `.demo-tag` and a short `.demo-note` explaining what is simulated. NajdaAI (needs a FastAPI + Gemini backend) and LifeDrop (private) have no live link.

---

## Folder structure

```text
esraa-portfolio/
├── index.html                  # all markup + SVG icon sprite + JSON-LD + theme bootstrap script
├── README.md
└── assets/
    ├── css/
    │   ├── base.css            # reset, design tokens (:root), header, buttons, hero, about, skills, menu
    │   ├── sections.css        # services, work, journey, contact, footer, back-to-top
    │   ├── previews.css        # framed real-screenshot previews + LifeDrop phone stage
    │   ├── responsive.css      # all media queries
    │   └── theme.css           # dark-mode tokens + overrides, theme toggle button
    ├── js/
    │   └── main.js             # theme toggle, header, mobile menu, reveal, counters, copy email, etc.
    ├── fonts/                  # self-hosted woff2 files
    ├── images/                 # portrait, favicon and project screenshots (webp/svg)
    └── files/
        └── Esraa_Gomaa_CV.pdf  # downloadable CV
```

---

## Editing guide

- **Text, projects, links, contact details** → `index.html`.
- **Light palette, typography and spacing** → CSS custom properties at the top of `assets/css/base.css` (`:root`).
- **Dark palette** → `html[data-theme="dark"]` block at the top of `assets/css/theme.css`. Dark values are complete overrides, so the light theme is untouched.
- **Screenshot framing** → `assets/css/previews.css` (featured browser windows, floating “Real app UI” badge, LifeDrop stage); the rest of the card layout lives in `sections.css`.
- **Breakpoints** → `assets/css/responsive.css` (1120, 1020, 980, 900, 880, 820, 760, 600, 420 px).
- **Theme persistence** → the inline script in `<head>` of `index.html` sets `data-theme` before first paint (no flash), `assets/js/main.js` handles the toggles and saves `esraa-theme`.

Viewing the page offline (`file://`) works; only the copy-to-clipboard button depends on the browser's `navigator.clipboard` (it falls back gracefully when unavailable).

---

## Credits

- Typefaces: **Manrope**, **Instrument Serif** and **DM Mono** (SIL Open Font License), self-hosted in `assets/fonts/`.
- Icons: hand-written inline SVG sprite in `index.html`.
- Design and development: built for Esraa Gomaa.
