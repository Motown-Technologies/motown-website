# SEO changelog: /services/consulting/

Date: 2026-12-14
Files: src/pages/services/consulting.astro

## Checked and fine

- One H1 naming the service, canonical URL, own Open Graph image, BreadcrumbList and FAQPage markup.
- Strong "What brings clients to us" section written around real situations, with links to legacy modernization, startup consulting, fractional CTO and technical due diligence.
- Consultant photo has descriptive alt text.

## Technical

- Added Service JSON-LD ("IT consulting") through the BaseLayout service prop.
- Title was "IT Consulting Services | Motown Solutions" (41 characters). Now "IT Consulting: Strategy & Software Selection | Motown Solutions" (63 characters), naming the two consulting jobs buyers search for most directly.

## Text

- H2s made consistent with the rest of the site (sentence case, closing period): "What we advise on.", "What brings clients to us.", "How a consulting project runs.", "Read more about how we work." H1 gained its closing period.
- Two "read more" link descriptions repeated or garbled their titles. The due diligence link now says what the post covers (the evidence a reviewer asks for, and why to raise known problems first). The inherited-codebase link now says it is the story of a healthcare practice's website, matching the post.
- Checked against the copy-editing review sweeps and humanizer patterns.

## Tracking

- Tagged both "Schedule consultation" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has the Service JSON-LD, the new title and both data-cta links.
