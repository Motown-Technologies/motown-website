# SEO changelog: /fractional-cto/

Date: 2026-12-14
Files: src/pages/fractional-cto.astro

## Checked and fine

- Title "Fractional CTO for Startups | Motown Solutions" (46 characters) matches the search phrase; meta description (150 characters) names the gap and the work.
- One H1, canonical URL, FAQPage markup.
- Specific copy (decision records, three engagement shapes, a monthly list of deliverables) and links to startup consulting, dedicated teams and the fractional-vs-full-time CTO post.

## Technical

- Added Service JSON-LD ("Fractional CTO") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- No copy changes.

## Open question for the owner

- The spend card says "Most seed-stage stacks have 30% of spend nobody has questioned in a year." The cloud application page makes a similar claim with a different figure ("a quarter of spend"). [NEED: confirm the figure, or drop it from both pages so they don't disagree.] Left unchanged until confirmed.

## Tracking

- Tagged both "Book a founder call" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service, BreadcrumbList and FAQPage markup and both data-cta links.

## Update 2026-12-15

- Title changed to "Fractional CTO Services | Motown Solutions" (42 characters); meta description (144 characters) now names startups and owner-run businesses (owner decision).
- Hero paragraph and the first FAQ no longer speak only to startups. New FAQ: "Do you work with businesses that aren't startups?"
- Engagements section links to /ai-audit/ for established businesses.
