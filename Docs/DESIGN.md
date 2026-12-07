# Design (antislop + vercel web-design-guidelines)

**Design Read:** calm, precise, industrial personal portfolio for a ship welder. Real craftsmanship reads through replaceable photography, structural typography, restraint, single warm accent on neutral ground. Not generic AI. Personal ship-welder portfolio. 

**Motif:** weld-seam rule (`.weld-seam`) used as divider + accent. 

**Theme:** industrial precision. Strong identity. Max 2-3 core + 1 accent. 

**Light + dark:** CSS tokens; `data-theme`; `prefers-color-scheme`; no-flash inline; toggle; `localStorage` versioned; no-JS fallback; WCAG AA both; `color-scheme`. 

**Palette:** see globals.css tokens; verify contrast both themes; semantic success/warning/error; focus. 

**Typography:** system stack (no remote; fast); fluid `clamp`; ~1.5 body / 1.1 heading; ~65ch; hierarchy weight+size; no tiny; no AI buzzwords; no em dash; no emojis; bilingual; `lang`. 

**Layout:** mobile-first; CSS grid/flex; no horizontal overflow; `overflow-x: clip`; max-width; safe-area; 44px targets; one focal point; whitespace; content-driven; no AI template;  3-col; `min()`; `dvh`. **Mobile redesign:** collapsible sidebar navigation via native `<details>` (expand/collapse, no JS, no-JS fallback, keyboard + `aria`, no horizontal overflow, reduced motion, both themes); desktop full nav. 

**Animation:** purposeful; reduced-motion; no-JS safe; native `@view-transition`; subtle hover/focus; no layout shift; no bloat. 

**Dials (antislop):** ENERGY 2; RHYTHM 2; MOTION 1-2. 

**Shape:** radius hierarchy; hairline borders; `color-mix`; shadow elevation; no glass bloat. **Background:** solid + optional seam; no slop. 

**States:** empty, loading, error; keyboard; focus; skip; `aria`. No dead links; . 

No em dash. No emojis. 
