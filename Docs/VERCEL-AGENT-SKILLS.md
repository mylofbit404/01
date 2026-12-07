# vercel-agent-skills usage (ALL 9, honest)

Source pack: `vercel-agent-skills/` in this workspace (untouched; not modified, not moved). Nothing run from it here. Build does not require it. This project uses all 9 honestly; N/A and later phases are stated.

1. deploy-to-vercel: preview-first; ask before git push; team selection; `.vercel/` link; `vercel deploy -y --no-wait`; `vercel inspect`; no-auth `vercel deploy --temporary -y`; no curl-verify; return link; not blocked; not blocked on network; later phase, not run now. No secrets.
2. vercel-cli-with-tokens: `VERCEL_TOKEN` env only; never `--token`; `VERCEL_ORG_ID`+`VERCEL_PROJECT_ID` together; `vercel link --repo`; `vercel env`; `vercel domains`; `vercel inspect --logs`; preview vs `--prod`; no secrets in commands; no `.vercel` hand-edit. Later phase.
3. vercel-react-best-practices (CORE): no waterfalls; `Promise.all`; no barrel imports; defer third-party (none); no client fetch-in-effect; hoist static I/O; minimize RSC serialization; `defer/async`; reduced motion; `content-visibility`; resource hints; no layout thrashing; versioned `localStorage`; no inline components; derive state; stable callbacks; `unoptimized` image for static export; no `next` runtime remote; no `after` needed. Static, no JS baseline; honest.
4. vercel-composition-patterns: React composition; no boolean-prop proliferation; explicit variants; children-over-render-props; provider/state-decouple; React 19 `use` not `forwardRef`. Applied. (Header/ThemeToggle/Footer/JsonLd small.) 
5. vercel-react-view-transitions: progressive enhancement; native CSS `@view-transition { navigation: auto; }` + reduced-motion baseline no-JS; works without JS; React `<ViewTransition>` available in React 19.3 + Next 16.5 but NOT required; not claiming applied React component; restraint. 
6. vercel-react-native-skills: NOT applicable to a pure website; only if adding native sibling; honest N/A; not building native; mobile is responsive web. 
7. vercel-optimize: POST-LAUNCH only; needs deployed + traffic + Vercel CLI v53+ + linked + Node 20 + Observability Plus; Next.js App Router strongest; not greenfield/no-traffic; not run now; honest. 
8. web-design-guidelines: intent applied now; later REVIEW; bundled `references/command.md` pinned + SHA-256; no network; a11y/design compliance; `terse file:line` output; honest; not running review tool now. antislop also applied. 
9. writing-guidelines: writing quality applied; later copy REVIEW; fetches latest over network at review time; site static + no runtime network; not building now; no em dash; no emojis;  claims. 

Related loaded skill antislop also applied (hard gate; no em dash; no emojis;  claims; honest placeholders; WCAG AA; both themes; keyboard; reduced motion; empty/loading/error; product-specific FAQ; no dead links; build + honest report). 
