# SEO changelog: /website-maintenance/

Date: 2026-12-14
Files: src/pages/website-maintenance.astro, src/content/blog/when-to-leave-wordpress.md, src/content/blog/staging-environment-explained.md

## Checked and fine

- Title "Website Maintenance & Support | Motown Solutions" (48 characters) covers both search terms; meta description (154 characters) lists the work.
- One H1, canonical URL, specific copy, links to website redesign, app maintenance and the web design service page.

## Technical

- Added Service JSON-LD ("Website maintenance") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- The page had no links to any blog post. Added it to the relatedPages of "When to leave WordPress, and when staying is fine" (where upkeep is the deciding factor) and "What a staging environment is and when you need one" (the page tests updates on staging before they go live). "Backups vs disaster recovery" would also fit once it publishes on 2026-12-16.

## Text

- No copy changes.

## Tracking

- Tagged both "Take over my site" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and two related posts.
