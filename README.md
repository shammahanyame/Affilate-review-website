# Home Office & Ergonomic Workspace Review Site

Affiliate review site (niche: home office & ergonomic workspace equipment). Built with Astro (planned), static, Markdown content.

## Status
- Phase 2 in progress. See /ops/STATE.md for current status.
- Niche approved: home office & ergonomic workspace equipment.
- Domain: pending owner choice (see /ops/APPROVALS.md).

## Structure (planned)
- `/src/content/` — Markdown articles
- `/src/components/` — review/comparison/disclosure components
- `/src/pages/` — routes
- `/src/data/` — affiliate link manager (single source of truth)
- `/public/` — static assets
- `/ops/` — operations logs (state, decisions, content plan, approvals, reports)

## How to run (once built)
```bash
npm install
npm run dev
npm run build
```

## Owner notes
- No secrets in repo. Use environment variables or a local secrets file excluded from git.
- Affiliate links managed in one data file; redirects under `/go/<slug>`.
- All affiliate links use `rel="sponsored nofollow"`.
- See /ops/ for decisions, content plan, and approvals.