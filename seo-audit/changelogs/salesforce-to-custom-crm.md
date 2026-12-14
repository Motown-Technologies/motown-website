# SEO changelog: /salesforce-to-custom-crm/

Date: 2026-12-14
Files: src/pages/salesforce-to-custom-crm.astro, src/content/blog/build-vs-buy-software.md

## Checked and fine

- Title "Move From Salesforce to a Custom CRM | Motown Solutions" (55 characters) matches how owners phrase the search.
- One H1, canonical URL, own Open Graph image, FAQPage markup, the donation-platform case study linked twice.
- The LinkedIn short link /go/salesforce-to-custom-crm/ already redirects here with UTM tags (vercel.json).

## Technical

- Added Service JSON-LD ("Salesforce to custom CRM migration") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- Meta description was 174 characters, so Google cut the end off. Trimmed to 156 with the same three promises (audit the org, compare three-year costs, plan around the renewal).
- The page had no links to any blog post. Added it to the relatedPages of "Build vs buy software: count the cost of workarounds", which argues the same point for an over-customized tool.

## Text

- No other copy changes.

## Tracking

- Tagged both "Talk through my org" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links, the shorter description and the build-vs-buy post link.
