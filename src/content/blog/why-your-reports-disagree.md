---
title: "Why your reports disagree: define revenue once"
image: ../../assets/blog/why-your-reports-disagree-image.jpg
imageAlt: "Three stacks of paper ledgers of different heights on a blue table, each topped with a brass ball of a different size"
cover: ../../assets/blog/why-your-reports-disagree.png
description: "Three reports, three revenue figures. Why business reports disagree, and how one shared definition of each number ends the argument."
pubDate: 2026-12-14
relatedPages: ["/data-warehouse-development", "/data-integration-services"]
category: software
---

Say you run four fitness studios. At the Monday meeting, the front desk system says January brought in one revenue figure, the accounting package says another, and the spreadsheet your operations manager keeps says a third. Churn is worse. One studio counts a member as gone when the card fails, another when they cancel at the desk, and a third only when the membership runs out. The meeting turns into a debate about whose number is right, and the decision you came to make waits another week.

The fix we'd recommend is unglamorous: write down what each number means, once, and make every report read from that one definition. The tradeoff is that someone has to own those definitions and settle the arguments they bring up. That takes longer than buying a new dashboard, and it's what makes any dashboard worth having.

## Each system answers a different question

None of the three revenue figures is wrong. The front desk counts what members were charged. Accounting counts what reached the bank, after refunds and failed payments. The spreadsheet counts whatever its owner decided last year, for reasons nobody remembers. Each is a reasonable question, but the reports never say which one they answer.

Churn has the same problem with more room for argument, because a member who freezes for a month or moves to another studio can be counted as lost, kept, or both.

## Agree on the definitions before the charts

Before anyone builds a dashboard, get the people who use these numbers in a room and write a short glossary. Revenue: membership charges collected, net of refunds, in the month the payment cleared. Churned member: anyone whose paid membership ended and who didn't rejoin within a month. A frozen membership doesn't count, and neither does a move between studios.

Then put those definitions in one place that every report reads from. In a data warehouse, that's a shared layer of metrics between the raw data from each system and the charts people look at. When a definition changes, it changes once, and every report moves together. We keep that logic in version control, so a change to how churn is counted is a reviewed change you can point to, and next month's numbers don't shift without explanation.

## Show when each number was last updated

The other half of trust is freshness. If the front desk data loaded this morning and the accounting data last Thursday, the two will disagree for reasons that have nothing to do with definitions. Every report should show when its data last loaded. People doubt a number with no timestamp, and then they stop using it.

## Write the glossary before you buy a tool

Pick the three numbers your leadership meeting argues about most. For each one, write a single sentence saying exactly what counts, and get the people who report on it to agree. That page helps even if you never build anything, and it's the first thing we'd ask for before building a [data warehouse](/data-warehouse-development/).

If your reports disagree and you'd like a second opinion on why, [send us the numbers that don't match](/contact/).
