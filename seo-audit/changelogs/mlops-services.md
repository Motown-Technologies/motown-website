# SEO changelog: /mlops-services/

Date: 2026-12-14
Files: src/pages/mlops-services.astro

## Checked and fine

- Title "MLOps & AI Guardrails Services | Motown Solutions" (49 characters) covers both search terms; meta description (155 characters) lists the work.
- One H1, canonical URL, specific copy.
- Links to AI agent development, AI integration, the AI development service page and two related posts (prompt injection explained, testing AI features).

## Technical

- Added Service JSON-LD ("MLOps and AI guardrails") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- No copy changes.

## Tracking

- Tagged both "Harden my AI feature" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup and both data-cta links.
