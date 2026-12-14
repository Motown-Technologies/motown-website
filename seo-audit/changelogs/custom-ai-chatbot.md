# SEO changelog: /custom-ai-chatbot/

Date: 2026-12-14
Files: src/pages/custom-ai-chatbot.astro

## Checked and fine

- Title "Custom AI Chatbot for Your Business Documents | Motown Solutions" (64 characters) and meta description (158 characters; Google may trim the last word) say what the chatbot answers from and how it is kept honest.
- One H1, canonical URL, own Open Graph image, FAQPage markup.
- Specific copy (citations, saying "I don't know", permissions enforced outside the AI, a test set built from real questions).
- Links to RAG development, the auction-operations case study and two posts (RAG and fine-tuning explained, prompt injection explained).

## Technical

- Added Service JSON-LD ("Custom AI chatbot development") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- No copy changes.

## Tracking

- Tagged both "Plan my chatbot" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service, BreadcrumbList and FAQPage markup and both data-cta links.
