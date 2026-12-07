![Homepage desktop screenshot](Docs/screenshots/homepage-desktop.png)

# Rizal Hakim

![Version](https://img.shields.io/badge/version-1.1.9-blue)
![Next.js](https://img.shields.io/badge/Next.js-16.5.0-black)
![React](https://img.shields.io/badge/React-19.3.1-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178c6)
![Platform](https://img.shields.io/badge/platform-Web%20%7C%20Vercel%20%7C%20any%20static%20server-lightgrey)
![License](https://img.shields.io/badge/license-unspecified-lightgrey)
![Audit](https://img.shields.io/badge/npm%20audit-0%20vulnerabilities-brightgreen)

Personal ship-welder portfolio. Static, lightweight, SEO and GEO optimized, bilingual English + Indonesian, light + dark, replaceable media, no tracking by default. Works on Vercel free tier, any static server, any machine. No database. No backend. No invented certifications or claims. 

## Features

- **Personal portfolio**: one ship welder. No testimonials. No invented certifications, stats, reviews, shipyards, employers, contact, or media. 
- **Lightweight static output**: Next.js 16 App Router + `output: 'export'`. No DB, no serverless requirement, no external runtime API, no JS baseline requirement. 
- **Fast + PageSpeed**: static HTML; no client JS by default; no blocking; `CLS 0` target; Core Web Vitals targets; mobile + desktop; responsive. (Targets, not guaranteed results.) 
- **SEO**: canonical, `hreflang` `en`/`id`, `x-default`, sitemap, robots, metadata, OG + Twitter, safe JSON-LD `Person`, `WebSite`, `CreativeWork`, `BreadcrumbList`, `FAQPage`, `llms.txt`, `robots`, `sitemap`, no em dash. 
- **GEO**: Generative Engine Optimization + geographic/local; clear facts; no fabrication; `llms.txt`; machine-readable; `Person` + `CreativeWork` + `FAQPage`. 
- **Bilingual**: Indonesian + English `/id` + `/en`; language switcher; per-locale SEO/OG; `lang`; no runtime API. 
- **Light + dark**: CSS tokens; toggle; system; no-flash; no-JS fallback; WCAG AA; `aria`; reduced motion. 
- **Mobile + desktop redesign**: responsive; mobile collapsible sidebar `<details>`; desktop full nav; `@media`; no horizontal overflow; `44px`; keyboard; focus. 
- **Contact**: one card; email + phone; copy + `Copied`; `mailto:` + `tel:`; `Send email`, `Call`. no backend. 
- **Rich but restrained UI/UX**: professional; purposeful CSS animation + shades + contrast + shape + background; `@keyframes`, `@starting-style`, `@view-transition`, `color-mix`, `::selection`, `weld-seam`, reduced motion; no em dash; no emojis. 
- **Replaceable media**: stable `public/media`, `public/brand`, `public/og`, `public/favicon*`, `public/manifest.webmanifest`, `public/media/media.json`; replace file keep name + format + dimensions; no hardcoded media; no base64; no hotlink. 
- **Favicon + OG**: `favicon.ico`, `favicon.svg`, `favicon-16x16`, `favicon-32x32`, `apple-touch-icon`, `android-chrome`, `maskable`, `manifest`, `og-default`, per-locale; replaceable. 
- **Footer**: only `Personal portfolio of Rizal Hakim. <year>`, auto/current year; no extras. 
- **Secure**: no secrets; no `dangerouslySetInnerHTML` with untrusted input; safe JSON-LD; no `eval`; no runtime tracking; CSP + headers; `npm audit`. 
- **Portable**: static `out/`; no DB; no always-on server; nothing dies idle; no cold start; low-spec VPS; `.gitignore`, `.vercelignore`, `.dockerignore`, `.env.example`, `package-lock`, `npm run clean`. 
- **All `.md`**: in `Docs/`, except `README.md`. (`AGENTS.md` Next-generated left; provided `vercel-agent-skills/` untouched.) 
- **All vercel-agent-skills**: 9 incorporated honestly; see `Docs/VERCEL-AGENT-SKILLS.md`. 

## Tech Stack

- TypeScript 5.9.3 strict
- Next.js 16.5.0 App Router static export
- React 19.3.1
- Plain CSS (no framework)
- Hand-rolled EN/ID i18n
- Typed datasheet `src/lib/data`, media `public/media`, `public/media/media.json`
- Pinned stable deps + lockfile
- No DB, no auth, no serverless, no form backend, no external runtime

## Requirements

- Node.js >= 20.9.0 (Node 20 LTS recommended; `.nvmrc`; build once; any machine with Node 20+; any static server to serve) 
- npm + `package-lock.json`
- No runtime services. No secrets. 
- `vercel-agent-skills/` reference pack not required to build. 

```bash
npm install
```

## Getting Started

```bash
git clone <your-repo-url>
cd <project-directory>
npm install
npm run build
```

`prebuild` ensures `npm install`. `npm run dev` `predev`. Build output `out/`. 

Serve `out/` with any static file server, e.g. `npx serve out`, nginx, Caddy, Apache, busybox, `python -m http.server`, Vercel, GitHub Pages, Netlify, Cloudflare Pages, S3+CDN, any static host. 

## Usage

Development:

```bash
npm install
npm run dev
```

Production:

```bash
npm run build
npx serve out
```

All commands checked: `npm run dev`, `npm run build`, `npm test`, `npm run clean`, `npm audit`, `npm install`. 

```bash
npm test
npm run clean
```

`npm test` = `pretest` + `npm run build` + `npm audit`. `npm run build` + `npm run test`. `npm run clean`. 

Routes `/en`, `/id`: home, about, services, portfolio, certifications, faq, contact, privacy, terms, accessibility; `/` redirect `/en`; `sitemap.xml`, `robots.txt`, `llms.txt`, `manifest.webmanifest`. Contact `mailto`, `tel`. No testimonials. No company. 

Replace content in `src/lib/data/*`, `src/lib/i18n/*`. Replace media in `public/media`, `public/brand`, `public/og`. No hardcoded media. No secrets. 

### Screenshots

Real rendered viewport screenshots (not full-page), homepage `/en`, built static site. Replaceable; update after content/media changes. 

**Desktop (1440 x 900):** shown at top; file `Docs/screenshots/homepage-desktop.png`. 

```markdown
![Homepage desktop screenshot](Docs/screenshots/homepage-desktop.png)
```

**Mobile (390 x 844):** 

```markdown
![Homepage mobile screenshot](Docs/screenshots/homepage-mobile.png)
```

![Homepage mobile screenshot](Docs/screenshots/homepage-mobile.png)

## Configuration

No environment variables are required. 

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | canonical / sitemap / OG base URL; also update `src/lib/data/site.ts` `url` | `https://example.com` |
| `VERCEL_TOKEN` | Vercel CLI only; environment only; never `--token`; never commit | unset |
| `VERCEL_ORG_ID` | Vercel CLI team scope; with `VERCEL_PROJECT_ID` | unset |
| `VERCEL_PROJECT_ID` | Vercel CLI project; with `VERCEL_ORG_ID` | unset |
| `NEXT_TELEMETRY_DISABLED` | disable Next telemetry | `1` set in `vercel.json`; local env optional |

No `.env` secrets. `.env.example` only. 

## Deployment

**GitHub:** push repo. `.gitignore`. `.vercelignore`. `.dockerignore`. no secrets. `package-lock`. no `.git` artifacts needed by app; user cleaning removes `.git`, node_modules, `.next`, `out`, `.dist`, `dist`, `.cache`, `tmp`, `var`, etc.; repo cloning recreates `.git`. 

**Vercel free tier:** `framework nextjs`. `buildCommand npm run build`. `output:'export'`. `vercel.json outputDirectory ".next"`. `routes-manifest` `.next`. no `outputDirectory out`. no functions. no paid add-ons. no secrets. `NEXT_TELEMETRY_DISABLED`. Connect Git or `npx vercel deploy -y --no-wait` preview-first. `VERCEL_TOKEN`. 
- **Project `Output Directory`** `.next` or blank; **not `out`.** (If project setting forces `/vercel/path0/out`, `NEXT_NO_ROUTES_MANIFEST`.) 
- `npm audit`. 
- **Honest Vercel Hobby:** non-commercial; commercial personal ship-welder portfolio may need Vercel Pro OR self-host OR other free static host; technical compatibility != terms. 

**Any server / any machine:** `npm install`, `npm run build`, serve `out/`. No DB/runtime/always-on/OS-specific. No cold start. No idle death. 

**Cleaning:** `npm run clean`. Removes `node_modules`, `.next`, `out`, `.dist`, `dist`, `.vercel`, `.output`, `.cache`, `.eslintcache`, `.turbo`, `tmp`, `var`, `.tmp`, `.temp`, `coverage`, `.nyc_output`, `*.tsbuildinfo`, `next-env.d.ts`, logs, `.DS_Store`, `Thumbs.db`, `Desktop.ini`. Does not remove `src`, `public`, `Docs`, `scripts`, `package.json`, `package-lock`, `.gitignore`, `.vercelignore`, `.dockerignore`, `.npmrc`, `.nvmrc`, `.env.example`, `vercel.json`, `README`, `AGENTS`, `vercel-agent-skills`. No background process. 

## License

No license has been granted for this project yet. Add a license before publishing. Provided `vercel-agent-skills/` pack untouched; under its own license. Replaceable media; confirm licensing. No real person is fabricated; picked `Rizal Hakim` replaceable; no invented certifications. 
