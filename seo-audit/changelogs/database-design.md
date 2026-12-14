# SEO changelog: /database-design/

Date: 2026-12-14
Files: src/pages/database-design.astro, src/content/blog/auction-house-spreadsheets.md

## Checked and fine

- Title "Database Design & Optimization Services | Motown Solutions" (58 characters) covers design and tuning searches; meta description (146 characters) lists the work.
- One H1, canonical URL, specific copy (constraints the database enforces, the missing index behind the slow page, migrations without table locks, rehearsed restores).
- Links to cloud application development, data warehouse and the software development service page.

## Technical

- Added Service JSON-LD ("Database design and optimization") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- The page had no published related post. Added it to the relatedPages of "Outgrowing spreadsheets: one record instead of three", the auction-house story about replacing three copies of the same data with one record. "Backups vs disaster recovery" already lists this page and will appear when it publishes on 2026-12-16.

## Text

- No copy changes.

## Tracking

- Tagged both "Review my schema" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and the new post link.
