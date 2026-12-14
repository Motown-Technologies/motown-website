# SEO changelog: /services/web-design/

Date: 2026-12-14
Files: src/pages/services/web-design.astro

## Checked and fine

- Title "Web Design & Development Services | Motown Solutions" (52 characters) already covers both search phrasings; left as is.
- One H1 naming the service, canonical URL, own Open Graph image, BreadcrumbList and FAQPage markup.
- "What usually brings people to us" is specific (URL maps and 301s, WordPress upkeep, phone layouts, single-offer landing pages, post-launch monitoring).
- Links to every specialist web page, two case studies and three blog posts; wireframe image has alt text.

## Technical

- Added Service JSON-LD ("Web design and development") through the BaseLayout service prop.

## Text

- Meta description ended on "built to convert", a stock phrase every agency uses. It now ends on "redesigns that keep your search rankings", which the page backs up with its URL-map and redirect process.
- H2s set to the site's sentence case: "What we design." and "How we design a site."
- Checked against the copy-editing review sweeps and humanizer patterns.

## Tracking

- Tagged the hero "Start your project" and closing "Get started" buttons with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has the Service JSON-LD, the new description and both data-cta links.
