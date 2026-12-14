# SEO changelog: /services/

Date: 2026-12-14
Files: src/pages/services/index.astro

## Checked and fine

- Title "Custom Software, AI & Automation Services | Motown Solutions" (59 characters), canonical URL, own Open Graph image (/og/services.png).
- Links to all six service pages and every specialist landing page, grouped by topic. This page is the main internal-link hub for the service pages.
- No breadcrumb on the hub itself, which is correct: Breadcrumbs only render one level inside a section.

## Technical

- Heading order skipped a level: the H1 was followed straight by H3 service titles. The six service titles are now H2s (same styling), so the outline reads H1, then one H2 per service, then the specialist section.

## Text

- Meta description rewritten. It ended on "plus specialist work by problem", which reads as internal shorthand. It now says there is a page for each specific problem we solve.
- Closing line now says what happens after a visitor writes in ("we'll point you to the service that fits") instead of "we'll tell you how we can help".
- The second closing button said "Back to Home", which sends a buyer away from the funnel. It is now "See Our Work" and links to /case-studies/, matching the homepage hero.
- Checked against the copy-editing review sweeps and humanizer patterns.

## Tracking

- Tagged both closing buttons with data-cta ("Services: Get started", "Services: See our work"), so they send "CTA click" events to Vercel Analytics.

## Noted for later pages

- The specialist landing pages (/mvp-development/ and the rest) live at the top level, so they get no breadcrumb trail or BreadcrumbList markup. Handle when those pages come up.

## Verified

- npm run build passes with 0 errors; dist/services/index.html has one H1 and eight H2s and both data-cta links.
