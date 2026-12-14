# SEO changelog: /blog/ai-agent-harness-explained/

Date: 2026-12-14
Files: src/content/blog/ai-agent-harness-explained.md, src/pages/blog/[id].astro

## Checked and fine

- Title "AI agent harness: what to check before it touches real work" (60 characters); description (152 characters) says what the post explains and who it is for.
- One H1, canonical URL, BlogPosting JSON-LD (no date, per the owner's no-dates decision), BreadcrumbList, cover image for social shares, descriptive alt text on the header image.
- About 700 words, one hypothetical business (an accounting firm) carried through, sources linked (two Anthropic engineering posts), closes on one thing to do and links to AI agent development.

## Technical

- Blog posts had no tracking on their closing "Start a conversation" button. The post template now tags it with data-cta="Blog post: Start a conversation"; the event already records the page path, so each post's contact clicks show up separately. This applies to every post.

## Text

- The only internal link in the body went to the AI agent development page. The paragraph on what the harness does mentions it "decides when a person has to approve something first", which is the whole subject of the human-in-the-loop post. Linked that phrase to /blog/human-in-the-loop-ai/. No wording changed.

## Tracking

- See the template change above.

## Verified

- npm run build passes with 0 errors; the built post has BlogPosting and BreadcrumbList markup, the data-cta on the closing button and the new link to the human-in-the-loop post.
