# SEO changelog: /cloud-migration-services/

Date: 2026-12-14
Files: src/pages/cloud-migration-services.astro

## Checked and fine

- Title "AWS, GCP & Azure to Cloudflare Migration | Motown Solutions" (59 characters) names the source clouds and the destination, which is how people search for this move.
- Meta description (151 characters) names Workers, Pages, R2 and D1 and the fee structure.
- One H1 naming the service, canonical URL, specific copy on what moves where (Workers, Pages, R2, D1 with Hyperdrive, Cron Triggers and Queues) and what should stay put.
- Links to cloud application development, legacy modernization, the donation-platform case study, the software development service page and the route-by-route migration post. The old /cloudflare-migration/ URL already 301s here (vercel.json).

## Technical

- Added Service JSON-LD ("Cloud migration to Cloudflare") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- No copy changes.

## Tracking

- Tagged both "Review my cloud bill" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup and both data-cta links.
