# SEO changelog: /blog/before-you-migrate-to-wordpress/

Date: 2026-12-14
Files: src/content/blog/before-you-migrate-to-wordpress.md

## Checked and fine

- Title "Before you migrate to WordPress: pages or a working site?" (57 characters) states the decision.
- About 500 words, no dashes, links to the when-to-leave-WordPress post, WordPress migration and web application development. Listed as related on both of those service pages.

## Technical

- Meta description was 158 characters, so Google cut the end, which held the point of the post. Trimmed to 145 by dropping the repeated "to WordPress" ("moving means rebuilding that as plugins"); the PHP and Django detail stays. The description also shows as the post's intro on the page, so the change appears there too.

## Text

- No other copy changes.

## Tracking

- Closing "Start a conversation" button tracked through the post template.

## Verified

- npm run build passes with 0 errors; the built post has the 145-character description.
