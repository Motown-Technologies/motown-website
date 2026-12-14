# SEO changelog: /ecommerce-development/

Date: 2026-12-14
Files: src/pages/ecommerce-development.astro

## Checked and fine

- Title "Custom Ecommerce Development | Motown Solutions" (47 characters) matches the search phrase.
- One H1, canonical URL, specific copy (typo-tolerant search, guest checkout and wallets, ERP and PIM sync, speed measured on a mid-range phone on mobile data).
- Links to Shopify development, headless commerce, the services hub and the Shopify custom-or-headless post.

## Technical

- Added Service JSON-LD ("Ecommerce development") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- Meta description was 161 characters, so Google cut the end off. Trimmed to 149 by replacing "payment, and fulfilment" with "payment and shipping" (the page's own word for it). The content is the same.

## Text

- No other copy changes.

## Tracking

- Tagged both "Start a store build" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and a 149-character description.
