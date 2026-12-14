# SEO changelog: /cloud-application-development/

Date: 2026-12-14
Files: src/pages/cloud-application-development.astro, src/content/blog/cloud-migration-route-by-route.md

## Checked and fine

- Title "Cloud Application Development & DevOps | Motown Solutions" (57 characters) covers both search phrasings; meta description (143 characters) names the three clouds and the work.
- One H1, canonical URL, specific copy (managed services vs plain servers, cold starts, tested rollbacks, alerts tied to user experience, tagging and budgets).
- Links to database design, cloud migration and the software development service page.

## Technical

- Added Service JSON-LD ("Cloud application development") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- Only one post linked here. Added the page to the relatedPages of "Cloud migration, route by route", so the related-posts block now shows two posts on the topic.

## Text

- No copy changes.

## Open question for the owner

- The cost-control card says "Most cloud bills we review have a quarter of spend attached to something nobody has looked at in a year." That is a stat-style claim. [NEED: confirm "a quarter" comes from real reviews; otherwise drop the figure.] Left unchanged until confirmed.

## Tracking

- Tagged both "Review my cloud setup" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and the new related post.
