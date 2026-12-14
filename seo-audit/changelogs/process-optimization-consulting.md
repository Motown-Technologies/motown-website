# SEO changelog: /process-optimization-consulting/

Date: 2026-12-14
Files: src/pages/process-optimization-consulting.astro, src/content/blog/ai-agent-or-automation.md

## Checked and fine

- Title "Process Optimization Consulting | Motown Solutions" (50 characters) matches the search phrase; meta description (145 characters) lists the method from mapping to pilot.
- One H1, canonical URL, specific copy.
- Links to business process automation and the consulting service page.

## Technical

- Added Service JSON-LD ("Process optimization consulting") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- The page had no links to any blog post. Added it to the relatedPages of "AI agent or automation: how to tell which a process needs", which opens by mapping a coordinator's day and finding that most of it is copying details between screens: the same mapping this page sells.

## Text

- No copy changes.

## Tracking

- Tagged both "Review a process" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and the new post link.
