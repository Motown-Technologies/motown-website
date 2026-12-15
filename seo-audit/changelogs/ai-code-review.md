# SEO changelog: /ai-code-review/

Date: 2026-12-14
Files: src/pages/ai-code-review.astro, src/pages/services/index.astro

## Checked and fine

- Title "AI-Built App Review and Vibe Code Audit | Motown Solutions" (58 characters) covers both ways people search for this; meta description (150 characters) names the deliverable and the fixed fee.
- One H1, canonical URL, FAQPage markup with eight questions, including the long-tail "How do I review AI-generated code before launch?".
- Specific, plain copy on what gets checked (data access, secrets, permissions, where data lives, load, maintainability) and what the report contains.
- Linked from the site-wide navigation, How we work and the related blog post; links out to prototype-to-production, technical due diligence and How we work.

## Technical

- Added Service JSON-LD ("AI-built app review") through the BaseLayout service prop, which also gives the page its Home / Services breadcrumb trail and BreadcrumbList markup.
- The services hub listed every AI page except this one. Added "AI-Built App Review" to the AI column on /services/, so the hub links to it like every other service.

## Text

- No copy changes. The page already reads in the site voice and passes the copy-editing and humanizer checks.

## Tracking

- Tagged both "Book a review" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has Service and BreadcrumbList markup and both data-cta links; /services/ now links to /ai-code-review/.

## Update 2026-12-15

- New FAQ: "Can you rescue a vibe-coded app that is already breaking?"
- Added a link to /ai-audit/ below the two next-step boxes.
