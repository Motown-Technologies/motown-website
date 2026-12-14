# SEO changelog: /services/mobile-development/

Date: 2026-12-14
Files: src/pages/services/mobile-development.astro

## Checked and fine

- One H1, canonical URL, own Open Graph image, BreadcrumbList and FAQPage markup (six questions buyers ask).
- "Where most mobile projects start" section is specific (token refresh, resumable uploads, offline sync, store review rules).
- Capability cards link to the cross-platform, mobile backend and app maintenance pages; team photo has alt text.

## Technical

- Added Service JSON-LD ("Mobile app development") through the BaseLayout service prop.
- Title was "Mobile App Development | Motown Solutions" (41 characters). Now "Mobile App Development: iOS & Android | Motown Solutions" (56 characters); "iOS and Android" is how most owners phrase the search.

## Text

- The "Native App or Web?" card linked to the MVP post, which only touches the question. It now links to the post written for exactly that choice (/blog/native-cross-platform-or-web-app/), with a description that matches it.
- App Maintenance card said "Ongoing support to keep your app running smoothly". It now names the work: testing on new OS versions, security patches and crash fixes once the app is live (the same facts as the page's own maintenance section).
- H2s set to the site's sentence case with a closing period ("What we build.", "Where most mobile projects start.", "How we build an app.", "More on mobile."); H1 gained its period.
- Checked against the copy-editing review sweeps and humanizer patterns.

## Tracking

- Tagged the hero "Start your app" and closing "Get started" buttons with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has the Service JSON-LD, the new title, both data-cta links and the new post link.
