---
title: "EDI for trucking: what a shipper means by 'get on EDI'"
image: ../../assets/blog/edi-explained-for-small-carriers-image.jpg
imageAlt: "A truck key and a stack of stamped paper bills of lading beside a slim blue binder"
cover: ../../assets/blog/edi-explained-for-small-carriers.png
description: "EDI for trucking in plain terms: what the shipper's request means, three routes to EDI integration for carriers, and the one we'd start with."
pubDate: 2026-12-10
relatedPages: ["/freight-edi-integration", "/logistics-software-development"]
category: software
---

Say you run a small refrigerated carrier that hauls produce, and a grocery chain's transportation team emails to say you need to be on EDI by the end of the quarter. Nobody explains what that means. The tone suggests it isn't optional.

It usually isn't. A big shipper tenders loads from its own system, and it can't have someone retype each one into your email thread.

## What the shipper is asking for

EDI is a set of standard messages that computers send each other in place of emails and phone calls. A few of them cover a load from start to finish. A 204 is the load tender, the shipper offering you a load. A 990 is your answer, accept or decline, which most shippers expect inside a window they set. A 214 is a status update at a stop. A 210 is the freight invoice. A 997 confirms a document arrived and could be read.

Today your dispatcher takes the load by email, answers by phone and sends the invoice as a PDF. EDI turns each of those into a message the shipper's system reads without a person.

## Three ways to get there

A web portal or VAN service comes first. A value-added network (VAN) is a mailbox service that sits between you and your trading partners. Many offer a web portal where you log in, accept tenders, enter status and build invoices. It's the quickest start, and most charge a monthly fee or by the document. The catch is that someone types everything a second time, next to whatever you already dispatch from.

Your TMS is the second. Many transportation management systems either speak EDI or sell it as an add-on, so loads land in the system your dispatcher already uses. Ask your vendor first. The limit is that they support the partners and document variations they've already built, and a shipper with an odd requirement may wait on their roadmap.

The third is a custom connection: software built to each partner's published spec and wired into your own system. It costs more up front, and someone has to own it afterward. It earns its place when the partner list grows, or when your system can't talk EDI at all.

## What we'd do first

We'd start with the lightest route that covers what this shipper requires, usually your TMS or a portal, and go custom once the retyping starts costing you loads. The tradeoff is that your first partners stay partly manual, and you'll migrate later. In return you learn what each partner needs before you pay to build it.

Whichever route you pick, watch for silent failures. EDI rarely breaks loudly. It shows up as a tender that aged out because nobody sent the 990 in time, or an invoice short-paid over an accessorial nobody can evidence. A custom connection pays off when it answers within the shipper's window automatically, sends status as it happens and checks each invoice against the tender before it goes out. That's what our [freight EDI integration](/freight-edi-integration/) work covers, and it sits inside the wider [logistics software](/logistics-software-development/) we build.

EDI is an older, stricter cousin of the [APIs and webhooks](/blog/webhooks-apis-integrations-explained/) newer tools use, and the same questions apply: who owns the connection, and who hears when it fails.

## Ask the shipper for its EDI spec first

Before you buy anything, ask the shipper which documents it requires, how fast it expects a response, and whether it will run a test load with you. Once you're live, [what each EDI document does to a load](/blog/edi-204-990-214-210-explained/) shows where loads and money tend to slip.

If you have a shipper's request in your inbox, [send us the spec and tell us what you dispatch from](/contact/).
