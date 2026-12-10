---
title: "What to own when a contractor builds your software"
image: ../../assets/blog/what-to-own-when-a-contractor-builds-your-software-image.jpg
imageAlt: "A giant blue key ring holding several brass and steel keys on a pale stone surface, with one small key lying apart"
cover: ../../assets/blog/what-to-own-when-a-contractor-builds-your-software.png
description: "The code, repository, cloud accounts, domain, credentials and documentation your company should own before a contractor writes any code."
pubDate: 2026-10-05
relatedPages: ["/mvp-development", "/technical-due-diligence", "/dedicated-development-team"]
category: software
---

Say you run a landscaping company and hire a freelance developer to build the app your crews use for quotes and scheduling. The quickest start is for the developer to use their own GitHub account and hosting, and maybe register a domain for you on their own card. It works for a couple of years. Then they take a full-time job, or someone buying the business asks who owns the code, and the answer turns out not to be you.

Most ownership problems start in that first week. Our advice: open every account in your company's name before work starts, and give the contractor access you can remove later. It makes the first week a little slower. Untangling it later is much slower.

## Paying for the code doesn't make it yours

Under US law, commissioned work only counts as "work made for hire" if it falls into one of nine listed categories and both sides sign a written agreement saying so, as the US Copyright Office's [circular on works made for hire](https://www.copyright.gov/circs/circ30.pdf) explains. Custom software often doesn't fit, so development contracts usually include a clause assigning the intellectual property to the client.

So before the landscaper's developer starts, that clause should be signed and should cover anyone the developer brings in to help. Have a lawyer review the contract itself. Contractor code with no assignment on file is one of the gaps a [technical due diligence](/technical-due-diligence/) looks for before a raise or a sale.

## The accounts are where the risk sits

The code should live in a GitHub or GitLab organization the landscaping company created, with the developer added as a member. A zip of the finished app leaves out the history of who changed what and why, which the next developer relies on. Code already in the contractor's account can be moved, and [GitHub's transfer guide](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository) confirms the history moves with it.

Hosting on AWS, Google Cloud or Azure should be billed to the company card. Put the owner login on a company email more than one person can reach, turn on two-factor, and give the developer their own user that you remove when they leave.

The domain matters more than it looks, because the company email probably runs through it. If the developer registered it in their own name, you may not be able to change anything without them. Register it to the company, at a registrar where you hold the login.

The same goes for the services the app depends on: the card processor that takes a deposit when a customer accepts a quote, the service that texts customers the day before a crew arrives, and the Apple and Google developer accounts if the crews use a phone app. Keep their passwords and keys in a company password manager, and change the keys when someone leaves.

## The handover should include how to run it

Make documentation part of the agreed handover: how to run the app on a new machine, how to put out a change, where each secret is stored, and which outside services it uses. Picture the landscaper's next developer on their first morning. If they need the old one on the phone to get it running, the handover isn't finished. We wrote about receiving that kind of handover in [taking over someone else's codebase](/blog/inherited-codebase/).

## Whose name is on the domain

Look up your domain with ICANN's lookup tool and see whose name is on it as the [registrant](https://www.icann.org/registrants). If it's not your company's, start there, while the person who registered it still answers your emails. If you're about to hire one, [we can help you set it up](/contact/).
