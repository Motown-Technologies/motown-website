# SEO changelog: /services/automation/

Date: 2026-12-14
Files: src/pages/services/automation.astro

## Checked and fine

- One H1 that names the service, canonical URL, own Open Graph image, BreadcrumbList markup.
- Meta description (150 characters) lists the main automation types.
- Every solution card links to its specialist page, and the page links to the auction-operations case study.

## Technical

- Broken link: the closing "View All Services" button pointed to the homepage (/). It now points to /services/.
- Added Service JSON-LD ("Business automation") through the BaseLayout service prop.
- Title was "Business Automation Services | Motown Solutions" (47 characters). Now "Business Automation Services: Workflows & RPA | Motown Solutions" (64 characters) to cover the two most-searched forms of the service.

## Text

- H2s moved from title case to the site's sentence case: "What we automate." and "How an automation project runs."
- The four process steps were consultant filler ("identify automation opportunities", "continuously improve automation"). They now say what happens: we map how the work gets done today and find the steps that repeat; plan each workflow and the systems it connects to; build and test it with your team; watch how it runs and adjust it as the process changes.
- Checked against the copy-editing review sweeps and humanizer patterns.

## Open question for the owner

- The closing section says "The first consultation is free." No other page or .agents/product-marketing.md states this. [NEED: confirm the first consultation is free.] Left unchanged until confirmed.

## Tracking

- Tagged the hero "Automate your workflow" and closing "Get started" buttons with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has the Service JSON-LD, the new title, both data-cta links and the /services/ link.
