<div align="center">

<img src="./assets/brand.svg" width="88" alt="Gaja Wanshaya LK branding">

# ගජ වංශය LK — Gaja Wanshaya LK

**Sri Lankan elephant heritage, wildlife education and responsible tourism**

A Sinhala-first, responsive educational platform for discovering and protecting Sri Lanka's elephant heritage.

[![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-3C873A)](https://nodejs.org/)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E)
![Vercel](https://img.shields.io/badge/Vercel-ready-000000)
![CI](https://github.com/LithiraLiyanage/Gaja-Wanshaya-LK/actions/workflows/ci.yml/badge.svg)

[Explore the existing live deployment](https://gaja-wanshaya-lk.vercel.app) · [Architecture](./docs/architecture.md) · [Media credits](./docs/media-credits.md)

</div>

## Overview

Gaja Wanshaya LK brings Sri Lankan elephant stories, wildlife destinations, conservation awareness and ethical tourism into one accessible educational experience. Version 2 restores the original complete single-page journey in a modular web project: all original sections, 12 elephant profiles and six destinations, alongside dedicated pages for deeper exploration.

This is an independent **educational portfolio project**, not an official government site, wildlife tracking service, booking platform or accredited certification provider.

## Interface preview

![Desktop homepage](./docs/screenshots/home.jpg)

[Colorful species cards](./docs/screenshots/species-heritage.jpg) · [Mobile species cards](./docs/screenshots/species-mobile.jpg) · [Habitat explorer](./docs/screenshots/habitat-explorer.jpg) · [Elephant catalogue](./docs/screenshots/heritage.jpg) · [Conservation dashboard](./docs/screenshots/conservation.jpg) · [Mobile homepage](./docs/screenshots/mobile.jpg)

## Features

| Page            | Capabilities                                                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home            | Four-photo autoplay hero with manual pause/navigation, scroll progress, complete original section layout, animated facts and quick jumps                                                                |
| Explore         | Geographic Sri Lanka map, six interactive destination markers, location photographs, related profiles                                                                                                   |
| Heritage        | Twelve original profiles, Sinhala/English keyword search, category filters, named quick-search chips, mapped related profiles, saved strip, side-by-side comparison (2–3 profiles), copy/download/share |
| Conservation    | Source-linked survey estimates, threats, persistent responsible-visitor checklist, downloadable SVG educational badge and local validated pledge form                                                   |
| Learn           | Six-question interactive quiz, explanations, personal best, resume progress and downloadable result                                                                                                     |
| Visit planner   | Add/remove destinations, tentative date, notes, export a personal itinerary                                                                                                                             |
| Collection      | Persistent saved profiles, inline custom-profile workshop and personal field journal                                                                                                                    |
| Gallery         | Category filters, keyboard-friendly modal viewer, licensed real photos and labelled AI illustration                                                                                                     |
| About & credits | Project scope, privacy, sources and image attribution; optional synthesized ambience                                                                                                                    |

### UI/UX

- Island Spectrum design system — botanical greens, reservoir blues, orchid violet, temple saffron, teal and lotus rose; color-coded navigation, topic cards, categories and interactive panels.
- Mobile-first responsive screens, self-hosted Sinhala fonts, optimized WebP files.
- Real Wikimedia Commons photographs, including images from all six destinations.
- Cinematic photo transitions, floating leaves, animated title, animated counters, scroll reveal and hover effects with reduced-motion support.
- Accessible semantic controls, focus styles, native dialogs, keyboard gallery controls and live status messages.
- No artificial loading screen or automatic audio; slideshow can be paused and respects reduced-motion preferences.

## Quick start

Prerequisite: Node.js 22 or newer.

```bash
git clone https://github.com/LithiraLiyanage/Gaja-Wanshaya-LK.git
cd Gaja-Wanshaya-LK
npm ci
npm run dev
```

Visit **http://localhost:4173**. On Windows PowerShell, if scripts are blocked, use `npm.cmd ci` and `npm.cmd run dev` rather than changing the execution policy. Set the `PORT` environment variable to change the port.

```bash
npm run test   # unit, template and HTTP integration tests
npm run build  # generate a self-contained static dist/ folder
npm run check  # tests + static build
npm run start  # HTTP server without watch mode
npx playwright install chromium  # one-time browser installation
npm run test:e2e  # desktop and mobile browser journeys
```

The client and backend use standard JavaScript modules; no production runtime package installation is needed. A static host can also serve `dist/` directly. Do not open the HTML via `file://` because browsers restrict module imports.

## Project structure

```text
Gaja-Wanshaya-LK/
├── index.html                 # HTML shell, navigation, metadata
├── assets/
│   ├── brand.svg               # Original elephant brand mark
│   ├── fonts/                  # Self-hosted Noto Sans Sinhala and license
│   └── images/                 # Local photos, map and illustrative assets
├── src/
│   ├── app.js                  # Routing, interaction and stored state
│   ├── view.js                 # Reusable page and dialog templates
│   ├── journey.js              # Complete single-page heritage journey
│   ├── journey.css             # Reference-inspired home-page presentation
│   ├── colors.css              # Island Spectrum semantic color theme
│   ├── state.js                # Validation, search and storage helpers
│   ├── icons.js                # Inline vector icon set
│   ├── styles.css              # Design system and responsive styles
│   └── data/                   # Catalog, image attribution, learning content
├── server/
│   ├── index.js                # Development/production HTTP server
│   └── catalog.js              # Shared read-only catalogue service
├── api/catalog.js              # Vercel serverless catalogue API
├── scripts/build.js            # Static deployment build
├── tests/                      # Automated tests
├── docs/                       # Architecture and media credits
├── .github/workflows/ci.yml     # CI test and build pipeline
├── package.json
└── vercel.json
```

## Catalogue API

The local Node server and Vercel serverless function expose the same read-only API:

```text
GET /api/catalog
GET /api/catalog?type=all
GET /api/catalog?type=profiles&category=wild
GET /api/catalog?type=profiles&q=Raja&sort=name
GET /api/catalog?type=profiles&id=nadungamuwa-raja
GET /api/catalog?type=places&id=minneriya
```

Successful responses contain `data`; lists also return a `count`. Invalid parameters return 400 and unknown IDs return 404. Static builds use the same bundled catalogue and do not require an API endpoint.

## Deployment

- **Vercel:** Import the repository, choose the branch, use the provided `vercel.json` (`npm run build`, output `dist`). The read-only API is available through the serverless function.
- **GitHub Pages / other static hosts:** publish the generated `dist/` directory; relative asset URLs and hash routing support project subpaths. The catalogue API requires a Node or serverless host.

No database credentials, API keys, or cloud accounts are required for local use.

## Data, privacy & responsible publishing

- Local storage contains favorites, private user-created profiles, quiz/checklist progress, visit notes and personal pledges. Nothing is submitted to a server.
- The previous favorite and custom-profile records are migrated where valid.
- The catalogue API serves only curated educational records; there is **no authenticated admin or shared database**.
- Historic elephant survey counts are source-linked snapshots, not precise population trends.
- Destination pins show approximate sites, not real-time animal locations, routes or opening status.
- Original historical profile descriptions should be independently verified before research or formal publication.
- Photos are credited on the website and in [media credits](./docs/media-credits.md). Representative photos and the one generated illustration are labelled.

## Developer

**Lithira Liyanage** — IT undergraduate · Full Stack Development · AI & Cloud

- [GitHub](https://github.com/LithiraLiyanage)
- [LinkedIn](https://linkedin.com/in/lithira-liyanage-667b99403)
- [Portfolio](https://lithira-liyanage.vercel.app)
- [Medium](https://medium.com/@lithiraliyanage666)

**Discover. Understand. Protect.**
