# SEO changelog: /enterprise-software-development/

Date: 2026-12-14
Files: src/pages/enterprise-software-development.astro, src/content/blog/build-vs-buy-software.md

## Checked and fine

- Title "Enterprise Software Development | Motown Solutions" (50 characters) matches the search phrase; meta description (139 characters) lists the systems built.
- One H1, canonical URL, specific copy (an over-customized CRM, one definition of revenue, audit trails, replacing old systems piece by piece).
- Links to Salesforce to custom CRM, API development, healthcare and logistics software, and the software development service page.

## Technical

- Added Service JSON-LD ("Enterprise software development") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- The page had no links to any blog post. Added it to the relatedPages of "Build vs buy software: count the cost of workarounds", which makes the same argument as the page's first card (an over-customized product costs more to own than a purpose-built one).

## Text

- No copy changes.

## Tracking

- Tagged both "Book a systems review" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and the build-vs-buy post link.
