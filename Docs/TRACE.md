# Trace: UI/UX + light/dark + mobile/desktop + PageSpeed + SEO + GEO issues

Honest trace of issues found + fixes applied. Real Lighthouse numbers below (local `next build` + static server; not a deployed CDN; not a guarantee). No em dash. No emojis. . AGENTS.md Next rules read; no Next API issue introduced.

## Reported issue: footer noise

**Symptom:** footer had personal + built-with + links + back-to-top + sample note + year. 
**Root cause:** extra content in `Footer`. 
**Fix:** footer now ONLY `Personal portfolio of Rizal Hakim. <Year />`. Nothing else. `t.footer.copyright` + `<Year/>`. No links. No em dash. 
**Trace:** `Footer.tsx`. 

## Reported issue: light-mode drag 'Contact' + 'View work', Contact blends with white layout box

**Symptom:** in light mode, dragging cursor to select text on `.btn` 'Contact' + `.btn.secondary` 'View work', 'Contact' blends with white surface. 
**Root cause (traced):**
1. `::selection` was not styled; browser-default selection can make accent text unreadable. 
2. `.btn` allowed text selection on a button. 
3. `.btn.secondary { background: var(--surface) }` could blend with `.card`/`.surface` in light mode. 
4. `.btn:hover` only `transform`, no color/bg contrast guard. 
**Fixes:**
- `::selection { background: var(--accent); color: var(--accent-contrast); }`. 
- `.nav-list a::selection, .brand::selection, .lang-links a::selection`. 
- `.btn::selection { background: var(--accent-2); color: var(--accent-contrast); }`. 
- `.btn { user-select: none; -webkit-user-select: none; }` (buttons not selectable). 
- `.btn` `color: var(--accent-contrast)` on `--accent`; keeps contrast; `hover` `background color-mix` + `color accent-contrast`; not blending. 
- `.btn.secondary { background: var(--surface-2); color: var(--text); border }`; `hover` `border accent` + `color accent` + bg `--surface`; stands out on light `--surface` + `--bg`. 
- `.btn.ghost`. 
**Verify WCAG AA** both themes (not formal audit; colors checked intent; Lighthouse a11y 100 in run). 

## Reported issue: desktop navigation missing

**Symptom:** desktop navigation pages missing. 
**Root cause (traced):** navigation `<nav>` was inside a native `<details>`; when `<details>` is closed, UA hides `::details-content`; `display:block !important` on child `nav` does not reliably re-open closed `<details>`. Mobile-only pattern leaked to desktop. 
**Fix:** restructure. **Separate `<details class="nav-sidebar mobile-nav">` (mobile only) + separate `<nav className="desktop-nav">`.** 
- `@media (max-width: 860px)` `.mobile-nav` shown; `.desktop-nav{display:none}`. 
- `@media (min-width: 861px)` `.mobile-nav{display:none}`; `.desktop-nav{display:block}`. 
- Desktop nav outside `<details>`, always in DOM. 
**Verify output** `out/en/index.html` contains `class="desktop-nav"` full list `Home About Services Portfolio Certifications FAQ Contact`. Lighthouse a11y/seo 100. 

## Mobile redesign + light/dark + responsive issues traced

**Mobile:** native `<details>` collapsible sidebar; no JS; no-JS fallback; keyboard; `aria-current`; `aria-label`; no horizontal overflow `overflow-x:clip`; `44px`; `100%` on small; `safe-area`; `min()`; `@media max-width 860/480/380`; reduced motion; `orientation`. 

**Desktop:** full nav; `min-width 861/1200/1600`; responsive grid `auto-fit`; `max-width` `clamp`; no horizontal overflow. 

**Light + dark:** CSS tokens both; `data-theme` + `prefers-color-scheme`; no-flash inline; `<html>`; `colorScheme`; `theme-color`; `prefers-color-scheme` media; `prefers-reduced-transparency`; `NO_COLOR` N/A. **Both work.** Contrast intent WCAG AA; Lighthouse a11y 100. No hardcoded unreadable color. `::selection`. 

**Rich animation + shades + more responsive:** `@keyframes seam-in/card-in/fade-in`; `@starting-style`; `::details-content` transition; `@view-transition`; transitions on `.btn`, `.card`, `.gallery-item`, `.nav-list`, `.icon-btn`, `.lang-links`, `.details`; `color-mix`; `--shadow-sm/shadow/shadow-lg`, `--surface`, `--surface-2`, `--overlay`, `--seam`, `--accent`, `--accent-2`, semantic; `.weld-seam`; `user-select`. **Purposeful not slop.** `@media prefers-reduced-motion reduce` disables animation + transform + view transitions; no-JS; no layout-shifting; `will-change` not abused. 

## Remaining traced issues (honest, not hiding)

- **CSP `'unsafe-inline'`** for script/style (static Next injects inline; no untrusted input); no `unsafe-eval`. 
- **No-JS**: content + `<details>` + `mailto`/`tel` + `<a>` work; client routing + `<Year>` + `ThemeToggle` + view transitions are progressive enhancements. 
- **PageSpeed desktop ~98 not 100** in local run (TTI/FCP/LCP on no-CDN localhost; mobile 100; not asserting deployed 100). 
- **SEO/GEO not formally externally validated**; JSON-LD safe; no fabrication; no em dash. 
- **No real personal data/media/certs.** 
- **Footer year** static build + client sync; no-JS build year. 

## PageSpeed + SEO + GEO

- **Local Lighthouse** (headless, `out/`, no CDN): **Mobile Performance 100, Accessibility 100, Best Practices 100, SEO 100. Desktop Performance 98, Accessibility 100, Best Practices 100, SEO 100.** `CLS 0`, `TBT ~13`, `LCP/FCP ~900ms` local. **Not a guaranteed deployed score.** 
- SEO fixes applied: `label-content-name-mismatch` (`.brand` no `aria-label`; `.lang-links` visible + `sr-only`, no `aria-label`, `title`; match accessible name); `link-text` (`Read more Services` + `Read more About`, not two "Read more"); `llms.txt` now has markdown **links**. 
- `npm audit` **0**. 

## Next.js AGENTS.md

Read `node_modules/next/dist/docs/` (static exports, `not-found`, `json-ld`, `internationalization`, `keeping-pages-static`, `content-security-policy`, `metadata`, `Link`, `Image`, `output`). No breaking API misused; `output:'export'`; `dynamic='force-static'` on robots/sitemap; `dynamicParams=false`; `generateStaticParams`; `redirect` root. No `headers` in `next.config` (using `vercel.json`, not `next.config`, avoids `export-no-custom-routes`); no `i18n` Next config. `AGENTS.md` block left intact. No em dash in my content. 
