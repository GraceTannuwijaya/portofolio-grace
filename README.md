# Grace Tannuwijaya — Portfolio

Static portfolio built with [Astro](https://astro.build). No server runtime: `npm run build` produces plain HTML/CSS in `dist/`.

## Run locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # output in dist/
npm run preview   # serve the built site
```

Requires Node.js 18.20+ (Node 20 or 22 recommended).

## Deploy to Vercel

**Option A: Git**
1. Push this folder to a GitHub/GitLab repository.
2. In Vercel, click **Add New → Project** and import the repo.
3. Vercel detects Astro automatically (Build: `npm run build`, Output: `dist`). Click **Deploy**.

**Option B: CLI**
```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production
```

## Edit content

All text lives in `src/data/portfolio.ts`: profile, industry projects, case studies, achievements, education and organizations. Images live in `public/img/`.

## Structure

```
src/
  data/portfolio.ts      content
  layouts/Base.astro     <head>, fonts, scroll-reveal script
  components/            Nav, Hero (bento), Work, CaseStudies, About, Contact
  pages/index.astro      home page
  pages/404.astro        not-found page
  styles/global.css      design tokens and shared styles
public/img/              portrait and app screens
```
