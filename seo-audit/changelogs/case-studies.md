# SEO changelog: /case-studies/

Date: 2026-12-14
Files: src/pages/case-studies/index.astro

## Checked and fine

- One H1, one H2 per case study, canonical URL, own Open Graph image.
- Every case study is linked with its sector, a one-line summary and the stack; the page is the hub the BreadcrumbList on each study points back to.

## Technical

- Added ItemList JSON-LD listing all six case studies in page order, built from src/data/caseStudies.ts so it updates when a study is added.
- Title was "Case Studies | Motown Solutions" (31 characters), which says nothing about the work. Now "Case Studies: Custom Software & AI Projects | Motown Solutions" (62 characters).
- Meta description was 158 characters. Trimmed to 146 by dropping the "Our work, told plainly:" lead-in; the facts and sectors are unchanged.

## Text

- No body copy changes.

## Tracking

- Tagged the closing "Start a conversation" button with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has the ItemList with six case study URLs, the new title and the data-cta link.
