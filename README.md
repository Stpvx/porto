# Stephen Jonathan Onggowarsito

> **Creative Technologist · Photographer · Graphic Designer · Filmmaker**
> Undergraduate ISB Student & Student Mentor — Universitas Ciputra Surabaya
> Surabaya, Indonesia · 7.2575° S / 112.7521° E

This is my personal portfolio website — a custom-built experience with a WebGL shader engine, physics-smooth scrolling, and the kind of interactions you find on award-winning creative sites. It is not a template: every section, shader and interaction was designed and coded for this project.

**This repository ships zero binary assets.** Every photograph, design piece, film poster and video streams directly from my Google Drive — the repo itself is only a few dozen text files, light to clone and fast to deploy.

## The Experience

The site is structured like a machine's internal blueprint — a warm technical aesthetic where every section is a numbered station:

| # | Station | What happens |
| --- | --- | --- |
| 00 | **Preloader** | Lusion-style 0–100 counter that primes the page before the intro |
| 01 | **The Operator** | Who I am — portrait, roles, education and the visual-engine self-portrait |
| 02 | **The Darkroom** | Photography archive with drag-to-browse chapters: `NIGHT` / `FIELD` / `WILD` / `CULINARY` / `STRUCTURES`, plus a SOOC-vs-EDITED comparison view |
| 03 | **The Vault** | Graphic design hall of fame — apparel mockups, PORPROV VIII JATIM 2023 provincial games logo, posters, product photography |
| 04 | **The Cut** | Film showreel — brand ads, stop-motion, short films (Drive-embedded player with sound) |
| 05 | **The Ledger** | Certificate timeline — 25 verified achievements (Dean's Cup photography runner-up, Applied Math Expo 2024 Best Winner, IBM & Kaggle tracks, …) |
| 06 | **Transmission** | Contact — `stephjonathan02@gmail.com` |

## The Visual Engine

The hero runs on a hand-written GLSL fragment shader (raw Three.js `ShaderMaterial`, no libraries on top):

- **Uniforms:** `u_time`, `u_mouse`, `u_res`, `u_scroll`, `u_intro` — the blueprint field breathes, reacts to the cursor, responds to scroll position and unfolds during the intro sequence
- **Blueprint aesthetic:** procedural grid lines, technical annotations and a single accent colour over warm dark tones
- **Graceful degradation:** if WebGL is unavailable, the site falls back to a static layered hero so nothing breaks on restricted devices

## How Media Is Served (Google Drive mechanism)

The full personal archive (221 files, ≈2.4 GB — RAW photos, full-resolution exports, original videos) lives in Google Drive, and the site reads it from there directly:

| Asset | Served from |
| --- | --- |
| Photography thumbnails & lightbox | `lh3.googleusercontent.com/d/{id}=w720` / `=w1600` (server-side resized) |
| Design dossiers, apparel rails, portrait | `lh3.googleusercontent.com/d/{id}=w1400` |
| Film posters (auto frames) | `drive.google.com/thumbnail?id={id}&sz=w1200` |
| Films — embedded player with sound | `drive.google.com/file/d/{id}/preview` |

Every Drive file ID is registered in one place: [`src/lib/media.ts`](src/lib/media.ts) — the human-readable map is [`docs/drive-media-map.json`](docs/drive-media-map.json). Adding or replacing a work means updating one ID there; the repo never grows.

> **Note:** the source Drive folders must be shared **"Anyone with the link — Viewer"** for visitors to see the media. Sharing lives in Google Drive, not in this repo.

## Interaction Layer

- **Lenis** smooth scrolling wired into the scroll pipeline
- **GSAP ScrollTrigger** section reveals, word-by-word headline unrolls and parallax
- **Custom cursor** with contextual states (`DRAG` / `HOVER` / `PLAY`)
- **Drag-to-browse** photography gallery and a lightbox viewer
- Filterable design vault (`ALL WORK` / category tabs)

## Tech Stack

- [Next.js 15](https://nextjs.org) (App Router) · React 19 · TypeScript
- [Three.js](https://threejs.org) — custom GLSL shader hero
- [GSAP](https://gsap.com) + ScrollTrigger · [Lenis](https://lenis.darkroom.engineering)
- Space Grotesk Variable + IBM Plex Mono via Fontsource
- No UI-kit, no template — the CSS and components are written from scratch

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Repository Structure

```
├── src/
│   ├── app/               # Next.js App Router entry (layout, page, globals.css)
│   ├── components/        # Preloader, Hero, BlueprintCanvas (shader), Darkroom,
│   │                      # Vault, Films, Ledger, Contact, Cursor, Nav, …
│   └── lib/
│       ├── data.ts        # site content: identity, works, certificates, chapters
│       └── media.ts       # Google Drive media registry (all streaming IDs)
├── docs/
│   └── drive-media-map.json  # human-readable Drive ID map
└── tools/                 # asset pipeline scripts (Drive fetch, VLM curation,
                           # thumbnails, web optimization, inventory)
```

## Content & Data Sources

- Profile information comes from my [LinkedIn](https://www.linkedin.com/in/stephen-jonathan-onggowarsito-4a64a838a) and my verified certificates.
- All media streams from my Google Drive archive — nothing binary is committed to this repository.

## Contact

- **Email:** stephjonathan02@gmail.com
- **LinkedIn:** [stephen-jonathan-onggowarsito-4a64a838a](https://www.linkedin.com/in/stephen-jonathan-onggowarsito-4a64a838a)
- **Location:** Surabaya, Indonesia (GMT+7)
