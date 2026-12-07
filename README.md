# Sadman Adib — portfolio (rebuilt source)

Vite + React + Tailwind CSS v4 + Framer Motion + React Router (hash routing).

This source was reconstructed from the published build, so file names and
structure are new, but the output is pixel-identical to the live site.
Local variable names inside some components are short (`e`, `t`, `n`) because
they came from minified code — rename them as you edit.

## Run

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/

## Where things live

- `src/data/site.js` — name, email, socials, About text, education, toolkit
- `src/data/projects.js` — project pages (SkySentinel, CD nozzle)
- `src/data/now.js` — the "Now" section
- `src/content/journal/*.md` — journal entries (front matter: title, date, category, excerpt, cover, featured, sample)
- `src/index.css` — Tailwind theme (colors, fonts, type scale) and custom classes
- `src/components`, `src/sections`, `src/pages` — UI
- `public/images` — photos and figures

Placeholders written as `[[like this]]` render highlighted in orange. Replace
them in the data files. Before going live, also replace `https://your-domain.com`
in `index.html` and add `public/og-image.png`.

## Deploy to Vercel

Push to GitHub, then import the repo at vercel.com/new. Framework preset: Vite
(build command `npm run build`, output `dist`). Because the site uses hash
routing (`/#/journal`), no rewrites are needed.
