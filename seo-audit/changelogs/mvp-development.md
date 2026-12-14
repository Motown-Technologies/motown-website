# SEO changelog: /mvp-development/

Date: 2026-12-14
Files: src/pages/mvp-development.astro

## Checked and fine

- Title "MVP Development for Startups | Motown Solutions" (47 characters) matches the search phrase; meta description (153 characters) promises a scoped build in weeks and a full handover.
- One H1, canonical URL, FAQPage markup with founder questions.
- Links to prototype-to-production, startup consulting and three related posts (software brief, staging environments, what to own when a contractor builds your software).

## Technical

- Added Service JSON-LD ("MVP development") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- "MVP scope: deciding what the first version leaves out" lists this page as related, but the related-posts block only shows three posts and it was cut off, though it is the post closest to the page's own argument. Added a link to it after "Usually because nobody ever decided what wasn't in them.": the post walks through how to make that call.
- Checked against the copy-editing review sweeps and humanizer patterns.

## Tracking

- Tagged both "Scope my MVP" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and the new post link.
