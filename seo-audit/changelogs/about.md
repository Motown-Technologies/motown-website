# SEO changelog: /about/

Date: 2026-12-14
Files: src/pages/about.astro

## Checked and fine

- Meta description (154 characters) says what the company builds and where it is based, which is where the location belongs.
- One H1, canonical URL, Organization JSON-LD with both addresses, the "at a glance" facts and the link to How we work.

## Technical

- Title was "About Motown Solutions | Software in New York and Florida". .agents/product-marketing.md says the location stays out of page titles (it lives in the Organization markup, About and Contact). Now "About Motown Solutions | Custom Software, Web and AI" (53 characters).

## Text

The page was the most generic on the site, with stock agency phrases a buyer has seen on every competitor's About page. Rewritten from facts already on the page and the site; no new claims.
- H1 "An agency for modern ideas." is now "Software built by the people who maintain it.", taken from the page's own story (we stay on after launch to maintain what we built).
- Hero line dropped "We pair technical expertise with a designer's eye." and now says we look after what we build once it's live.
- Values were Innovation, Excellence, Collaboration and Results-Driven. "We adopt new technologies early" also contradicted the site's simplest-approach stance. Now: "The simplest thing that fits", "Tested before it ships", "You stay in the loop", "Measured after launch". H2 "The principles that guide us." is now "How we make decisions."
- The "Technical expertise, creative conviction." block repeated the homepage block fixed earlier. It now uses the same specific headings as the homepage ("Why teams hire us.", "We've built this before", "Work you can read about", "Short rounds, regular check-ins", "We stay after launch") plus "Your problem first".
- Process stage titles moved from title-case pairs ("Discovery & Immersion") to plain names; "Cross-functional teams ship in short sprints" is now "We build in short rounds".
- Closing "Ready to work together?" is now "Tell us what you're working on." with the reply time from the contact page.
- Checked against the copy-editing review sweeps and humanizer patterns.

## Tracking

- Tagged the closing "Contact Us" button with data-cta.

## Verified

- npm run build passes with 0 errors; the built page has the new title, one H1, H2/H3 order intact and the data-cta link.
