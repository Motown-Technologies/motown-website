# SEO changelog: /rpa-development/

Date: 2026-12-14
Files: src/pages/rpa-development.astro, src/content/blog/ai-agent-or-automation.md

## Checked and fine

- Title "RPA Development Services | Motown Solutions" (43 characters) matches the search phrase; meta description (131 characters) says plainly when RPA is the right tool (systems with no API) and how the bots are kept reliable.
- One H1, canonical URL, specific copy, and an honest note pointing to API development or process automation where an interface exists.

## Technical

- Added Service JSON-LD ("RPA development") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- The page had no links to any blog post. Added it to the relatedPages of "AI agent or automation: how to tell which a process needs", whose example coordinator spends the day copying details from one screen to another, the work RPA takes over when the systems have no API.

## Text

- No copy changes.

## Tracking

- Tagged both "Assess a process" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup, both data-cta links and the new post link.
