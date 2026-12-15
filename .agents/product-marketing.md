# Motown Solutions: product marketing context

Read by marketing skills (seo-audit, ai-seo, copywriting, ...) before they ask
questions. Facts here come from the site and the LinkedIn page; lines marked
TODO need the owner's input.

## Company

- Name: Motown Solutions. Site: https://motowntech.com
- What it is: a services company that designs, builds and
  rescues custom software. Not a SaaS product.
- Location: New York and Florida. Phone +1-845-925-2661,
  contact@motowntech.com. Usually replies within 24 hours.
- LinkedIn tagline: "Custom software and AI for companies that have outgrown
  spreadsheets and off-the-shelf tools."

## Services

- Custom software and web applications, enterprise software, APIs, cloud apps
- AI development: AI agents, RAG, LLM fine-tuning, custom models, MLOps
- Web design and development, ecommerce (Shopify, headless commerce)
- Mobile apps (iOS, Android, cross-platform)
- Automation: workflow automation, business process automation, RPA, data
  integration, freight EDI
- Consulting: fractional CTO, technical due diligence, IT strategy, SOC 2
  readiness, software selection, startup consulting
- AI audit (/ai-audit/): a fixed-fee review of how a business runs, done
  before a build. The fee is agreed before work starts and is not published.
  No credit toward a build. We don't resell tools, and no client data goes
  into an AI tool without the client's sign-off (owner-confirmed). Duration,
  number of wins and a 90-day plan are not confirmed: don't state them.
- Software rescue audit (/software-rescue-audit/): a fixed-fee audit of
  custom software someone else built. Output (owner-confirmed): a written
  report ranked by risk, a keep, fix or replace verdict on each part, an
  ownership and access check, and a walkthrough call. No published fee or
  duration.
- EDI partner onboarding package (on /freight-edi-integration/): per trading
  partner, we map their documents, test with them, then watch go-live and
  reconcile the 997s (owner-confirmed). No fee is stated. The page explains
  API-based EDI but names no vendor.
- Problem-led landing pages: MVP development, prototype to production,
  spreadsheet to app, migrate from WordPress, legacy system modernization,
  cloud migration

## Proof

Six anonymized case studies: an auction house's operations system, a
multi-tenant donation platform, an endoscopy center (headless WordPress), a
multi-site healthcare practice, a grief-support nonprofit, a senior-care
concierge app. Thirteen blog posts adapted from these and the landing pages.

## Published timelines

- Spreadsheet to app, prototype to production, WordPress migration: most
  take roughly 4 to 8 weeks (owner-approved range). MVP: the page's own
  week-by-week plan (8 to 12 weeks). Websites: 2 to 4 weeks for a simple
  site, 3 to 6 months for a complex web application (contact page FAQ).
- No published prices.

## Audience

- Founders and non-technical teams who need a first version built
- Operations leads at companies running on spreadsheets, low-code or aging
  internal systems
- Healthcare, nonprofit and regulated businesses that need careful handling of
  sensitive data
- Investors and acquirers (technical due diligence)

## Voice

Don't state team size or call the team "small" (owner decision).

Plain, specific, first person plural. No hype, no em dashes. Copy goes through
the humanizer skill. Clients stay anonymous.

## SEO

- Primary goal: qualified project inquiries through /contact.
- Region: based in New York and Florida, serving clients US-wide (location in
  Organization JSON-LD, About and Contact; not in page titles).
- TODO: priority keywords.
- TODO: top competitors.
- TODO: Search Console access and current organic traffic baseline.
- Blog posts show no dates and carry no datePublished (owner decision).
- Service and landing pages: the H1 is the large headline and names the
  service ("AI agents that know when to stop."). No eyebrow labels anywhere.
- Site notes: Astro static site on Vercel (production), which deploys every
  push to main; .github/workflows/daily-rebuild.yaml triggers a daily build so
  scheduled posts go live. Vercel Web Analytics is on; CTA links carry
  data-cta and send a "CTA click" event (events need a Pro plan); sitemap, canonical, Open Graph and
  JSON-LD in BaseLayout; llms.txt and Markdown versions of every page for
  agents; blog at /blog with related-post links on source pages.
