# SEO changelog: /technical-due-diligence/

Date: 2026-12-14
Files: src/pages/technical-due-diligence.astro

## Checked and fine

- Title "Technical Due Diligence and Code Audit | Motown Solutions" (57 characters) covers both search terms; meta description (149 characters) lists what's reviewed and ends on the costed remediation plan.
- One H1, canonical URL, specific copy for both founders and investors.
- Links to SOC 2 readiness, prototype-to-production, startup consulting and three related posts. Six posts list this page as related; the block shows the three most on-topic.

## Technical

- Added Service JSON-LD ("Technical due diligence") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- No copy changes.

## Tracking

- Tagged all three contact links with data-cta: hero "Book an audit", the investor block's "Commission a review" and the closing "Book an audit". The investor link has its own name, so analytics can show whether founders or investors are the ones getting in touch.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup and all three data-cta links.
