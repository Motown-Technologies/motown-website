# SEO changelog: /blog/category/case-stories/

Date: 2026-12-14
Files: src/pages/blog/category/[category]/[...page].astro

## Checked and fine

- One H1, canonical URL, description (125 characters) that names the sectors.
- Lists the six published case stories.

## Technical

- Already covered by the category template fix (logged with /blog/category/ai/): the title is now "Case Stories from Client Projects | Motown Solutions Blog" (57 characters, was "Case stories | Motown Solutions Blog") and the breadcrumb's last step is "Case Stories from Client Projects" instead of carrying the "| Motown Solutions Blog" suffix.

## Text

- The blog's "case stories" and the site's "case studies" are two formats of the same projects, but this page only reached the case studies through the site navigation. Added one line under the description, shown only on this category: each story is one decision from a project, and the full write-ups are on the case studies page (linked).
- Checked against the copy-editing review sweeps and humanizer patterns.

## Tracking

- No contact buttons on category pages.

## Verified

- npm run build passes with 0 errors; the line and link appear on the case-stories page and not on the other categories.
