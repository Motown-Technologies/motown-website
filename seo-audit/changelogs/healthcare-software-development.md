# SEO changelog: /healthcare-software-development/

Date: 2026-12-14
Files: src/pages/healthcare-software-development.astro, src/content/blog/prototype-to-production-health-data.md

## Checked and fine

- Title "Healthcare Software Development | Motown Solutions" (50 characters) matches the search phrase; meta description (155 characters) names PHI handling, audit trails, HL7 and FHIR, consent, and documented controls.
- One H1, canonical URL, specific copy. The page makes no "HIPAA compliant" or certification claim it can't back.
- Links to SOC 2 readiness, API development and the software development service page.

## Technical

- Added Service JSON-LD ("Healthcare software development") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- The page had no links to any blog post. Added it to the relatedPages of "Taking a health data prototype into production", the story behind the senior-care build.

## Text

- Healthcare is one of the site's main audiences and there are three healthcare case studies, but the page only reached them through the site navigation. Added one sentence to the closing paragraph linking the senior-care concierge app case study: resident names stay masked and every reveal is logged (the same facts the homepage shows for that project).
- Checked against the copy-editing review sweeps and humanizer patterns.

## Tracking

- Tagged both "Discuss a build" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links, the case study sentence and the related post.
