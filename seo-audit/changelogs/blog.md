# SEO changelog: /blog/

Date: 2026-12-14
Files: src/pages/blog/[...page].astro

## Checked and fine

- Title "Blog: Custom Software, AI & Automation | Motown Solutions" (57 characters).
- One H1, canonical URL. Pages 2 to 4 each have their own canonical, title ("Blog, page N") and description, which is the right setup for paginated lists; they are in the sitemap and linked from the page navigation.
- Category links (AI, case stories, software) sit above the post list.

## Technical

- No changes needed.

## Text

- The meta description said every article is "drawn from client projects: what we built, what we decided and why". Most posts are explainers built around a hypothetical business, not client stories, so the description over-promised. Now: "Plain-English articles on custom software, AI and automation for business owners: explainers, and stories from our own client projects." (135 characters).

## Tracking

- No contact buttons on the index itself. Each post has its own contact link, handled when the loop reaches the posts.

## Verified

- npm run build passes with 0 errors; dist/blog/index.html has the new description.
