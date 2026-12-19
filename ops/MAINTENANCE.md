# MAINTENANCE LOOP (Phase 5)

## Weekly
- Run `npm run check-links` after any change.
- Verify prices/specs/availability on top pages (manual, since no hands-on testing).
- Refresh outdated content (update pubDate/updatedDate).
- Review analytics and search performance (once analytics configured).
- Identify pages to improve (high impressions, low CTR/conversion) — once Search Console connected.
- Add internal links between new and existing pages.
- Plan next content batch.

## Monthly
- Review affiliate program terms and commission changes.
- Diversify programs so no single one is a point of failure.
- Review ranking and traffic trends.
- Check for broken external links (affiliate URLs) — verify each /go redirect still works.
- Audit content for near-duplicates.

## Tools
- `npm run build` — verify build.
- `npm run check-links` — internal link check.
- Search Console (owner to connect, human action) — traffic/queries.
- Analytics via PUBLIC_ANALYTICS_SRC env var (owner to set).