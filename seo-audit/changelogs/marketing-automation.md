# SEO changelog: /marketing-automation/

Date: 2026-12-14
Files: src/pages/marketing-automation.astro

## Checked and fine

- Title "Marketing Automation Services | Motown Solutions" (48 characters) matches the search phrase; meta description (155 characters) lists the work and ends on attribution tied to revenue.
- One H1, canonical URL, specific copy.
- Links to data integration and the automation service page.

## Technical

- Added Service JSON-LD ("Marketing automation") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- No copy changes.

## Content gap

- No blog post covers marketing automation, CRM sync or lead follow-up, so the related-posts block is empty. A short explainer on why leads go cold between the form and the CRM would give the page a natural link.

## Tracking

- Tagged both "Plan the funnel" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup and both data-cta links.
