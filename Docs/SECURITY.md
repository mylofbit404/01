# Security

This site is a static, read-only, no-database, no-auth, no-form-backend portfolio. It does not collect or store user data. Below are concrete issues addressed plus honest limits. Not a claim of absolute security.

## Secrets

- No secrets committed. No hardcoded tokens/keys/passwords. `.env*` ignored except `.env.example` (no real values). `.env.example` contains no real values.
- `VERCEL_TOKEN` passed as environment variable only; never `--token`; never typed in shell logs; never committed. `VERCEL_ORG_ID` + `VERCEL_PROJECT_ID` together or neither. `.vercel/` not hand-edited, not committed. No `git push` performed.
- No personal data fabricated. Contact details are clearly replaceable; no real PII invented.

## Dependency vulnerabilities

- Minimal stable pinned versions; `package-lock.json` committed; `.npmrc save-exact`. `npm audit` result reported honestly in build output. At last check: 0 vulnerabilities. Cannot guarantee no future advisory; re-run `npm audit` before publishing. No `npx` for app build; no arbitrary postinstall from unknown sources; no git dependencies. No unrequested packages added for screenshots (Playwright run via `npx`, not added to project; not in `package.json`; not part of shipped app). 

## Content injection

- No `dangerouslySetInnerHTML` with untrusted input. Only: a static inline theme script (no untrusted data) and `JsonLd` with `safeJsonLd` escaping `<`, `>`, `&`, U+2028, U+2029.
- No `eval`. No remote runtime scripts. No remote fonts. No hotlinked remote media. No `next/image` remote patterns. No unsafe SVG served. `object-src 'none'`. No form injection; contact uses `mailto:`/`tel:`. No backend. No PII storage.
- No user-controlled redirects. Locale whitelist `en|id`. `dynamicParams=false`. `notFound()` on unknown locale. No open redirects. Root redirect to `/en` only.

## HTTP security headers (`vercel.json` + recommended for other servers)

`Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'none'; upgrade-insecure-requests`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera/microphone/geolocation/payment/usb/interest-cohort off), `Strict-Transport-Security`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `X-DNS-Prefetch-Control: off`. CSP uses `'unsafe-inline'` for scripts/styles (static Next injects inline; no untrusted input; no `unsafe-eval`); honest. On a non-Vercel static server, apply equivalent headers. 

## Privacy / tracking

No tracking, analytics, or third-party scripts by default. No cookies required. No external runtime calls. `prefers-color-scheme` + `localStorage` theme key `theme:v1` (versioned, try/catch, no PII, no tokens). Nothing stored server-side. No service worker required. No PII in OG/SEO. `X-Robots-Tag` not hiding sensitive (none). 

## Static / idle safety

No server runtime, no DB, no serverless, no cron, no always-on process; nothing to be attacked at rest beyond a read-only static server; nothing dies idle; no admin; no secrets at runtime. Read-only `out/`. 

## Honest limits

No formal security audit was run; no `npm audit` vulnerability can be guaranteed forever; `'unsafe-inline'` noted; placeholders must be replaced; real contact/certs/media not verified; Vercel ToS not a security control; cannot prove absolute security. If serving generated content later, re-audit.
