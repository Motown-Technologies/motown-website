# SEO changelog: /custom-ai-model-development/

Date: 2026-12-14
Files: src/pages/custom-ai-model-development.astro, src/content/blog/testing-ai-features.md, src/content/blog/ai-feature-running-costs.md

## Checked and fine

- Title "Custom AI Model Development | Motown Solutions" (46 characters) matches the search phrase; meta description (155 characters) lists the work.
- One H1, canonical URL, specific copy (baseline before training, distillation, an evaluation set from real cases, private deployment, drift monitoring).
- Links to LLM fine-tuning, RAG development and the AI development service page.

## Technical

- Added Service JSON-LD ("Custom AI model development") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- The page had no links to any blog post. Added it to the relatedPages of two posts that match its argument: "Testing an AI feature before your customers do" (the page's measure-first evaluation) and "AI feature running costs" (the page's case for distilling into smaller, cheaper models). Both now show in the related-posts block.

## Text

- No copy changes.

## Tracking

- Tagged both "Talk through the use case" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and links to the two posts.
