---
title: "Testing an AI feature before your customers do"
image: ../../assets/blog/testing-ai-features-image.jpg
imageAlt: "A row of blue glass bottles lined up at a stone ring, one of them slightly too wide to pass through"
cover: ../../assets/blog/testing-ai-features.png
description: "Your AI assistant aced the demo. What does it say to a customer who types like a real person? How to test an AI feature on real questions before launch."
pubDate: 2026-11-04
relatedPages: ["/mlops-services", "/llm-fine-tuning", "/case-studies/auction-operations", "/custom-ai-model-development"]
category: ai
---

Picture a furniture store that adds an AI assistant to its website. In the demo, the owner types "What's your return policy?" and gets a tidy answer about the 30-day window. Everyone nods. It's ready.

Three weeks after launch, a customer writes: "bought the oak table 5 wks ago legs already wobbly can i get my money back". The assistant replies, politely and with total confidence, that returns close after 30 days. Wobbly legs are a defect, though, and the store's two-year warranty covers them. The customer doesn't argue with a chatbot. They leave a one-star review.

So what would your assistant say to that message? If you'd have to try it to find out, it isn't ready to launch.

## The demo asked the easy questions

Whoever runs a demo types clean questions and already knows the answer they want. Customers misspell things, cram two problems into one message and use words your policy documents never use.

An AI feature also fails without any noise. A wrong answer sounds as sure as a right one, and nothing crashes. It can get worse while nobody touches your product: the provider updates its model, someone rewrites the instructions to fix one complaint, a new policy document goes in. Any of those can fix one answer and break three others.

## Your inbox is a better test than the demo

Before launch we'd build a [test set](/mlops-services/). For the furniture store, that's fifty or so messages from the last few months of the inbox, wobbly table included. Add a few it should hand to a person, like a sofa that arrived with a torn cushion, and one telling it to ignore its rules (our post on [prompt injection](/blog/prompt-injection-explained/) explains why). Next to each message, write down what a good answer says.

Every change then runs the whole list before it goes live. Some misses are worse than others. Telling a covered customer they aren't covered should block a change on its own, however well everything else scored. Every real mistake after launch goes on the list too, so it can't come back unnoticed.

You don't need special tools to start. A spreadsheet and someone who knows the policies can grade the first round.

## Where a good score still isn't enough

Some mistakes are cheap to undo and some aren't. In the [auction house system](/case-studies/auction-operations/) we built, a model drafts catalog copy from item photos. A cataloger reads every draft, sends it back with notes when it's off, and approves it before it becomes inventory. However well the model does, nothing it writes goes live on its own. We'd keep a [person in the loop](/blog/human-in-the-loop-ai/) anywhere a wrong answer is hard to take back.

## One thing to do this week

Pull twenty real customer messages and write down what a good answer to each would say. If your team can't agree on some of them, settle that before anyone calls the feature ready.

If you'd like help building the test set, [tell us about the feature](/contact/).
