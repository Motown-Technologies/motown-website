# SEO changelog: /it-strategy-consulting/

Date: 2026-12-14
Files: src/pages/it-strategy-consulting.astro

## Checked and fine

- Title "IT Strategy Consulting | Motown Solutions" (41 characters) matches the search phrase; meta description (149 characters) lists the deliverables.
- One H1, canonical URL, specific copy (current-state inventory, run cost separated from change cost, named decision owners, a twelve-to-eighteen-month horizon, quarterly reviews).
- Links to startup consulting, legacy modernization, the consulting service page and the cyber insurance questionnaire post.

## Technical

- Added Service JSON-LD ("IT strategy consulting") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- No copy changes.

## Tracking

- Tagged both "Book an assessment" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup and both data-cta links.
