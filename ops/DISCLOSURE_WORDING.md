# DISCLOSURE WORDING

Per-program disclosure wording templates. Use the generic wording in /disclosure and DisclosureBanner until specific programs are approved. Update these templates with the exact required wording from each program's terms after approval.

Last updated: 2026-12-19

## Generic wording (current, in use)

Site-wide (Footer and DisclosureBanner):
"Affiliate disclosure: This site contains affiliate links. If you click a link and make a purchase, we may earn a commission at no extra cost to you. Reviews are research-based unless noted."

Full page (/disclosure) generic wording covers: how it works, editorial independence, research-based reviews, programs we may participate in, and questions. See src/pages/disclosure.astro.

## Per-program wording (to be filled in after approval)

### Amazon Associates (if approved)

- Required statement (Amazon standard): "As an Amazon Associate I earn from qualifying purchases."
- Where to place: on pages containing Amazon affiliate links, near the links, and on /disclosure.
- Cookie length: 24 hours.
- Note: replace REPLACE_ME tag in src/data/affiliates.ts with the real tag.

### Brand-direct programs (Sihoo, HBADA, VIVO, etc.)

- Required statement: per program terms; typically "We may earn a commission from purchases made through links to [Merchant]."
- Where to place: on pages containing that merchant's links, near the links, and on /disclosure.
- Cookie length: per program terms (log in /ops/AFFILIATE_PROGRAMS.md).
- Note: replace REPLACE_ME ref in src/data/affiliates.ts with the real code.

## Checklist when a program is approved

1. Update src/data/affiliates.ts with the real tracking URL.
2. Add the program's required disclosure wording to /disclosure and to any page using its links.
3. Rebuild and run npm run check-links.
4. Log the application status in /ops/AFFILIATE_PROGRAMS.md.
