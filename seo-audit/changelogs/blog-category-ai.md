# SEO changelog: /blog/category/ai/

Date: 2026-12-14
Files: src/pages/blog/category/[category]/[...page].astro, src/components/Breadcrumbs.astro

## Checked and fine

- One H1 ("AI"), canonical URL, a description that matches the posts (plain explanations of agents, embeddings, RAG and evals).
- Linked from the category bar on every blog list page.

## Technical

- Breadcrumb bug: the category pages' BreadcrumbList named the last step "AI | Motown Solutions Blog", because Breadcrumbs only stripped a trailing "| Motown Solutions" and these titles end in "| Motown Solutions Blog". Google can show that name in the result's breadcrumb line. The strip now handles both suffixes; the three category pages and their page 2 are fixed. Service and blog post breadcrumbs are unchanged.
- Title was "AI | Motown Solutions Blog" (26 characters), a single word nobody searches with. The category template now has a search title per category; this page is "AI Explained for Business Owners | Motown Solutions Blog" (56 characters). The on-page H1 stays the short label. The same change gives the software and case-stories pages better titles; they get their own changelogs when the loop reaches them.

## Text

- No copy changes.

## Tracking

- No contact buttons on category pages.

## Verified

- npm run build passes with 0 errors; the AI page has the new title and a clean breadcrumb name ("AI Explained for Business Owners"); a service page breadcrumb still reads "Web Design & Development Services".
