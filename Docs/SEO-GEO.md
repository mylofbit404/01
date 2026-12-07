# SEO + GEO

Static, crawlable HTML.  claims. No em dash. Both `/en` + `/id`.

## SEO

- Per-page `title` + `description`, canonical, `robots`, `alternates.languages` (`en`,`id`,`x-default`), `<html lang>`, `metadataBase`, `og:locale` + alternates.
- `app/sitemap.ts` both locales + hreflang + x-default; `app/robots.ts`; `public/llms.txt`; `public/manifest.webmanifest`; no `noindex` accident; no duplicate; no soft-404; static 404; no `next` injected junk. 
- OpenGraph + Twitter `summary_large_image`, 1200x630, per-locale OG; favicon set; `apple-touch-icon`; `theme-color`. 
- Semantic HTML; one h1; ordered headings; `alt`; `width/height`; `loading=lazy`; LCP `priority`; no CLS; no em dash; no emojis; no horizontal overflow; no render-blocking. 
- JSON-LD safe: `Person`, `WebSite`, `CreativeWork`, `BreadcrumbList`, `FAQPage`. No `Organization`/`LocalBusiness` company; personal.  certs/stats/reviews. No `SearchAction` to a non-existent search. 

## GEO

**Reading A: Generative Engine Optimization.** Clear entity; consistent name; `Person` + `CreativeWork` + `FAQPage` + `BreadcrumbList`; concise factual summaries; Q&A; E-E-A-T honest (no invented certs/stats/shipyards); dates; `llms.txt`; machine-readable sitemap; no client-only content; no hidden; no em dash; no slop; stable canonical; `knowsAbout`; `knowsLanguage`. 

**Reading B: geographic / local.** Personal local fields only if user supplies real data (`addressLocality`, `addressRegion`, `addressCountry`, `areaServed`); no invented region/shipyard; both languages; local keywords only honest; region-targeted CDN (Vercel edge); `lang`. No local business. Personal ship-welder portfolio. 

## PageSpeed

See Docs/PAGESPEED.md. Targets not asserted. 

## No em dash / no emoji

Enforced. No em dash. No emojis. 
