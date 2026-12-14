# LinkedIn schedule

Use the short link in the Link column, in the first comment or at the end of the post. It forwards to the article with the LinkedIn tracking codes added (a redirect in `vercel.json`), so never paste a link with `utm_` codes into LinkedIn. Post new blog posts in the afternoon (UTC), after the 11:00 UTC daily build has published them.

Format: each post.md has a text post (a story or argument) and a carousel (a practical tool: a checklist, worksheet or set of questions). Publish the format in the Format column. The other one is optional; if you use it, post it at least a few weeks later, since it covers the topic from a different angle.

Before posting, recheck any prices, model names, product versions, plan names and deadlines in the post and carousel, and rebuild the carousel PDF if you change its text (`node scripts/carousel.mjs <slug>`).

## Seeding: 3 a week (Mon backlog, Wed new post, Fri backlog)

| Date | Post | Type | Format | Link |
|---|---|---|---|---|
| Mon 2026-10-26 | Outgrowing spreadsheets: one record instead of three | backlog | text | https://motowntech.com/go/auction-house-spreadsheets |
| Wed 2026-10-28 | MCP explained: connecting AI to your business tools | new | text | https://motowntech.com/go/what-is-mcp |
| Fri 2026-10-30 | Security and reliability checks for a vibe-coded prototype | backlog | carousel | https://motowntech.com/go/what-your-prototype-skipped |
| Mon 2026-11-02 | Building a member app for a small support community | backlog | text | https://motowntech.com/go/building-for-people-in-grief |
| Wed 2026-11-04 | Testing an AI feature before your customers do | new | text | https://motowntech.com/go/testing-ai-features |
| Fri 2026-11-06 | Prompt injection: how to limit what a tricked AI can do | backlog | carousel | https://motowntech.com/go/prompt-injection-explained |
| Mon 2026-11-09 | Taking over someone else's codebase without breaking it | backlog | text | https://motowntech.com/go/inherited-codebase |
| Wed 2026-11-11 | Web app, cross-platform or native app: how to choose | new | text | https://motowntech.com/go/native-cross-platform-or-web-app |
| Fri 2026-11-13 | RAG and fine-tuning: how AI uses your company's information | backlog | carousel | https://motowntech.com/go/rag-and-fine-tuning-explained |

## Weekly: Wednesdays, the day each new post goes live

| Date | Post | Type | Format | Link |
|---|---|---|---|---|
| Wed 2026-11-18 | Human review for AI: where to put the checkpoint | new | text | https://motowntech.com/go/human-in-the-loop-ai |
| Wed 2026-11-25 | SOC 2 for startups: what to do when a buyer asks | new | text | https://motowntech.com/go/soc-2-explained-for-startups |
| Wed 2026-12-02 | AI feature running costs: how to budget before launch | new | text | https://motowntech.com/go/ai-feature-running-costs |
| Wed 2026-12-09 | What a staging environment is and when you need one | new | text | https://motowntech.com/go/staging-environment-explained |
| Wed 2026-12-16 | Backups vs disaster recovery: what gets you working again | new | text | https://motowntech.com/go/backups-vs-disaster-recovery |
| Fri 2026-12-18 | What you still pay a developer for when AI builds the app | new | text | https://motowntech.com/go/experience-over-speed-ai-built-apps |
| Wed 2026-12-23 | Choosing a technical due diligence firm: what to ask | new | carousel | https://motowntech.com/go/choosing-a-technical-due-diligence-firm |
| Wed 2026-12-30 | Moving an AI-built website without losing SEO | new | text | https://motowntech.com/go/move-ai-built-website-without-losing-seo |
| Wed 2027-01-06 | Single sign-on: what it covers when someone leaves | new | text | https://motowntech.com/go/single-sign-on-explained |
| Wed 2027-01-13 | Spreadsheet or database: signs it's time to move | new | text | https://motowntech.com/go/when-a-spreadsheet-should-become-a-database |
| Wed 2027-01-20 | Fixed price or hourly: how to read a software quote | new | text | https://motowntech.com/go/fixed-price-or-time-and-materials |
| Wed 2027-01-27 | Software maintenance after launch: what to budget for | new | text | https://motowntech.com/go/software-maintenance-after-launch |
| Wed 2027-02-03 | Core Web Vitals: why your site feels slow to customers | new | text | https://motowntech.com/go/core-web-vitals-explained |
| Wed 2027-02-10 | Open source licenses: which ones to check before a sale | new | text | https://motowntech.com/go/open-source-licenses-explained |
| Wed 2027-02-17 | Before you migrate to WordPress | new | text | https://motowntech.com/go/before-you-migrate-to-wordpress |
| Wed 2027-02-24 | How to write a software brief a developer can price | backlog | carousel | https://motowntech.com/go/software-brief-developers-can-price |

## After the scheduled posts run out: weekly from the backlog

| Date | Post | Type | Format | Link |
|---|---|---|---|---|
| Wed 2027-03-03 | EDI explained for small carriers | new | text | https://motowntech.com/go/edi-explained-for-small-carriers |
| Fri 2027-03-05 | EDI 204, 990, 214 and 210: what each one does to a load | new | carousel | https://motowntech.com/go/edi-204-990-214-210-explained |
| Wed 2027-03-10 | Turning paperwork into data | new | text | https://motowntech.com/go/turn-paperwork-into-data |
| Wed 2027-03-17 | The cyber insurance questionnaire | new | text | https://motowntech.com/go/cyber-insurance-questionnaire |
| Wed 2027-03-24 | Sanctions screening on a donation platform: what we decided | backlog | text | https://motowntech.com/go/donation-platform-screening |
| Wed 2027-03-31 | AI agent or automation: how to tell which a process needs | backlog | carousel | https://motowntech.com/go/ai-agent-or-automation |
| Wed 2027-04-07 | MVP scope: deciding what the first version leaves out | backlog | carousel | https://motowntech.com/go/mvp-what-to-build-first |
| Wed 2027-04-14 | Vector embeddings: why company search misses the answer | backlog | carousel | https://motowntech.com/go/vector-embeddings-explained |
| Wed 2027-04-21 | Headless WordPress: faster pages without a new editor | backlog | text | https://motowntech.com/go/headless-wordpress-clinic |
| Wed 2027-04-28 | What to own when a contractor builds your software | backlog | carousel | https://motowntech.com/go/what-to-own-when-a-contractor-builds-your-software |
| Wed 2027-05-05 | AI agent harness: what to check before it touches real work | backlog | carousel | https://motowntech.com/go/ai-agent-harness-explained |
| Wed 2027-05-12 | APIs and webhooks explained: keeping your tools in sync | backlog | carousel | https://motowntech.com/go/webhooks-apis-integrations-explained |
| Wed 2027-05-19 | When to leave WordPress, and when staying is fine | backlog | carousel | https://motowntech.com/go/when-to-leave-wordpress |
| Wed 2027-05-26 | Fractional CTO or full-time hire: define the role first | backlog | carousel | https://motowntech.com/go/fractional-cto-for-startups |
| Wed 2027-06-02 | Cloud migration: read the bill before you move anything | backlog | carousel | https://motowntech.com/go/cloud-migration-route-by-route |
| Wed 2027-06-09 | Technical due diligence: what investors will ask to see | backlog | carousel | https://motowntech.com/go/technical-due-diligence-explained |
| Wed 2027-06-16 | Shopify or headless: finding where your store loses sales | backlog | carousel | https://motowntech.com/go/shopify-custom-or-headless |
| Wed 2027-06-23 | Technical debt explained for the people who pay for it | backlog | carousel | https://motowntech.com/go/technical-debt-explained |
| Wed 2027-06-30 | Taking a health data prototype into production | backlog | text | https://motowntech.com/go/prototype-to-production-health-data |
| Wed 2027-07-07 | How do you get AI to answer from your company documents? | backlog | carousel | https://motowntech.com/go/rag-or-fine-tuning |
| Wed 2027-07-14 | Build vs buy software: count the cost of workarounds | backlog | carousel | https://motowntech.com/go/build-vs-buy-software |
