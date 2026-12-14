# SEO changelog: /blog/category/software/

Date: 2026-12-14
Files: src/pages/blog/category/[category]/[...page].astro

## Checked and fine

- One H1, canonical URL on both pages of the category (/software/ and /software/2/ each canonical to itself), description that lists the topics covered.

## Technical

- Already covered by the category template fix (logged with /blog/category/ai/): the title is now "Software Guides for Business Owners | Motown Solutions Blog" (was "Software | Motown Solutions Blog") and the breadcrumb no longer carries the "| Motown Solutions Blog" suffix.
- Duplicate descriptions: page 2 of this category reused page 1's meta description word for word, which Search Console flags as duplicate. Category pages after the first now add "Page N of M." to the description, the same pattern the main blog index already uses. Applies to every category that grows past one page.

## Text

- No copy changes.

## Tracking

- No contact buttons on category pages.

## Verified

- npm run build passes with 0 errors; /blog/category/software/2/ now ends its description with "Page 2 of 2." and page 1 is unchanged.
