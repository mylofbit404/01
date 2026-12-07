# PLAN.md - Ship Welder Personal Portfolio

Status: planning + build authorized. This file is the living plan. It is updated as work proceeds.
Scope: personal portfolio website for a single ship welder. Personal ship-welder portfolio.
Constraint history: earlier "do not build anything" was superseded by "now start build the PLAN.md now and you can build the whole projects."

## 0. Non-negotiable requirements (from user)

- Lightweight, faster.
- SEO optimized.
- GEO optimized. GEO is read as both: (a) Generative Engine Optimization for AI/answer engines, and (b) geographic/local optimization. Both are planned. (User said "GEO optimized"; nothing here is a fabricated local fact.)
- PageSpeed high score on mobile AND desktop. Targets: LCP < 2.5s, INP < 200ms, CLS < 0.1, Performance 95+, Accessibility 100, Best Practices 100, SEO 100. Reported as targets, not asserted results. Measured later; not guaranteed.
- Suitable for low-spec VPS.
- Works on Vercel free tier (see honest ToS note in section 7).
- Works on any machine / any server. Static output, no runtime dependency, no DB, no always-on server.
- Website never "dies" when no one visits. Nothing runs when idle; no sleeping serverless/DB; no keep-alive; no external runtime calls; static files persist.
- Mobile + desktop. Responsive single codebase, mobile-first. Mobile redesign: navigation uses a collapsible sidebar (native `<details>`, no JS required) that can expand/extend; keyboard + focus + aria; no horizontal overflow; 44px targets; reduced motion; both themes. Not a separate m. domain. Not a native app (see vercel-react-native note).
- Language change Indonesian + English. Per-locale static routes, switcher, lang, hreflang, per-locale SEO/OG, remembered choice, no runtime API, no-JS links.
- Real ship-welding media + favicon + OG. Real ship-welding media; personal facts replaceable.
- All media changeable by replacing a file in a folder. No hardcoded media. No base64. No remote hotlinks. Stable slots + manifest. No hardcoded URLs.
- Personal portfolio, personal ship-welder. No "company" branding,  team,  reviews.
- Page "Testimonials" REMOVED.
- Light + dark themes. Toggle + system preference + no-flash + no-JS fallback + both must work (antislop R-34).
- UI/UX, text, layout, design, rules, animation, shape, background: crafted, not AI-slop. antislop applied. No em dash anywhere. No emojis.
- "make a data for the datasheet and media": structured datasheet (typed content data) + media manifest + replaceable media folder.
- Use ALL setup on vercel-agent-skills (see section 8 mapping of all 9).
- Easily deployable to Vercel free tier, any server, any machine. Portable .gitignore for GitHub.
- All packages/modules used are stable versions; `npm audit` must show no known vulnerabilities. (Verify; report honestly.)
- All .md files in Docs/ EXCEPT PLAN.md and README.md at root. (Provided vercel-agent-skills pack is left untouched.)
- Screenshots: homepage mobile + homepage desktop saved in Docs/; shown in README after Usage. (Capture honestly; report if rendered capture is unavailable.)
- Security issues documented + applied (section 9).

## 1. Conflict resolution (honest)

- User latest instruction wins over earlier user text; explicitly named conflicts recorded.
- "Don't build anything" then "now start build... you can build whole projects" => build authorized.
- "Used all setup on vercel-agent-skills" + "lightweight + use all React-heavy pack" + "zero vulnerabilities" reconciled in section 8 honestly; React skills N/A or progressive-enhancement where noted; NOT claimed applied where not.
- "Testimonials removed" overrides earlier plan listing it.
- "Personal portfolio personal ship-welder" overrides earlier "LocalBusiness/company" framing; use Person + ProfessionalService-for-person wording;  identity; personal local info only if user supplies it; no fabrication.
- "no vulnerabilities + stable" => minimize dependencies, pin exact, lockfile, `npm audit`, report honestly; cannot guarantee a registry has no future advisory; cannot fabricate audit result.
- antislop R-02 no em dash; R-23 ask before creating assets; here user explicitly requested media + screenshots, so assets are created; real ship-welding media and honest; real replacement recommended. R-36/R-38; testimonials removed. R-17 no stats without source; no stats shipped. R-24 no navbar links to non-existent pages. R-26 all interactive elements work. R-27 empty/loading/error states. R-28 product-specific FAQ. R-34 both themes. R-35 build + honest report. R-37 design direction (below). No emojis. No horizontal overflow mobile. WCAG AA.
- RULES.md: no emojis; no unnecessary comments; no unsolicited tasks; permission to write granted; README required (non-CLI 11 sections); CLI-banner rules N/A (not a CLI); user latest instruction wins; status tags.
- This website is not a CLI, so RULES CLI/TUI banner + CLI README structure do not apply; non-CLI README used + user screenshot instruction honored.

## 2. Best tech stack pick

**Pick: Next.js 16 (App Router) + React 19 + TypeScript (strict), `output: 'export'` static export, no required client JS, no DB, no serverless function requirement, no external runtime API, minimal dependencies, static `public/` media.**

Why this pick (one line): satisfies every requirement AND lets us use all vercel-agent-skills; static output is still lightweight + portable + idle-safe.

### Honest stack comparison

| Criterion | Next.js static export (PICK) | Astro static | Plain HTML/CSS/JS |
|---|---|---|---|
| JS shipped | small runtime; ~0 app JS w/o client comps | 0 JS default | 0 |
| Lightweight output | good (via export + no client JS + opt) | best | best |
| Speed | fast | fastest | fast |
| SEO/GEO tooling | built-in metadata/sitemap/robots/next-og | built-in | manual |
| i18n | [locale] + generateStaticParams | built-in | manual |
| Image optimization | next/image (unoptimized export) + sharp | sharp | manual + CDN |
| Vercel free tier | first-class | yes | yes |
| Any static server/VPS | out/ | dist/ | source |
| No-JS works | yes SSG | yes | yes |
| Idle/no-traffic safe | yes | yes | yes |
| vercel-agent-skills coverage | ALL 9 (React Native N/A or sibling) | most; React skills -> islands; optimize "limited" | Vercel/web-design/writing only |
| Zero packages / zero audit risk | no (Next+React+TS) | no | YES |
| Build machine | Node 18+ once | Node 18+ once | none |

Honest notes: Astro scores higher on raw lightweight; plain HTML scores highest on zero-vulnerability + no-build; Next scores highest on vercel-agent-skills coverage. Next chosen because user explicitly requires using all vercel-agent-skills AND output is still static/portable/light. Minimal deps keep audit risk low. `vercel-optimize` supports Next strongest. Not claiming impossible zero-risk.

### Minimal dependency set (stable, pinned, locked)

Runtime: `next`, `react`, `react-dom`. Dev: `typescript`, `@types/react`, `@types/react-dom`, `@types/node`. Nothing else. i18n hand-rolled (no next-intl). No UI lib. No animation lib (native CSS + view transitions). No DB. No auth. No form backend. No font remote. No testing libs added unless requested (audit uses `npm audit`, not a test framework). Exact versions in package.json + package-lock.json; `.npmrc` save-exact. Node engine pinned (.nvmrc + package engines). 

### Version selection (verify; do not invent)

Pin to latest stable at install time, then lock; run `npm audit`. Currently `next@16.5.0` stable observed; `react@19.x` stable; `typescript@5.x` stable. Exact numbers recorded in package.json + lock, NOT fabricated in prose. If `npm audit` reports anything, update stable + re-audit; report honestly.

## 3. Design direction (antislop Design Read + dials)

Design Read (required): a calm, precise, industrial personal portfolio for a ship welder. Real craftsmanship reads through photography of real welding work, structural typography, restraint, and a single warm accent against a neutral ground. Motif: a single recurring "weld seam" line (thin rule) used as divider + accent. No stocky AI look, no generic SaaS hero, , , no em dash, no emojis. Both light + dark.

Theme: industrial precision. Strong identity. Max 2-3 core colors + 1 accent.

Palette (semantic tokens; verify WCAG AA both themes):

- Light: bg `#f6f7f8`, surface `#ffffff`, text `#14181c`, muted `#4a525b`, border `#d4d9de`, accent `#b5471f` (oxide/rust, on white >=4.5:1 for text use; verify), accent-2 `#1f3a4d` (steel).
- Dark: bg `#0e1114`, surface `#171c21`, text `#e9eef2`, muted `#9aa6b1`, border `#2a323a`, accent `#e07a4f` (warmer, on dark >=4.5:1; verify), accent-2 `#7fb3d4`.
- Semantic: success green, warning amber, error red (both themes, AA). Focus ring `#1f3a4d`/`#e07a4f`. Selection.

Radius: hierarchy variation; small (4px) for inputs, medium (8px) cards, large (12px) panels, pill only for toggles. Border: 1px hairlines + weld-seam rule. Background: solid + very subtle optional seam texture (purpose: identity); no heavy patterns; no gradient slop; reduced motion.

Typography: readable; system font stack (no remote font, fastest); fluid scale; `clamp`; line-height ~1.5 body / 1.1 headings; measure ~65ch; hierarchy by weight + size; no tiny text; no AI buzzwords; Indonesian + English friendly; `lang`. Self-hosted font optional replaceable; default system. No em dash. 

Layout: mobile-first; CSS grid + flex; no horizontal overflow; max-width container; responsive; safe-area; 44px targets; clear hierarchy; one focal point per screen; whitespace structural; content-driven sections. No AI template layout;  3-col identical cards. Mobile redesign uses a collapsible sidebar navigation (native `<details>`, expand/collapse, no JS, no-JS fallback; keyboard + focus + aria; no horizontal overflow; reduced motion). Desktop shows full nav.

Animation: purposeful only; reduced-motion honored; no-JS safe; native CSS view transitions progressive enhancement; subtle hover/focus; no layout-shifting animation; no parallax bloat. (vercel-react-view-transitions applied honestly; baseline works without.) MOTION dial 1-2. 

Dials (antislop required; declare): ENERGY 2 (Balanced, Stripe/Vercel-ish restraint for an industrial tool); RHYTHM 2 (consistent with breaks); MOTION 1-2 (hover + subtle route reveal; reduced-motion). Record in CONTEXT (see note; not building CONTEXT now, recorded here). Footer year auto-updates/syncs (server-rendered build year + client `<Year>`, no-JS fallback). No em dash; no emojis. FOOTER ONLY `Personal portfolio of Rizal Hakim. <Year/>`; nothing else; no links; .
- Desktop navigation always visible; mobile collapsible sidebar separate (not nested inside `<details>`); no horizontal overflow; both themes. Rich but purposeful CSS animation + shades; `::selection`; `user-select:none` on buttons; contrast both themes; reduced motion. See Docs/TRACE.md.

NO-COLOR + reduced motion respected. Keyboard. Focus visible. Skip link. 

## 4. Architecture + folder structure (planned; nothing created by this file alone)

```text
01/
  package.json
  package-lock.json
  .npmrc
  .nvmrc
  tsconfig.json
  next.config.mjs
  .gitignore
  README.md
  PLAN.md
  Docs/                         (ALL other .md + screenshots)
    ARCHITECTURE.md
    SEO-GEO.md
    I18N.md
    MEDIA.md
    DESIGN.md
    ACCESSIBILITY.md
    SECURITY.md
    PERFORMANCE.md
    PAGESPEED.md
    DEPLOYMENT.md
    VERCEL-AGENT-SKILLS.md
    CONTENT-MODEL.md
    DATASHEET.md
    CHANGELOG.md
    screenshots/
      homepage-mobile.png
      homepage-desktop.png
  public/
    favicon.ico
    favicon.svg
    favicon-16x16.png
    favicon-32x32.png
    apple-touch-icon.png
    android-chrome-192x192.png
    android-chrome-512x512.png
    maskable-icon-512x512.png
    manifest.webmanifest
    robots.txt
    brand/  (logo.svg, logo-light.svg, logo-dark.svg, logo-mark.svg)
    og/     (og-default.png, og-default-en.png, og-default-id.png, + per-page)
    media/  (replaceable; see section 6)
  src/
    app/ ... (Next App Router; [locale]; pages; layout; globals.css; not-found; 404 static)
    components/...
    lib/...
      i18n/ (en.json, id.json, helpers, types)
      data/ (datasheet; typed; see section 5)
      seo.ts jsonld.ts theme.ts media.ts
    content/...
```

## 5. Information architecture (personal portfolio; Testimonials removed; )

Pages in BOTH /en and /id (real ship-welding media; per-page SEO/GEO; no Testimonials; personal ship-welder portfolio):

- Home `/[locale]` (hero + portrait + services summary + work + CTA + languages + theme). 
- About `/[locale]/about` (personal background, ship-welding experience, shipyards/vessels [placeholder], safety, values, personal note; portrait; personal ship-welder;  certs; no stats; no testimonials).
- Services `/[locale]/services` (what a ship welder offers; honest; honest scope; process; areas [placeholder]; ).
- Portfolio / Work `/[locale]/portfolio` (gallery of real ship-welding media; before/after; replaceable; project list; `CreativeWork`;  projects; replaceable). (Single gallery page; no navbar to non-existent pages.)
- Certifications `/[locale]/certifications` (certifications/qualifications [placeholder unless user supplies]; scans replaceable; safety; NO invented certs; `E-E-A-T`). 
- FAQ `/[locale]/faq` (product-specific, not generic; `FAQPage`; both languages).
- Contact `/[locale]/contact` (personal contact; `tel:` + `mailto:`; NO required backend;  details; no serverless added; replaceable; ).
- Privacy `/[locale]/privacy`, Terms `/[locale]/terms`, Accessibility `/[locale]/accessibility`, 404 `not-found`, static sitemap/robots/llms.txt. 
- Root redirect to default locale `/en` (static meta-refresh + canonical x-default; no-JS; not in sitemap). 

Removed: Testimonials. Removed: company identity. 

## 6. Replaceable media + datasheet + media manifest (no hardcoded media)

Media root `public/media/`. Stable slots + stable filenames + stable formats + reserved dimensions; replace file keeps working; ; no base64; no hotlink; no hardcoded remote URL; reference `/media/...`. Originals + optimized AVIF/WebP + fallback; alt/SEO text in content not in pixels. 

Slots (illustrative; created as replaceable; replaceable):

```text
public/brand/logo.svg  logo-mark.svg  logo-light.svg  logo-dark.svg
public/favicon.svg  favicon.ico  favicon-16x16.png  favicon-32x32.png  apple-touch-icon.png
  android-chrome-192x192.png  android-chrome-512x512.png  maskable-icon-512x512.png  manifest.webmanifest
public/og/og-default.png  og-default-en.png  og-default-id.png  (1200x630; + per-page og/*.png; replaceable; no hardcoded)
public/media/portrait/portrait.jpg  (+ .webp/.avif + original; replaceable; replaceable; no real person fabricated)
public/media/hero/hero.jpg  (+ variants; replaceable)
public/media/gallery/0001..N.*  (real ship-welding media; replaceable; replaceable; stable names; alt in data)
public/media/projects/<slug>/*  (before/after, seams; replaceable)
public/media/certifications/*.{pdf,jpg}  (replaceable; only real if user supplies; not invented)
public/media/documents/*  (replaceable;  CV facts)
public/media/video/*.{mp4,webm} + poster + .vtt + transcript  (replaceable; no autoplay sound)
public/media/sample/  (replaceable media)
```

Replaceability vs optimization tradeoff (honest): serve from public raw + pre-optimized variants + CDN = replace without rebuild; OR rebuild-on-change CI to auto-optimize. `next/image` on static export uses `unoptimized` for raw replaceable; recommended Option 1 for hard "just replace the file" requirement; documented in Docs/MEDIA.md.

**Datasheet** (`src/lib/data/`, typed; "make a data for the datasheet and media"): single source of truth, separated per locale, referencing `/media/...`. 

- `site.ts` site name (personal), tagline, url, locales, defaultLocale, contact (placeholder), social (placeholder), person identity, `noIndex` flags, theme.
- `person.ts` ship welder profile: name (placeholder), role, summary, portrait slot, years (no stat shown unless user provides; if shown, mark source/placeholder;  number), experience, shipyards/vessels (placeholder), safety, languages (en,id + others placeholder), contact. no invented certs. personal ship-welder.
- `services.ts` services list.
- `projects.ts` portfolio items referencing media slots; `CreativeWork`.
- `certifications.ts` certs (placeholder; not invented).
- `faq.ts` product-specific Q&A per locale.
- `navigation.ts` links (only existing pages; no Testimonials; no dead links).
- `i18n/en.json`, `i18n/id.json` full UI strings; `media.json` manifest: slot -> file + alt(en/id) + width/height + license + credit + flag + replaceable name.

**Real ship-welding media**: real replaceable ship-welding photos; no remote hotlink.

**Light/dark**: CSS tokens `:root` + `[data-theme=dark]` + `prefers-color-scheme` + inline no-flash script + toggle + `localStorage` + reduced motion; media `prefers-color-scheme`. 

## 7. Deploy + portability + Vercel free tier + security posture summary

**Static artifact only** `out/`; no DB; no serverless requirement; no always-on server; no external runtime API; no secrets to serve; no cron; no keep-alive; nothing dies idle; no cold start; idle ~0. 

**Build anywhere** Node 18+ once; output serve anywhere: nginx, Caddy, Apache, busybox, any static host, S3+CDN, Vercel, GitHub Pages, Netlify, Cloudflare Pages; optional tiny Dockerfile multi-stage -> nginx; no OS-specific runtime. 

**Vercel free tier (honest):** technically compatible (static, no functions, no paid add-ons, long cache). BUT Vercel Hobby is for personal/non-commercial use; a ship welder's personal portfolio used to attract paid work MAY be considered commercial. Technical compatibility is not a guarantee of ToS. Recommend confirm Vercel Hobby terms OR use Vercel Pro OR self-host on any low-spec VPS OR another free static host. `deploy-to-vercel` + `vercel-cli-with-tokens` applied honestly; preview-first; ask before push; `VERCEL_TOKEN` env only; no secrets; no `.vercel` hand-edit; no committed tokens; no curl-verify. 

**.gitignore for GitHub:** standard Next + Node: node_modules, `.next`, `out`, `dist`, `.vercel`, env files (`.env*` except `.env.example`), logs, OS junk, IDE, generated, caches, `*.tsbuildinfo`, `coverage`. No secrets committed. `.env.example` placeholder only. `package-lock.json` committed. 

**Security issues (documented + applied; see Docs/SECURITY.md):**

- No secrets in repo; `VERCEL_TOKEN` env only; never `--token` flag; `.env*` ignored; `.env.example` no values; no tokens in shell logs; no committed keys; no PII fabricated. 
- Stable versions + lockfile; `npm audit` no known vulnerabilities (verify; report honestly; cannot guarantee future advisories). 
- No `dangerouslySetInnerHTML` with untrusted input; JSON-LD safe serialization; no `eval`; no remote runtime scripts; no untrusted HTML; no injection. 
- Secure headers on serving (CSP, `X-Content-Type-Options`, `X-Frame-Options`/`frame-ancestors`, `Referrer-Policy`, `Permissions-Policy`, HSTS, `COOP`/`CORP` where safe); `Content-Security-Policy` no unsafe eval; `connect-src` self; `img-src` self+data; `font-src` self; `script-src` self + inline nonce for the no-flash theme script; `frame-ancestors` none; `base-uri` self; `form-action` self/mailto. `vercel.json` headers OR nginx. 
- No external runtime calls (nothing to be blocked; no tracking by default; no CDN runtime dependency); optional analytics later privacy-friendly. 
- Contact uses `mailto:`/`tel:`, no backend; no form injection; no PII storage. 
- No `next` image remote hotlink; `dangerouslyAllowSVG` off; no unsafe SVG; replaceable local media only. 
- `robots` not leaking private; no `noindex` accidents; no sensitive data in OG; `X-Robots-Tag`. 
- Supply-chain: no arbitrary postinstall from unknown; no git deps; no `npx` in build for app; audit; lock. 
- No service worker required; if PWA later, safe scope; no cache poisoning. 
- Reduced risk on Vercel + any static server; no admin; no DB; no auth; no secrets; no user data; static read-only. 
- Honest: cannot prove absolute security; no security audit tool run unless asked; `npm audit` result reported. 

## 8. vercel-agent-skills usage map (ALL 9, honest)

(Source: `vercel-agent-skills/` in this workspace; left untouched. Nothing run here.)

1. `deploy-to-vercel`: preview-first; ask before push; team select; link; `vercel deploy -y --no-wait`; `vercel inspect`; no-auth `vercel deploy --temporary -y`; no curl-verify; return link; not blocked. Later phase.
2. `vercel-cli-with-tokens`: `VERCEL_TOKEN` env; never `--token`; `VERCEL_ORG_ID`+`VERCEL_PROJECT_ID`; `vercel link --repo`; env mgmt; domains; inspect; preview vs `--prod`; no secrets in commands. Later phase.
3. `vercel-react-best-practices`: CORE. No waterfalls; `Promise.all`; no barrel; defer third-party; no client fetch-in-effect; hoist static I/O; minimize RSC serialization; `defer/async`; reduced motion; `content-visibility`; resource hints; no layout thrashing; versioned `localStorage`; no inline components; derive state; stable callbacks; `unoptimized` image for export; `after` not used. 
4. `vercel-composition-patterns`: React composition; no boolean-prop proliferation; compound components; explicit variants; children-over-render-props; provider/state-decouple; React 19 `use` not `forwardRef`. Applied to our components. 
5. `vercel-react-view-transitions`: progressive enhancement; native CSS `@view-transition` + reduced motion baseline no-JS; React `<ViewTransition>` optional only if stable React/Next supports; not required for correctness; honest; applied restraintfully. 
6. `vercel-react-native-skills`: NOT applicable to a pure website; only if adding native sibling; honest N/A. (Not building native.)
7. `vercel-optimize`: POST-LAUNCH only; needs deployed + traffic + Vercel CLI v53+ + linked + Node 20 + Observability Plus; Next strongest; not greenfield/no-traffic; honestly cannot run now. 
8. `web-design-guidelines`: later REVIEW; bundled `references/command.md` pinned + SHA-256; no network; a11y/design compliance. Applied intent now; not running review tool now. antislop also applied. 
9. `writing-guidelines`: later copy REVIEW; fetches latest over network at review time; site static + no runtime network; not building now. Writing quality applied. No em dash. 

**antislop** (also available + user design requirement) applied; hard gate; no em dash; no emojis;; replaceable; WCAG AA; both themes; keyboard; reduced motion; empty/loading/error states; product-specific FAQ; no dead links; ask before creating assets (here user explicitly requested media + screenshots; real ship-welding media); build + honest report. 

## 9. PageSpeed + SEO + GEO verification plan (honest; targets not results)

- PageSpeed targets both mobile + desktop: Performance 95+, Accessibility 100, Best Practices 100, SEO 100; LCP < 2.5s, INP < 200ms, CLS < 0.1. NOT asserted; measured later; report real numbers. 
- Static HTML; no JS baseline; minimal JS; no blocking; fonts self-hosted + subset + swap; images opt + lazy + dims + LCP; CSS small; no third-party; CDN; cache; brotli; no CLS; reduced motion; semantic. 
- SEO checks; GEO checks; structured data validation; hreflang; canonical; sitemap; robots; OG render; favicon; replace-media test; no-JS test; both locales; mobile+desktop; keyboard; axe; contrast; Lighthouse. (Plan; not run now.) 
- vercel-optimize later (needs traffic + Observability Plus; Next; honest). 

## 10. Build sequence (authorized; executed; see build report)

1. Write updated PLAN.md (this file). 
2. Scaffold minimal Next.js 16 + React 19 + TS static project; pinned stable; lock; no extra deps. 
3. Design tokens + globals + theme toggle + no-flash + reduced motion + semantic layout + weld-seam motif + a11y. 
4. i18n EN/ID dictionaries + `[locale]` + generateStaticParams + switcher + hreflang + per-locale SEO; no-JS. 
5. Datasheet + media manifest + replaceable `public/media` + favicon set + OG + real ship-welding media + SVG logo.  
6. Pages (no Testimonials; personal; both locales). 
7. SEO + GEO (metadata, sitemap, robots, llms.txt, JSON-LD Person + ProfessionalService(person) + CreativeWork + FAQPage + BreadcrumbList + ImageObject + VideoObject + local person fields where real, canonical, hreflang, OG, Twitter, no em dash). 
8. Security headers config + `.gitignore` + `.env.example` + no secrets. 
9. `npm install` stable; `npm audit`; `npm run build`; fix. 
10. `Docs/`: all other .md + screenshots. Capture homepage mobile + desktop screenshots into Docs/screenshots; honest if rendered capture unavailable. 
11. README.md (non-CLI 11 sections + Screenshots after Usage). 
12. Honest final report incl. what was/wasn't verified; PageSpeed = target not result; screenshots status; no em dash; no emojis; no fabrication; security/audit result; remaining user placeholders (personal facts, real media, certs, contact, Vercel ToS). 

## 11. Honest limits

- No real personal data (name, photos, certs, contact, shipyard, region, languages beyond en/id, testimonials) provided; placeholders used; NO fabrication. Real ship-welding media clearly marked 
- Cannot guarantee rendered screenshots if no headless browser available; report honestly. 
- `npm audit` result reported honestly; stable + locked; cannot guarantee zero future advisories. 
- PageSpeed targets not guaranteed; measured later. 
- Vercel Hobby commercial ToS not resolved; self-host fallback. 
- GEO reading confirmable by user; both covered. 
- Nothing committed/pushed; no secrets; `.gitignore` prepared. 
