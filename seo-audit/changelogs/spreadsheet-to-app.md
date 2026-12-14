# SEO changelog: /spreadsheet-to-app/

Date: 2026-12-14
Files: src/pages/spreadsheet-to-app.astro

## Checked and fine

- Title "Turn an Excel Spreadsheet Into an App | Motown Solutions" (55 characters) uses the words owners search with; meta description (145 characters) opens on "Outgrown Excel or Google Sheets?" and lists what the app adds.
- One H1, canonical URL, FAQPage markup, links to prototype-to-production and the auction-house spreadsheets post.

## Technical

- Added Service JSON-LD ("Spreadsheet to app") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- The page had no case study, though the auction-house operations case study is exactly this job (three spreadsheets replaced by one record per item). Added the existing ProjectSummary block for that case study before the FAQ, the same proof block the automation service page uses. Its copy comes from src/data/caseStudies.ts, so nothing new was written.

## Tracking

- Tagged both "Replace my spreadsheet" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and the case study block linking to /case-studies/auction-operations/.
