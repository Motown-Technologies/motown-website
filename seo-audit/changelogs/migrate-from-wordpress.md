# SEO changelog: /migrate-from-wordpress/

Date: 2026-12-14
Files: src/pages/migrate-from-wordpress.astro

## Checked and fine

- Title "Migrate Off WordPress Without Losing SEO | Motown Solutions" (59 characters) answers the main worry in the search; meta description (153 characters) promises rankings kept, every old URL redirected and an easy CMS.
- One H1, canonical URL, FAQPage markup, the endoscopy-center case study linked twice, and three related posts.

## Technical

- Added Service JSON-LD ("WordPress migration") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- "When to leave WordPress, and when staying is fine" lists this page as related, but the related-posts block only shows three posts and it was cut off. It is the post a reader still deciding needs most. Added one sentence after "becomes a job of its own" linking to it: not sure yours has reached that point? It covers the signs, and when staying is fine.
- Checked against the copy-editing review sweeps and humanizer patterns.

## Tracking

- Tagged both "Plan my migration" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and the new post link.
