# DIGISYNQ — Entertainment Ecosystem Coordination & Intelligence Concept

An early-stage, asset-light concept and static interactive demonstration exploring how participants in the entertainment ecosystem can better understand shared dependencies, spot coordination friction, and reason through practical response options.

**Live demo:** https://thedigitalsynq-design.github.io/ATTENTION-MACHINE/

## Current Maturity (Read Honestly)

This repository is a **static client-side frontend prototype** with **no backend, no database, no live industry datasets, no user submission service, and no validated commercial outcomes**.

Every section labels its status using five categories:

- **Implemented Locally** — Working browser UI (hash routing, search modal, role filter/search, readiness checklists, keyboard-accessible diagrams).
- **Interactive Demo** — Client-side walkthroughs driven by static, hand-authored logic (Context Lens, Ripple Walkthrough, Scenario assumption toggles, Feedback Loop toggle).
- **Illustrative Scenario** — Hypothetical cinema and entertainment examples created to test reasoning (not documented real-world DIGISYNQ case studies).
- **Conceptual Proposal** — Proposed frameworks, evidence tiers, and coordination ideas awaiting empirical validation.
- **Requires Real Data / Partners** — Capabilities that cannot exist without real stakeholder participation, legal consent infrastructure, and external data integrations.

DIGISYNQ is **not** a marketing/PR agency, event or talent company, consultancy, news platform, directory, project-management tool, or asset-owning studio/marketplace.

## Site Structure

| Route (hash) | Section | Purpose |
| --- | --- | --- |
| `#/` | Home | Concrete proposition, maturity notice, what it is/isn't, indicators to measure, Context Lens, Six Flows, and Ripple Walkthrough |
| `#/ecosystem` | Ecosystem | Adaptable 12-domain reference map, 4-perspective prism, and regional/sectoral context |
| `#/problems` | Frictions | Radial dependency web, interactive readiness checklists, and 8 structured hypotheses with falsification criteria |
| `#/intelligence` | How It Works | 5 illustrative feedback loops, proposed consent-first intake stages, and 5-tier evidence ladder |
| `#/opportunities` | Scenarios | 4 detailed industry scenarios (Distribution, Resources, Revenue, Alignment) with interactive assumptions + conceptual opportunity map |
| `#/coordination` | Coordination | Need/capability alignment concept, summary handoff sequence, searchable 30-role illustrative handoff guide, and 8 coordination domains |
| `#/impact` | About | Maturity legend, conceptual learning loop, adoption/business-model constraints, proposed trust principles, and GitHub Issues feedback link |

## Tech Stack

- **React 19** + **TypeScript 7**
- **Vite 8** (`base: './'` for GitHub Pages subpath compatibility)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons
- **Oxlint** for linting

## Local Development

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local Vite development server
- `npm run build` — Run TypeScript project checks (`tsc -b`) and build production bundle to `dist/`
- `npm run lint` — Run Oxlint across `src/`
- `npm run preview` — Preview built `dist/` locally
- `node tests/verify.mjs` — Run repository integrity, data honesty, and route/asset checks

## Deployment

Pushes to `main` build and deploy `./dist` to GitHub Pages via `.github/workflows/deploy.yml` (official `actions/upload-pages-artifact` + `actions/deploy-pages`).

## Known Limitations

- No backend API, authentication, analytics, or live data ingestion.
- No contact or signal-reporting form is included because secure consent and storage infrastructure does not exist yet; feedback is routed to GitHub Issues.
- Quantitative outcomes cannot be claimed until real partner pilots establish audited baselines.
- Search uses simple client-side substring matching across static data modules.
