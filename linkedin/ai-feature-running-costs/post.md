# LinkedIn: ai-feature-running-costs

## Post 1: native text

Before you approve an AI feature, get two cost estimates: one at the usage you expect, and one at a volume that'd make you nervous.

Say you sell booking software to hair salons and want a button that drafts replies to their clients' messages. The demo looks great. It tells you nothing about the bill once every salon presses that button all day.

Providers charge per token, roughly four characters of English, for everything you send and, at a higher rate, for what comes back. Each draft might send about 3,000 tokens (instructions, the message, the salon's services and hours) and get 500 back.

At 10,000 drafts a month, that's around $110 on Anthropic's Sonnet 5.5 and about $5.50 on Haiku 5.5, its smallest model. The model moves the bill more than anything else.

Where we'd look for savings:

• The smallest model that does each job well. Sorting a message into "booking" or "cancellation" doesn't need the most capable one.
• Caching the instructions and salon details that open every request.
• Batching work that can wait, at about half price.
• A budget per salon, so one very busy account or a looping bug can't run up a bill nobody sees until the invoice.

Prices change often, so check them first. Then name the person who gets the spending alerts.

## Post 2: carousel (~/Documents/Motown Carousels/ai-feature-running-costs.pdf)

Document title: A fill-in budget for an AI feature

Fill this in before you approve an AI feature, once at expected usage and once at a volume that'd make you nervous. It works from requests and tokens to a monthly number, then shows what brings it down (link's in the comments).

## First comment (both posts)

https://motowntech.com/go/ai-feature-running-costs
