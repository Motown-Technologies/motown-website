---
title: "MVP scope: deciding what the first version leaves out"
image: ../../assets/blog/mvp-what-to-build-first-image.jpg
imageAlt: "A small wooden stool alone on a blue floor, with a stack of blank cards set aside in the corner"
cover: ../../assets/blog/mvp-what-to-build-first.png
description: "How to pick the one user journey your first version has to prove, and how to write down the features that wait so the launch date stops moving."
pubDate: 2026-08-13
relatedPages: ["/mvp-development", "/startup-consulting"]
category: software
---

Say you run a bakery and you're building the custom-cake ordering tool you always wished you had, with a plan to sell it to other bakeries. One bakery you've talked to wants inventory tracking. A competitor's tool has a loyalty program. Each one makes sense, and the launch date moves every time the list grows.

An MVP is the smallest thing that answers the question your business depends on. For the cake tool, that's whether customers will order and pay a deposit online, and whether bakeries will pay to take orders that way. Everything else can wait. The hard part is getting people to agree that it waits.

## One journey decides the scope

We'd start by [writing out the journey](/blog/software-brief-developers-can-price/) from the user's problem to the point where they get value. Here it's a customer who needs a birthday cake by Saturday. They pick a design, type the message for the top, choose a pickup time and pay the deposit, and the order lands on the bakery's list. Then each feature gets one question: does that journey work without it? Inventory tracking and loyalty points both wait.

A short list leaves room to make that one journey work properly. Customers need to understand the screens, order from whatever phone they have and recover when a card is declined. The journey also needs its foundations: sign-in and permissions that fit, storage you can trust, and a way to release and roll back changes. The deposit goes in the first version because payment is part of the question you're testing.

Ordering a cake works fine in a browser, so a responsive web version is the place to start. A product that needs more from the phone should go through [whether it needs an installed app](/blog/native-cross-platform-or-web-app/) before anyone commits to one.

## "Later" needs a reason written beside it

This is where we'd put the effort. Writing "later" next to inventory tracking doesn't settle the disagreement that put it on the list. Someone valued that idea, and they'll raise it again at the next meeting unless the decision is written down with its reasons.

So each feature that waits gets a note: who needs it, what they'd do without it, and what evidence would bring it back. For inventory, that might read "bakery owners; they keep counting stock by hand; back in scope if bakeries tell us they won't sign up without it." Then people can point to the decision instead of reopening it.

The same note handles requests that arrive mid-build. A good idea that turns up halfway through goes on the list for the next cycle, and the launch date stays put. If it truly has to go in, someone says plainly what it costs: the date, the budget or another feature.

## Small still has to last

It's worth estimating what the first version costs to run and what changes when far more bakeries sign up. You'll know the next constraint without paying for capacity you may never need.

The code and hosting belong in your company's own accounts, with setup notes and the list of deferred work, so the first version stays usable when the original builder moves on.

## Before the next scope meeting

At your next scope meeting, ask what a first customer must be able to finish and what you need to learn from it. Write the excluded features down next to the included ones, each with its reason, so everyone leaves with the same release in mind.

Our [MVP development](/mvp-development/) page covers how we build first versions. If your list keeps growing, [tell us what you're building](/contact/).
