# Replaceable media + favicon + OG

**No hardcoded media.** No base64. No remote hotlink. No hardcoded remote URL. Stable slots + stable names + stable formats + reserved dimensions; replace file keeps working. 

**Media root** `public/media`. **Manifest** `public/media/media.json` + `src/lib/data/media.ts`. Reference `/media/...`. 

Slots: `portrait/portrait.jpg`, `hero/hero.jpg`, `gallery/000N.jpg`, `projects/<slug>/*`, `certifications/*`, `documents/*`, `video/*` + poster + `.vtt` + transcript, `sample/*`. Brand `public/brand/logo*.svg`. 

**Favicon:** `favicon.ico`, `favicon.svg`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, `maskable-icon-512x512.png`, `manifest.webmanifest`. 

**OG:** `public/og/og-default.png`, `og-default-en.png`, `og-default-id.png`, 1200x630; per-page optional; `summary_large_image`; replaceable. 

**Formats:** AVIF/WebP + fallback + original; `srcset`/`sizes`; `width`/`height`. 

**Replaceability vs optimization (honest):** raw `public/` + pre-optimized + CDN + `unoptimized` = replace without rebuild; OR rebuild-on-change CI to re-optimize. NOT both perfect. Cache note: same-name replace may need revalidation. 

**Media status:** real **public-domain US-government ship-welding photos** from Wikimedia Commons (`SMAW.welding.navy.ncs.jpg`, `Underwater_welding.jpg`; US Navy; public domain; downloaded via `Special:FilePath`; resized with `sharp`;  personal portrait; no real photo of `Rizal Hakim`; no invented certifications; `license`/`credit` in `media.json`). `generate_image` attempted but failed `Invalid credential`. Original SVG logo/favicon + sharp-built favicon/OG. No hotlink; no hardcoded; replaceable; no `Demo`/`Sample`. `R-36`/`R-38`. 

**Datasheet:** see Docs/DATASHEET.md. 
