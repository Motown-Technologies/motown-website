# SEO changelog: /services/software-development/

Date: 2026-12-14
Files: src/pages/services/software-development.astro

## Checked and fine

- One H1 naming the service, canonical URL, own Open Graph image, BreadcrumbList markup.
- Meta description (139 characters) lists the main types of software we build.
- Every capability card links to its specialist page; the page links to the senior-care concierge case study; team photo has alt text.

## Technical

- Added Service JSON-LD ("Custom software development") through the BaseLayout service prop.
- Title was "Custom Software Development | Motown Solutions" (46 characters). Now "Custom Software Development: Web Apps & APIs | Motown Solutions" (63 characters).

## Text

- Four capability descriptions were stock phrases ("responsive, scalable web apps built on modern frameworks", "built for performance and reliability", "at scale", "secure, well-documented"). Each now says what the thing is for, using the facts in its own bullet list:
  - Web applications: dashboards, client portals and internal tools your team uses in the browser.
  - APIs: let your systems, and your partners' systems, share data.
  - Cloud: applications hosted on AWS, Azure or Google Cloud and deployed automatically.
  - Mobile backend: the sign-in, sync and push notifications behind your mobile app.
- H2s set to the site's sentence case ("What we build.", "How we build software.", "Technologies we use."); H1 gained its period.
- Checked against the copy-editing review sweeps and humanizer patterns.

## Tracking

- Tagged the hero "Start your project" and closing "Get in touch" buttons with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has the Service JSON-LD, the new title and both data-cta links.
