# Changelog

## 1.1.9

- Fixed `NEXT_NO_ROUTES_MANIFEST /vercel/path0/out/routes-manifest.json`: `output:'export'` + Vercel output directory `out` conflict. Set `vercel.json outputDirectory: ".next"`; `routes-manifest.json` emitted `.next/routes-manifest.json`; `out/` static still served anywhere; no `outputDirectory out`. User Vercel project Output Directory should not force `out`; `.next`/blank. `npm run build` + `npm audit` 0.

## 1.1.8

- Replaced "Visit email" / "Visit phone" / "Buka email" / "Buka telepon" with professional `Send email` / `Call` / `Kirim email` / `Telepon`. `npm test`. `npm audit` 0.

## 1.1.7

- Contact page: still ONE `.card contact-card`; added copy section `CopyButton` for email + phone (`navigator.clipboard` + `execCommand` fallback); `Copied` marked state (`data-copied`, `aria-pressed`, `aria-live`, reset 2s); visitable `mailto:` + `tel:`; `contact-actions`; `contact-row`; responsive `@media max-width:480px`; no `noBackend`; no mobile/desktop conflict; `contact.copy/copied/copyEmail/copyPhone/visitEmail/visitPhone` EN+ID. `npm test` + `tsc noUnused` + `npm audit` 0.

## 1.1.6

- Rebuilt Contact page cards + sections: ONE `.card contact-card`; removed `grid-2` + second `.card` + `noBackend`; email + phone + `mailto:`; `dl`; responsive `@media max-width:480px`; no mobile/desktop conflict; professional.
- `npm test`, `tsc noUnused`, `npm audit` 0. No em dash.

## 1.1.5

- Replaced `Welding work for ships and shipyards. Careful, safe, documented. A personal portfolio, not a company.` + `This is a personal portfolio. No company. No fictional reviews.` with professional standard; traced + removed `not a company` / `no company` / `no fictional` / `no fake`.

## 1.1.4

- Removed contact `noBackend` text ("This static site does not send a form to a backend... An external form provider can be added later; not added now."). Contact uses email + phone only; no backend; no external form provider added.
- Removed residue `Media replaceable; no code change.`, `Replaceable media.`, empty `sampleNote`, `replaceableNote`, `heroCaption`, `no code change`, `not added now`.
- `npm test`, `npx tsc --noEmit --noUnusedLocals --noUnusedParameters`, `npm audit` 0, `npm run build`.
- Local Lighthouse honest: mobile + desktop Accessibility 100, Best-Practices 100, SEO 100, CLS 0; performance env-dependent local. no claiming deployed 100.
- Update .md + Docs. Cleaning; kill background; `npm run clean`. No em dash.

## 1.1.3

- Real person personal portfolio `Rizal Hakim`, ship welder; personal ship-welder; no `Demo`/`Sample`/fake; no invented certs/stats; `certifications` empty; picked name + contact (not verified real); `example.com` + mailto.
- Real replaceable media: public-domain US Navy ship-welding photos (Wikimedia Commons) resized with `sharp`; real hero + gallery;  portrait; OG/logo `Rizal Hakim`.
- Rewrote text/description; removed `Demo`.
- No `outputDirectory` `NEXT_NO_ROUTES_MANIFEST`.
- Run build + `npm audit` 0 + Lighthouse (honest local: a11y/bp/seo 100; perf env). Update .md + Docs. Clean background + `npm run clean`. No em dash.

## 1.1.2

- Cleaning: `npm run clean` (`scripts/clean.mjs`) removes `node_modules`, `.next`, `out`, `dist`, `build`, `.vercel`, `.output`, `.turbo`, `.cache`, `coverage`, `.nyc_output`, `tmp`, `var`, `.tmp`, `.temp`, `*.tsbuildinfo`, `next-env.d.ts`, logs, `.DS_Store`, `Thumbs.db`, `Desktop.ini`; not source/Docs/public/package-lock/AGENTS.md/vercel-agent-skills.
- Added `.vercelignore` + `.dockerignore`. Enhanced `.gitignore`. `npm cache clean --force` used. `/tmp` screenshot artifacts removed. Reproducible `npm install` + `npm run build` + `npm audit` 0. No em dash.

## 1.1.1

- Footer simplified to ONLY `Personal portfolio of Rizal Hakim. <Year />`.
- Fixed `::selection`, `.btn` `user-select:none`, `.btn.secondary` `--surface-2`, hover contrast (light + dark).
- Fixed desktop navigation missing: separate `.desktop-nav` outside `<details>`; `.mobile-nav` `<details>`; responsive `@media`.
- Rich animation + shades + contrast; reduced motion.
- SEO/Lighthouse trace + fixes: `label-content-name-mismatch`, `link-text`, `llms.txt` links. Local Lighthouse mobile 100/100/100/100; desktop 98/100/100/100. npm audit 0.
- Read Next.js AGENTS.md + `node_modules/next/dist/docs`.
- `Docs/TRACE.md`. Updated .md. No em dash. No emojis.

## 1.1.0

- Mobile redesign: collapsible sidebar navigation (native `<details>`, expand/collapse, no JS, no-JS fallback, keyboard + aria, no horizontal overflow, both themes, reduced motion); desktop full nav.
- Footer year auto-update/sync (server-rendered + client `<Year>`, no-JS fallback).
- Updated PLAN.md, README.md, Docs/*.md. Re-captured screenshots. Build + `npm audit` 0. No em dash. No emojis. No fabrication.

## 1.0.0

- Initial personal ship-welder portfolio.
- Next.js 16.5.0 + React 19.3.1 + TypeScript 5.9.3 static export; minimal pinned stable deps; 0 npm audit vulnerabilities at check.
- Bilingual `/en` + `/id`; hand-rolled i18n; per-locale SEO; hreflang; language switcher.
- Light + dark; no-flash; toggle; reduced motion; WCAG AA intent.
- SEO + GEO: canonical, hreflang, sitemap, robots, llms.txt, OG/Twitter, JSON-LD (Person, WebSite, CreativeWork, BreadcrumbList, FAQPage); no em dash; no emojis;  claims.
- Replaceable media `public/media` + manifest; honest clearly-marked samples (`generate_image` failed `Invalid credential`); original SVG logo/favicon; sharp-built favicon set + OG; no hardcoded media; no hotlink; no base64.
- Favicon full set + manifest; OG 1200x630 default + per-locale.
- No Testimonials. Personal personal ship-welder. No invented certs/stats/reviews. Clearly-labeled demo + sample clearly marked.
- Security: no secrets; safe JSON-LD; no `dangerouslySetInnerHTML` untrusted; no eval; CSP + headers `vercel.json`; `.gitignore`; `.env.example`.
- Portable static `out/`; Vercel free-tier compatible (honest ToS); any static server/machine; no DB; no always-on; nothing dies idle; `.gitignore` for GitHub.
- all vercel-agent-skills (9) honestly incorporated; antislop.
- Screenshots: real rendered homepage mobile + desktop in Docs/screenshots; README after Usage.
- PLAN.md root; README.md root; all other .md in Docs/; provided `vercel-agent-skills/` untouched.

No em dash. 
