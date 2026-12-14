# SEO changelog: /privacy/

Date: 2026-12-14
Files: src/pages/privacy.astro, src/layouts/BaseLayout.astro

## Checked and fine

- Title "Privacy Policy | Motown Solutions", one H1, canonical URL, indexable (a public privacy policy is a trust signal and should stay in search).
- Accurate description of Vercel Web Analytics (no third-party cookies, visit hash discarded after 24 hours) and of the visit-path fields sent with the contact form.

## Technical

- The contact form's visit-path fields strip " | Motown Solutions" from page titles. Blog category titles end in " | Motown Solutions Blog", so the inquiry email showed the suffix for those pages. The strip now handles both endings.

## Text (please review: this is a legal page)

- Tracking disclosure brought up to date with the changes made in this audit. The policy said we count clicks on the email address and phone number and contact form sends. This audit added counts for clicks on the site's contact buttons (with the button's name) and for contact form sends that fail. The Cookies & Analytics section now says so, still noting that the count never includes what a visitor typed.
- Sharing section now names Cloudflare Turnstile, which the contact form uses to check that a person is sending it. It runs on every contact page visit and was not mentioned before.
- No other wording changed. These edits are factual updates to match the site; review them before publishing.

## Tracking

- No contact buttons on this page.

## Verified

- npm run build passes with 0 errors; the built page includes the Turnstile and contact-button wording.
