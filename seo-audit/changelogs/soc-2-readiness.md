# SEO changelog: /soc-2-readiness/

Date: 2026-12-14
Files: src/pages/soc-2-readiness.astro

## Checked and fine

- Title "SOC 2 Readiness & Compliance Preparation | Motown Solutions" (58 characters) covers both phrasings; meta description (148 characters) lists the steps up to the auditor handoff. The page prepares clients for an audit and doesn't claim to issue the report.
- One H1, canonical URL, specific copy.
- Links to technical due diligence, cloud application development, the consulting service page and two related posts (SOC 2 explained for startups, the cyber insurance questionnaire). "Single sign-on explained" also lists this page and will appear when it publishes.

## Technical

- Added Service JSON-LD ("SOC 2 readiness") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- No copy changes.

## Tracking

- Tagged both "Book a gap assessment" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup and both data-cta links.
