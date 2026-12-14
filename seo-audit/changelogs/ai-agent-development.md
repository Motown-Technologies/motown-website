# SEO changelog: /ai-agent-development/

Date: 2026-12-14
Files: src/pages/ai-agent-development.astro, src/components/Breadcrumbs.astro, src/layouts/BaseLayout.astro

## Checked and fine

- Title "AI Agent Development Services | Motown Solutions" (48 characters) and a meta description built from the page's own six design points.
- One H1 naming the service ("AI agents that know when to stop."), canonical URL, strong and specific copy on scoped autonomy, checkpoints, failure handling and audit trails.
- Links to RAG development, MLOps, the AI development service page and three related posts.

## Technical

- Breadcrumbs for top-level service pages. Pages like this one live at /ai-agent-development/ rather than under /services/, so they had no breadcrumb trail and no BreadcrumbList markup. Breadcrumbs now take the page's service prop: a top-level page that declares a service shows Home / Services / page, both on screen and in the markup Google uses for the result's URL line. About, Contact and other top-level pages are unchanged.
- Added Service JSON-LD ("AI agent development") through the BaseLayout service prop, which also turns on the breadcrumb.

## Text

- Five published posts list this page as related, but only three fit in the related-posts block, and the most useful one for a buyer (AI agent or automation: how to tell which a process needs) was cut off. Added one sentence after the containment table pointing to it: check that the task needs an agent before designing one.
- Checked against the copy-editing review sweeps and humanizer patterns.

## Tracking

- Tagged both "Scope an agent" buttons (hero and closing) with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has BreadcrumbList (Home / Services / AI Agent Development Services), Service JSON-LD, both data-cta links and the new post link. /about/ and /mvp-development/ still have no breadcrumb until they declare a service.
