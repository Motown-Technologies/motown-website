# SEO changelog: /responsive-web-design/

Date: 2026-12-14
Files: src/pages/responsive-web-design.astro, src/content/blog/native-cross-platform-or-web-app.md

## Checked and fine

- Title "Responsive Web Design Services | Motown Solutions" (49 characters) matches the search phrase; meta description (147 characters) lists the work and ends on testing on real phones.
- One H1, canonical URL, specific copy.
- Links to UI/UX design, website redesign and the web design service page.

## Technical

- Added Service JSON-LD ("Responsive web design") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- The page had no links to any blog post. Added it to the relatedPages of "Web app, cross-platform or native app: how to choose", whose plumbing example gives occasional customers a web page that works on their phone instead of an app.

## Text

- No copy changes.

## Tracking

- Tagged both "Review my site" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and the new post link.
