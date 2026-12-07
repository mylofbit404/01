# PageSpeed + Core Web Vitals

**Targets (not asserted results):** mobile AND desktop; Performance 95+; Accessibility 100; Best Practices 100; SEO 100; LCP < 2.5s; INP < 200ms; CLS < 0.1; small total; no third-party. 

**How:** static HTML; no JS baseline; minimal JS; no blocking; system fonts (no remote); no layout shift (width/height + aspect-ratio); images `unoptimized` + pre-optimized + lazy + LCP priority + `sizes`; small CSS; no animation layout; reduced motion; CDN; cache; brotli; `content-visibility`; no em dash. No JS required. 

**Measured honestly (local headless Lighthouse on built `out/`, local static server, no CDN, not a deployed guarantee): with real replaceable ship-welding photos, Accessibility 100, Best-Practices 100, SEO 100, CLS 0; Performance is environment-dependent on local static serving + `output:'export'` (`unoptimized`, no CDN compression); targets not guaranteed on real Vercel CDN/device. `vercel-optimize` post-launch needs traffic + Observability Plus. Screenshots are not a performance measurement. See Docs/TRACE.md. 
