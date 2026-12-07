# Accessibility

Aimed at WCAG 2.2 AA. Honest; not a formal audit. 

- Semantic HTML; landmarks; one h1; ordered headings; `lang`; `dir`. 
- Keyboard; `:focus-visible`; skip link; `aria-current`; `aria-label`; `aria-pressed`; `role=alert`; `aria-live`; `aria-busy`. 
- Contrast both themes (verify); no color-only; `alt`; `sr-only`; `aria-hidden` icons. 
- Touch >=44px; no hover-only; responsive; no horizontal overflow; reduced motion; reduced transparency; `NO_COLOR` not relevant (no color required). 
- `<details>` native FAQ; `summary`.
- `CopyButton` `<button type=button>`, `aria-pressed`, `aria-label`, `aria-live`, `data-copied`, `Copied`, 44px, keyboard, `:focus-visible`, reduced motion, `mailto:` + `tel:`.
- `<details>` native collapsible sidebar navigation (mobile); expand/collapse no JS; keyboard; `aria-current`; `aria-label`; no horizontal overflow; 44px. 
- `prefers-color-scheme`; toggle; no-flash; no-JS. 
- No em dash; no emojis. 

Both themes work. Empty/loading/error. . 
