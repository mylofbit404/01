# Deployment

**Vercel free tier:** `output:'export'`; no functions; no paid add-ons; `vercel.json`. No forced `outputDirectory`; Next emits `out/`, Vercel reads `.next`. No `outputDirectory`+`routes-manifest` conflict. No `headers` in `next.config`. No `.vercelignore` ignore `.next`. No `NEXT_TELEMETRY_DISABLED` secret. Node `.nvmrc` `20`, `engines`.

**Trace (real Vercel `NEXT_NO_ROUTES_MANIFEST`):** symptom `/vercel/path0/out/routes-manifest.json` not found. Root cause `vercel.json` `outputDirectory:"out"` forced output dir `out`, but `output:'export'` emits static `out/` without `routes-manifest.json`; `routes-manifest.json` lives `.next/routes-manifest.json`. Fix: remove `outputDirectory` from `vercel.json`; let Vercel Next builder use `.next`; `out/` still served as static; `output:'export'`. `buildCommand npm run build`. `framework nextjs`. No `next.config.headers`. `outputDirectory` not set. `npm audit 0`. Works Vercel free tier + any static server + any machine.

**Vercel log notes (not errors):** `npm warn Unknown env config cache-dir` (Vercel-injected npm cache env; not in project `.npmrc`; not app); `engines >=20.9.0 automatically upgrade...` (`.nvmrc 20`, Vercel Node 20 LTS; not app error); `NEXT_TELEMETRY_DISABLED=1` set. `npx vercel deploy -y --no-wait` (preview) or Git; ask before push; `--prod` only explicit. `VERCEL_TOKEN` env; no secrets; no `.vercel` edit. **Honest:** Vercel Hobby non-commercial; commercial ship-welder portfolio may need Pro OR self-host OR other free static host. Technical != ToS. 

**Any server/machine:** `npm install` (Node >=20.9); `npm run build`; serve `out/`. nginx/Caddy/Apache/busybox/any static; S3+CDN; GitHub Pages; Netlify; Cloudflare Pages; `npx serve`. No DB/runtime/always-on/secrets. Low-spec VPS. Optional Dockerfile multi-stage -> nginx `out`; `.dockerignore`. 

**GitHub:** `.gitignore`; `.vercelignore`; `.dockerignore`; `.env.example`; no secrets; `package-lock`; `npm run clean`; no commit/push performed. 

**Security headers:** `vercel.json`; equivalent nginx in Docs/SECURITY.md. 

**Skills:** deploy-to-vercel + vercel-cli-with-tokens (Docs/VERCEL-AGENT-SKILLS.md). vercel-optimize post-launch. 

No em dash. 
