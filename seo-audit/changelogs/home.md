# SEO changelog: / (homepage)

Date: 2026-12-14
Files: src/pages/index.astro, src/layouts/BaseLayout.astro, .agents/product-marketing.md

## Checked and fine

- Title "Custom Software, AI & Web Development | Motown Solutions" (56 characters) and meta description (151 characters).
- One H1, H2 and H3 levels in order, canonical URL, Open Graph and Twitter card tags.
- http, www and no-slash URLs all 308 to https://motowntech.com/ with the trailing slash.
- Case study images have descriptive alt text; blog card images use empty alt because the post title sits next to them.
- robots.txt allows all and points to the sitemap; page is in sitemap-0.xml.

## Technical

- Added WebSite JSON-LD (name and URL) to the homepage head. Google reads it to show "Motown Solutions" as the site name in results; the site only had Organization markup before.

## Text

- Replaced the generic "why choose us" block. H2 "Technical expertise, creative conviction." is now "Why teams hire us."
- Card headings "Expert Team", "Proven Track Record", "Agile Approach" and "Ongoing Support" are now "We've built this before", "Work you can read about", "Short rounds, regular check-ins" and "We stay after launch". Descriptions keep the same facts, reworded to match.
- Subhead now says the work holds up "once your team uses it every day" instead of "in production", a term owners don't use.
- Copy went through copy-editing (review sweeps) and humanizer.
- Fixed .agents/product-marketing.md: it said production runs on GitHub Pages. Production is Vercel (confirmed by live response headers), with a daily rebuild workflow.

## Tracking

- Only email and phone clicks sent Vercel Analytics events. CTA links now carry data-cta, and the shared click listener in BaseLayout sends a "CTA click" event with the CTA name and page.
- Tagged on this page: hero "Start your project", hero "See our work", closing "Contact us".
- Note: Vercel custom events need a Pro plan; on Hobby they are accepted and dropped.

## Verified

- npm run build passes; dist/index.html contains the WebSite JSON-LD, three data-cta links and the new headings; dist/index.md carries the new H2.

## Update 2026-12-15

- "Why teams hire us" card now names logistics next to healthcare, nonprofit and operations teams (owner-approved).
