# SEO changelog: /contact/

Date: 2026-12-14
Files: src/pages/contact.astro

## Checked and fine

- Title "Contact Motown Solutions | Start a Software Project" and meta description with reply time and phone number.
- One H1; canonical URL; FAQPage JSON-LD built from the same text as the visible FAQ, so the two can't drift.
- Organization JSON-LD (site-wide) already carries the sales contactPoint, email and phone.
- Successful form submissions already send an "Inquiry" event with a lead ID and source; email and phone links already send click events.
- Form has labels on every field, a hint tied to the message box, a honeypot and Cloudflare Turnstile.

## Technical

- Added autocomplete="given-name", "family-name" and "email" to the name and email fields, so browsers and phones fill them in one tap. Fewer typed fields on mobile means fewer abandoned inquiries.

## Text

- Hero line no longer opens with a question ("Have a project in mind?"). It now asks for what the form needs: how the work gets done today and what the visitor would change.
- FAQ answers tightened and kept to the same facts: timelines lead with the 2 to 4 week and 3 to 6 month ranges instead of "vary based on scope and complexity"; support answer drops "running smoothly"; technology answer drops "specialize in modern web technologies".
- The FAQPage structured data picks up the new answers automatically.
- Copy checked against the copy-editing review sweeps and the humanizer patterns (no dashes, contrasts or filler openers).

## Tracking

- Failed submissions were invisible in analytics. The form now sends an "Inquiry failed" event with the HTTP status, or "network" when the request never reached the server. A spike shows a broken form or Turnstile problem before leads go missing.

## Verified

- npm run build passes with 0 errors; dist/contact/index.html contains the autocomplete attributes, both failure events and the new FAQ text in the JSON-LD.
