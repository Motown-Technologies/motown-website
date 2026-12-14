# SEO changelog: /website-redesign/

Date: 2026-12-14
Files: src/pages/website-redesign.astro, src/content/blog/move-ai-built-website-without-losing-seo.md

## Checked and fine

- Title "Website Redesign Services | Motown Solutions" (44 characters) matches the search phrase; meta description (147 characters) leads with the main fear ("without losing search rankings") and lists the safeguards.
- One H1, canonical URL, specific copy, links to responsive web design, website maintenance, WordPress migration and the web design service page.

## Technical

- Added Service JSON-LD ("Website redesign") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- The page had no links to any blog post. Added it to the relatedPages of "Moving an AI-built website without losing SEO", which walks through the same redirect mapping and ranking checks this page promises.

## Text

- No copy changes.

## Tracking

- Tagged both "Plan a redesign" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and the new post link.
