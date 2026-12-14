---
title: "Technical debt explained: paying it down without a rewrite"
image: ../../assets/blog/technical-debt-explained-image.jpg
imageAlt: "A pale stone column of mismatched blocks propped up by a stack of blue wooden wedges"
cover: ../../assets/blog/technical-debt-explained.png
description: "What technical debt is, how to spot it without reading code, and how to pay it down where it hurts instead of rewriting everything."
pubDate: 2026-09-16
relatedPages: ["/legacy-system-modernization", "/technical-due-diligence", "/app-maintenance-and-support"]
category: software
---

Take an online flower delivery shop. You want checkout to ask whether the bouquet should arrive in the morning or the afternoon, and your team says that one question will take two weeks. Last month a routine release broke the sales report, and nobody had touched the report. They call it technical debt, and you hear another request to spend money before getting anything new.

Technical debt is the extra work of changing software whose earlier design or shortcuts no longer fit what you need. The programmer Ward Cunningham coined the metaphor in 1992, and Martin Fowler's [summary of technical debt](https://martinfowler.com/bliki/TechnicalDebt.html) puts it in money terms: "The extra effort that it takes to add new features is the interest paid on the debt."

## How the shop ended up here

Some of it was a sensible choice. Launching with a simple checkout to find out whether people would order bouquets online was the right call, as long as someone planned to pay it back.

Most of it built up without anyone deciding. The shop added weekly subscriptions, then same-day delivery, and each time the software got bent to fit. Contractors came and went, each leaving their own style. If the first version was a prototype that went straight to production, we've written about [what those prototypes usually skip](/blog/what-your-prototype-skipped/). Some of it is just what an early version looks like once the company outgrows it, which isn't anyone's fault.

## You can see it without reading code

The two-week question and the broken report are typical. Other signs turn up in schedules and support tickets. Estimates keep growing, and engineers hedge them more each time. One person understands how delivery fees and same-day cutoffs are worked out, and everyone waits for them. Updates keep getting postponed because the software feels unsafe to touch. Any of these can have another cause, but several at once usually mean debt.

You pay for it in features that cost more and ship later, outages that reach customers and good engineers leaving because the work is frustrating. It also comes up when you raise money or sell the company, because a buyer's [technical review](/blog/technical-due-diligence-explained/) may weigh it.

## Paying it down where it hurts beats a rewrite

A full rewrite is tempting and usually the wrong first move. It freezes new work for months, and the new system has to rediscover every rule the old one handled without anyone noticing, like the price increase that switches on by itself the week before Valentine's Day.

We'd start with the parts that change most and break most. Debt in the old wedding-order form nobody uses costs almost nothing. Debt in checkout costs you every week. Before anything changes, the team should pin down what checkout does today, including the odd behavior people now depend on. After that, clean up the messy part each new feature already touches, and set aside part of every development cycle for maintenance. Older pieces can be replaced one at a time, with a way back to the old behavior while each one is checked.

The tradeoff is patience. You keep shipping while the debt comes down over months, and nobody gets the clean slate a rewrite promises.

## One question to ask this week

Ask your team which part of the system they're most nervous about changing, and why. Then ask what they'd fix first if they had two free weeks. Put a cost and a priority against the answers.

If the nervous answer turns out to be most of the system, our [legacy system modernization](/legacy-system-modernization/) page covers how we approach that. Or [tell us what you're working with](/contact/).
