# AGENTS.md

Guidance for anyone (human or tool) working in this repository.

## Project

Personal portfolio site for Ben Boby, served at <https://benboby.com>.
Single-page site built with **Vite + React 18** and plain CSS. No UI framework, no router, no backend.

## Commands

```sh
npm install        # install dependencies
npm run dev        # local dev server (http://localhost:5173)
npm run build      # production build -> dist/
npm run preview    # serve the production build locally
```

There is no test suite. A change is "done" when `npm run build` succeeds and the page renders correctly at desktop (~1280px) and phone (~390px) widths.

## Structure

```
index.html                         HTML shell: <title>, meta/SEO, Open Graph, JSON-LD, Google Fonts
vite.config.js                     Vite config (React plugin only)
public/
  Ben_Boby_Software_Engineer.pdf   The résumé linked from the site (replace this file to update it)
  favicon.svg                      "BB" monogram favicon
  robots.txt
src/
  main.jsx                         React entry point
  App.jsx                          All page markup: top bar, Profile, 01 Work, 02 Record, 03 Credentials, footer
  data.js                          ALL site content (profile facts, case studies, job record, education, honors, links)
  styles.css                       All styling, design tokens on :root, responsive breakpoints
```

## Editing content

- Text changes go in `src/data.js`, not in `App.jsx`.
- `record` entries use `[year, month]` tuples; `end: null` means "Present". Timeline bars are computed from these dates against `TIMELINE_START` (2018) and `TIMELINE_YEARS` (9). Extend `TIMELINE_YEARS` when a new year starts.
- To update the résumé, replace `public/Ben_Boby_Software_Engineer.pdf` (keep the filename, or update `RESUME_URL` in `data.js`).
- Keep `index.html` meta description / Open Graph / JSON-LD in sync with the profile headline.

## Design system ("Dossier")

Off-white document style with numbered sections. Keep new work consistent with it.

| Token       | Value     | Use                          |
|-------------|-----------|------------------------------|
| `--bg`      | `#F5F3EE` | page background              |
| `--surface` | `#FFFFFF` | case cards                   |
| `--ink`     | `#1B2430` | primary text, heavy rules    |
| `--ink-2`   | `#3A4250` | body copy                    |
| `--muted`   | `#5A6270` | labels, secondary text       |
| `--rule`    | `#D9D5CC` | hairline borders             |
| `--track`   | `#E9E6DF` | timeline track               |
| `--accent`  | `#2E4A6B` | links, section numbers, bars |

- Fonts: **Source Serif 4** (headings, section numbers) and **Public Sans** (body), loaded from Google Fonts in `index.html`.
- Layout: 200px label column + content column; 80px side gutter on desktop, 48px under 1100px, 16px under 760px.
- Section labels are small caps-style eyebrows (12px, 0.12em tracking). Tables use a 2px ink top rule and 1px hairlines.
- No gradients, shadows, emoji or decorative icons.

## Deployment

- Hosted on **Vercel**, project `benboby-portfolio` (team `benbobyabrahams-projects`), connected to this GitHub repo.
- Every push to `main` deploys to production automatically. Other branches get preview deployments.
- Vercel auto-detects Vite: build command `npm run build`, output directory `dist`. No `vercel.json` needed.
- Domains: `benboby.com` and `www.benboby.com`. DNS is at GoDaddy: `A @ 76.76.21.21`, `CNAME www cname.vercel-dns.com`. HTTPS certificates are issued and renewed by Vercel.
- GitHub Pages is no longer used. Do not reintroduce `gh-pages`, a `CNAME` file, or a Pages workflow.

## Git conventions

- Commit as the GitHub user **benbobyabraham** (`git config user.name` = `benbobyabraham`).
- Commit messages are the date in `YYYY-MM-DD` format (e.g. `2026-11-20`).
- Do not add co-author trailers, tool attribution, "generated with" lines, or session links to commits, PR descriptions or files.
- Never commit `.env*`, `.vercel/`, `node_modules/` or `dist/` (all gitignored).
