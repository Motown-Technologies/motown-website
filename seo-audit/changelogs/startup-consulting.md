# SEO changelog: /startup-consulting/

Date: 2026-12-14
Files: src/pages/startup-consulting.astro, src/content/blog/soc-2-explained-for-startups.md, src/content/blog/mvp-what-to-build-first.md

## Checked and fine

- Title "Startup Technology Consulting | Motown Solutions" (48 characters) matches the search phrase; meta description (148 characters) names the reader (startups without a CTO) and the stages covered.
- One H1, canonical URL, specific copy, and links to MVP development, fractional CTO, technical due diligence and prototype-to-production.

## Technical

- Added Service JSON-LD ("Startup technology consulting") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- Only one post linked here. Added the page to the relatedPages of "SOC 2 explained for startups" and "MVP scope: deciding what the first version leaves out", two founder questions the page covers. The related-posts block now shows three posts.

## Text

- No copy changes.

## Tracking

- Tagged both "Book a founder call" buttons (hero and closing) with data-cta. The fractional CTO page uses the same button text; the data-cta names keep the two pages apart in analytics.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and three related posts.
