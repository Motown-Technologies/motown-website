# SEO changelog: /freight-edi-integration/

Date: 2026-12-14
Files: src/pages/freight-edi-integration.astro

## Checked and fine

- Title "Freight & Transportation EDI Integration | Motown Solutions" (59 characters) covers both industry terms; meta description (151 characters) names the transaction sets carriers search for (204, 990, 214, 210, 997).
- One H1, canonical URL, specific copy on per-partner mapping and testing.
- Links to logistics software, data integration, the automation service page and both EDI posts (EDI explained for small carriers, the 204/990/214/210 explainer).

## Technical

- Added Service JSON-LD ("Freight EDI integration") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- No copy changes.

## Tracking

- Tagged both "Review my EDI setup" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup and both data-cta links.

## Update 2026-12-15

- New section "A VAN or an API." explains the two routes into a carrier's software. It names no vendor (owner decision).
- New section "Partner onboarding, one partner at a time." with three steps: map, test, go live (owner-confirmed scope). No fee is stated.
