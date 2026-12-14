# SEO changelog: /dedicated-development-team/

Date: 2026-12-14
Files: src/pages/dedicated-development-team.astro

## Checked and fine

- Title "Dedicated Development Teams | Motown Solutions" (46 characters) matches the search phrase; meta description (155 characters) lists what the buyer gets.
- One H1, canonical URL, specific copy (named engineers who stay, a planned first fortnight, reporting written for whoever pays, handover notes kept throughout). No team size is stated, in line with the owner's rule.
- Links to fractional CTO, the software development service page and the post on what to own when a contractor builds your software.

## Technical

- Added Service JSON-LD ("Dedicated development team") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.

## Text

- No copy changes.

## Tracking

- Tagged both "Discuss a team" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup and both data-cta links.
