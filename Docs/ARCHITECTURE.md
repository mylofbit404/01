# Architecture

Next.js 16 App Router + React 19 + TS strict; `output:'export'`. 

`src/app/layout.tsx` root `<html lang>` + no-flash + `viewport`. `app/[locale]` generateStaticParams; `notFound`; Header/Footer; `main`. Pages server-rendered static; no client except ThemeToggle + error. `globals.css`. 

**i18n** `src/lib/i18n`. **SEO** `src/lib/seo`. **JSON-LD** `src/lib/jsonld`. **Datasheet** `src/lib/data`. **Media** `public/media` + manifest. 

**Static output** `out/`. No API. No DB. No serverless. No runtime. 

**Composition** small compound; no boolean proliferation; React 19 `use`; not `forwardRef`. Header uses native `<details>` collapsible sidebar; `Year` client tiny; Footer server. 

**Theme** CSS tokens; `data-theme`; no-flash. 

**No-JS** baseline. 

No em dash. 
