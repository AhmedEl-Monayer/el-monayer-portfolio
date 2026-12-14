<div align="center">

# elmonayer-portfolio

**Personal Portfolio & Engineering Showcase — Ahmed Mohamed Salah El-Monayer**

[![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-deployed-222?style=flat-square&logo=githubpages&logoColor=white)](https://pages.github.com/)
[![Live Demo](https://img.shields.io/badge/Live_Demo-open-9c432b?style=flat-square)](https://tyloor2010.github.io/elmonayer-portfolio/)

[Live Site](https://tyloor2010.github.io/elmonayer-portfolio/) · [Projects](#selected-projects) · [Certifications](#honors--certifications) · [Architecture](#architecture--deployment) · [Credits](#designed--engineered-by)

<img src="public/media/c3007483-5388-4b24-bc35-772d0d2775f2/portfolio-portrait.jpeg" alt="Ahmed Mohamed Salah El-Monayer portfolio portrait" width="720" />

</div>

## Overview

An editorial portfolio for Ahmed Mohamed Salah El-Monayer, an engineering student and scientific researcher at Menoufia University. It brings together his engineering work, ISEF research, NASA Space Apps participation, leadership, and verified credentials in one bilingual English–Arabic experience.

The interface uses a warm paper palette, fine grid texture, rust accent, and restrained motion. Barlow Condensed carries display type; DM Sans handles reading text and interface labels. The design tokens and Tailwind 4 theme live in `src/styles.css`; there is no separate `tailwind.config.ts`. The desktop hero pairs a portrait and project collage with an editorial profile layout. At 1000px the hero and collage reflow; at 760px the layout becomes a single column; 380px receives tighter spacing and a one-column collage. Persistent language and color-mode controls, project and credential filters, keyboard-dismissable navigation, and a certificate preview dialog form the main interaction layer. Reduced-motion preferences are respected.

## Selected Projects

| Work | What it shows |
| --- | --- |
| **SYNEXIS — Lunar Landing Site Navigator** | NASA Space Apps 2026 team project comparing lunar south-pole landing sites using terrain, illumination, Earth visibility, and NASA/JPL data. |
| **Social Media & Its Impact on Adolescents** | Behavioral and social-science research presented at the ISEF preliminary exhibition. |
| **Stealth Engineering & Research Project** | Second ISEF research entry; implementation details are withheld while the prototype and intellectual property are protected. |
| **ZAKER** | Menoufia Engineering course workspace for groups, weekly summaries, and student questions. |
| **MUFEK** | Academic platform with courses, chat, assignments, and role-based access. |
| **Simple Pendulum** | Browser-based physics simulation exploring pendulum motion. |
| **Math Practice** | Small web project for mathematics practice and problem solving. |

Project copy, categories, links, tags, and localized names are maintained in [`src/lib/portfolio-content.ts`](src/lib/portfolio-content.ts); the route renders that data without duplicating portfolio copy.

## Honors & Certifications

The credentials section displays seven records: NASA Space Apps 2026 individual Galactic Problem Solver recognition, Team SYNEXIS recognition, and the pre-hackathon bootcamp; ISEF preliminary exhibition credentials for 2024–2025 and 2025–2026; Cisco Networking Academy Cyber Threat Management; and Ambassador & Technical Trainer appreciation from the Exploratory Center for Science and Technology.

## Local Media

Fourteen image files ship with the repository: five project images, seven certificates, and two portraits. Each `.asset.json` descriptor points to a file beneath `public/media/`; application code imports the descriptor and reads its `url`. Vite copies the media tree into the static build, so image rendering does not call an asset API, object store, or CDN. The display fonts are requested from Google Fonts.

## Architecture & Deployment

```mermaid
flowchart LR
  A["React SPA<br/>TanStack Router"] --> B["Portfolio data<br/>src/lib + asset descriptors"]
  B --> C["Local media<br/>public/media/"]
  A --> D["Vite static build<br/>base: /elmonayer-portfolio/"]
  C --> D
  D --> E["dist/index.html + dist/404.html"]
  E --> F["GitHub Actions<br/>.github/workflows/deploy.yml"]
  F --> G["GitHub Pages<br/>tyloor2010.github.io/elmonayer-portfolio"]
```

The workflow builds on pushes to `main` and publishes the generated `dist/` directory through GitHub Pages Actions. The Vite base path matches the repository subpath; the build script also copies `index.html` to `404.html` so the static host can return the SPA shell for unmatched paths.

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   └── media/                 # 14 local images
├── scripts/
│   └── create-pages-fallback.mjs
├── src/
│   ├── assets/                # Local media descriptors
│   ├── lib/
│   │   └── portfolio-content.ts
│   ├── routes/
│   │   ├── __root.tsx
│   │   └── index.tsx
│   ├── test/
│   │   └── app-routing.test.tsx
│   ├── routeTree.gen.ts       # Generated by the TanStack Router plugin
│   ├── main.tsx
│   ├── router.tsx
│   └── styles.css
├── index.html
├── eslint.config.js
├── package-lock.json
├── vite.config.ts
└── package.json
```

### Run locally

Requires Node.js 20.19+ or 22.12+ and npm.

```sh
npm install
npm run dev
npm run build
```

The production output is written to `dist/`. `npm run lint` runs ESLint across the repository.

## Designed & Engineered By

**Mohamed Nasser** — Design Engineer & Full-Stack Developer, Founder of **MA Studio**.

[Portfolio & work archive](https://moonasser.site) · [GitHub @tyloor2010](https://github.com/tyloor2010) · [mohamednasser75689@gmail.com](mailto:mohamednasser75689@gmail.com)
