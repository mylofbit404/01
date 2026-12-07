# Performance + lightweight + no idle death

- `output: 'export'`; static; no DB; no serverless; no always-on; no external runtime; no keep-alive; no cold start; idle ~0; nothing dies. 
- No JS baseline; minimal client; no waterfalls; no barrel; no third-party runtime; no remote font; no hotlink. 
- `next/image unoptimized` + pre-optimized + `width/height` + `srcset`/`sizes` + lazy + LCP `priority`; no CLS. 
- Small CSS; system fonts; no layout animation; reduced motion; `content-visibility`; `defer/async`; resource hints. 
- CDN; cache; immutable hashed; `stale-while-revalidate`; static `out/`. 
- Low-spec VPS; any machine; no OS-specific; no runtime. 

Targets in Docs/PAGESPEED.md; honest. 

No em dash.

Mobile sidebar uses native `<details>`, no JS. Footer year client tiny; no heavy. 
