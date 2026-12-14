# SEO changelog: /services/ai-development/

Date: 2026-12-14
Files: src/pages/services/ai-development.astro, src/layouts/BaseLayout.astro

## Checked and fine

- One H1, canonical URL, own Open Graph image, BreadcrumbList markup (Home / Services / page).
- Each capability card links to its specialist page (custom models, fine-tuning, RAG, agents, integrations, MLOps), and related blog posts render at the bottom.

## Technical

- New site-wide option: BaseLayout takes a service prop and outputs Service JSON-LD (name, description, URL, provider Motown Solutions, area served United States). Pages had only Organization and breadcrumb markup, so nothing told search engines what service a page offers. This page now uses it; the other service and landing pages will get it as the loop reaches them.
- Title was "AI Development Services | Motown Solutions" (42 characters) and left the main search terms out. Now "AI Development Services: LLMs, RAG & Agents | Motown Solutions" (62 characters).
- Meta description grew from 113 to 147 characters and now ends on the reason to click: we start from the business problem and say whether AI is the right tool, which the page's own closing section promises.

## Text

- H1 "AI development that solves real problems." is a stock phrase. Now "AI development for the problems your team already has."
- H2s were in title case ("What We Build", "Our AI Process", "Models & Tools We Use") while the rest of the site uses sentence case with a period. Now "What we build.", "How an AI project runs." and "Models and tools we use."
- Checked against the copy-editing review sweeps and humanizer patterns.

## Tracking

- Tagged the hero "Start your project" and closing "Get in touch" buttons with data-cta for "CTA click" events.

## Verified

- npm run build passes with 0 errors; the built page has the Service JSON-LD, the new title, a 147-character description and both data-cta links.
