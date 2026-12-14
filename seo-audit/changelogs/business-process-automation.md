# SEO changelog: /business-process-automation/

Date: 2026-12-14
Files: src/pages/business-process-automation.astro

## Checked and fine

- Title "Business Process Automation Services | Motown Solutions" (55 characters) and meta description (150 characters) that ends on reporting what each process costs.
- One H1, canonical URL, specific copy (workarounds nobody documented, rules that disagree, exceptions routed to a person, approvals with escalation).
- Links to process optimization, RPA, the automation service page and two related posts (AI agent or automation, paperwork to data).

## Technical

- Added Service JSON-LD ("Business process automation") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- No copy changes. The page already reads in the site voice and passes the copy-editing and humanizer checks.

## Tracking

- Tagged both "Map a process" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup and both data-cta links.
