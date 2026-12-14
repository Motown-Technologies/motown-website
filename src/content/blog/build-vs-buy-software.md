---
title: "Build vs buy software: count the cost of workarounds"
image: ../../assets/blog/build-vs-buy-software-image.jpg
imageAlt: "A row of identical blue chairs with one hand-carved pale wooden chair standing among them"
cover: ../../assets/blog/build-vs-buy-software.png
description: "Most businesses should buy most of their software. How to tell when the workarounds cost more than the invoice, and when a small addition beats replacing."
pubDate: 2026-08-21
relatedPages: ["/software-selection-consulting", "/services/software-development", "/enterprise-software-development", "/salesforce-to-custom-crm"]
category: software
---

Say you run a home-care agency and bought a scheduling app two years ago. The coordinators still use it, but every morning they export a spreadsheet to check which caregivers' certifications are about to lapse, and they paste visit notes back in by hand. The app works. It just doesn't cover the whole job anymore, and the workarounds never show up on an invoice.

Most businesses should buy most of their software. The decision only gets hard when a team is working around a tool every day, and then the comparison has to include that effort as well as the prices.

## Buying is usually right

The agency should keep buying its payroll. Work that's much the same everywhere is best bought: the vendor has already met the edge cases you haven't, and it carries the cost of tax changes, security patches and new browser versions. A SaaS tool can be running in days. A custom system takes weeks at best, and a first version usually does less than the tool you could have bought. If the vendor's way of working is good enough, adopting it is cheaper than defending your own.

## What the morning export tells you

The spreadsheet open beside the scheduling app is the clearest sign a tool no longer fits: it does the part the app can't, and someone matches the two up by hand. Maybe the vendor offers certification tracking on a higher tier, so you'd pay more to fill one gap. Or the feature sits on their roadmap, which then decides when your coordinators get it.

One gap like that is normal. When the workarounds take a real slice of someone's week, the tool costs more than its invoice says.

## Compare the same period on both sides

A monthly subscription and a one-off build price cover different time spans and different responsibilities. On the buy side, the agency adds setup, moving its data, training, the per-seat price as it hires, renewal price rises, the coordinators' hours on workarounds, and what it would cost to leave. On the build side: the build, hosting and maintenance every year it uses the system, because the business keeps changing.

## Often the answer is a small addition

The choice is rarely all or nothing. You can keep the bought tools for the standard work and build a thin layer for the part that's specific to you, connected through the tools' APIs (the doors other software uses to read and write their data).

For the agency, that could mean keeping the scheduling app and building a small system for certifications and visit notes that reads from it and writes back to it. The morning export goes away, and the parts of the app that work stay put. It's the same move as [turning a spreadsheet into an app](/spreadsheet-to-app/), connected to a tool you already pay for. Scope that addition the way you'd [scope an MVP](/blog/mvp-what-to-build-first/): the smallest thing that removes the workaround.

It only works if the tools you buy have a decent [API](/blog/webhooks-apis-integrations-explained/) and let you get your data out. Check both before you sign, even if you have no plans to build anything yet.

## Price the workarounds first

Ask the people doing the work what they do by hand today and how many hours a week it takes. Price that per month, then compare it with a small addition or a replacement, including upkeep and who would look after it. If a vendor is on your shortlist, ask them to demonstrate your actual workflow, awkward exception included.

We help with [software selection](/software-selection-consulting/) and with building the small pieces in between. If your team is working around a tool, [tell us where](/contact/).
