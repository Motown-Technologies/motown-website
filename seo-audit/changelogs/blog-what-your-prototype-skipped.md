# SEO changelog: /blog/what-your-prototype-skipped/

Date: 2026-12-14
Files: src/content/blog/what-your-prototype-skipped.md

## Checked and fine

- Title "Security and reliability checks for a vibe-coded prototype" (58 characters) uses "vibe-coded", the term people now search with; description (132 characters).
- About 600 words, one hypothetical business (a booking app for parents) carried through, no dashes, closes on a test the reader can run themselves. Links to the health-data prototype story and prototype to production. Linked from four other posts (experience over speed, staging, technical debt, prototype story).

## Technical

- The post describes exactly what the AI-built app review checks, but wasn't related to it. Added /ai-code-review to the post's relatedPages, so it now shows on the review page (which had only one related post).

## Text

- Added one sentence before the closing link: "If you'd rather someone else ran these checks, that's our AI-built app review." Readers who try the post's test and don't like the result now have a next step that matches. Checked against the copy-editing and humanizer patterns; it's a plain statement with no contrast or filler.

## Tracking

- Closing "Start a conversation" button tracked through the post template.

## Verified

- npm run build passes with 0 errors; the built post links to /ai-code-review/, and /ai-code-review/ lists this post among its related posts.
