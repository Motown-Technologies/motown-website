# SEO changelog: /ui-ux-design-services/

Date: 2026-12-14
Files: src/pages/ui-ux-design-services.astro, src/content/blog/building-for-people-in-grief.md

## Checked and fine

- Title "UI/UX Design Services | Motown Solutions" (40 characters) matches the search phrase; meta description (146 characters) lists the work and ends on testing before code is written.
- One H1, canonical URL, specific copy.
- Links to responsive web design and the web design service page.

## Technical

- Added Service JSON-LD ("UI/UX design") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- The page had no links to any blog post. Added it to the relatedPages of "Building a member app for a small support community", a case story full of design decisions made for the people using the app (a form that asks one small set of questions at a time, preset phrases before a blank box on the memorial wall).

## Text

- No copy changes.

## Tracking

- Tagged both "Start with research" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and the new post link.
