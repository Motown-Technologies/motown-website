# SEO changelog: /landing-page-design/

Date: 2026-12-14
Files: src/pages/landing-page-design.astro

## Checked and fine

- Title "Landing Page Design & Optimization | Motown Solutions" (53 characters) covers design and optimization searches; meta description (148 characters) lists what the page delivers.
- One H1, canonical URL, specific copy (one promise in the prospect's words, proof placed where doubt occurs, the fewest form fields, tracking wired before launch).
- Links to UI/UX design and the web design service page.

## Technical

- Added Service JSON-LD ("Landing page design") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- No copy changes.

## Content gap

- No blog post covers landing pages or paid traffic, so the related-posts block is empty. A short explainer on why paid traffic needs its own page (one offer, one form) would give the page a natural link.

## Tracking

- Tagged both "Build a landing page" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup and both data-cta links.
