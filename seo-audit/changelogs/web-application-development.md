# SEO changelog: /web-application-development/

Date: 2026-12-14
Files: src/pages/web-application-development.astro, src/content/blog/auction-house-spreadsheets.md

## Checked and fine

- Title "Custom Web Application Development | Motown Solutions" (53 characters) matches the search phrase.
- One H1, canonical URL, specific copy, links to database design, API development and the software development service page.

## Technical

- Added Service JSON-LD ("Web application development") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- Added the page to the relatedPages of "Outgrowing spreadsheets: one record instead of three", the auction-house story of exactly this kind of build, so the related-posts block now shows three posts.

## Text

- The meta description ended mid-thought ("with the permissions, data model, and integrations."). Rewritten to finish the sentence: "...built with the permissions and integrations they need." (155 characters).

## Tracking

- Tagged both "Scope an application" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links, the new description and three related posts.
