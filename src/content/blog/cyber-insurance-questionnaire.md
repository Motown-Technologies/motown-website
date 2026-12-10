---
title: "Cyber insurance questionnaire: answer what you can prove"
image: ../../assets/blog/cyber-insurance-questionnaire-image.jpg
imageAlt: "A steel vault door ajar beside a blue folder on a stone shelf"
cover: ../../assets/blog/cyber-insurance-questionnaire.png
description: "A cyber insurance questionnaire asks about logins, backups, admin access and patching. How to answer honestly when you can't verify half of it."
pubDate: 2026-12-10
relatedPages: ["/it-strategy-consulting", "/soc-2-readiness"]
category: software
---

Picture a staffing agency, made up for this example, that gets its cyber insurance renewal. Attached is a questionnaire. Is multi-factor login required for everyone? Are backups kept separate from the main systems? Who has administrator access? The owner ticks yes, yes and "just IT, I think", because the form wants an answer by Friday and the person who set things up left two years ago.

Most insurers ask some version of the same handful of things, and they are fair things to ask. The trouble starts when a "yes" is a guess.

## What each question is after

Each one points at a way small businesses get hurt.

Multi-factor login means a stolen password isn't enough, because signing in also needs a code or an approval on a phone. Insurers usually care most about email, remote access and anything with administrator rights.

Separate, tested backups mean a copy of your data sits where an intruder who gets into your main systems can't also delete it, and someone has restored from it to prove it works. We cover that gap in [backups vs disaster recovery](/blog/backups-vs-disaster-recovery/).

The admin access question is about the keys to everything. At the agency, that may include a former contractor whose account nobody closed. [Single sign-on](/blog/single-sign-on-explained/) puts that list in one place, so it's quicker to check.

Patching is whether updates to software and devices get installed on a schedule, or whenever someone notices. A recovery plan is a written answer to "who does what on the first morning after an attack".

## Why a "yes" you can't back up is a problem

The questionnaire is usually part of the policy. If you have a claim and it turns out multi-factor login covered most staff but not the payroll mailbox, an insurer may question the claim, or in the worst case dispute it. We're not lawyers and every policy words this differently, so read yours or ask your broker. The point is that an answer is a statement you made, and it can be checked later.

Many insurers will still cover a business that answers "no", sometimes with conditions or a plan to fix the gap. A wrong "yes" leaves them less to work with.

## What we'd do instead

We'd turn the questionnaire into an inventory before answering a single line. For each question, write what is true today, who confirmed it, and how you'd show it: a settings screen, a restore log, a list of admin accounts with names beside them.

The tradeoff is time and some uncomfortable answers. The agency may find that three people never set up the second login step, and fixing it means a week of grumbling. That still beats finding out during a claim.

This kind of current-state check is much of what our [IT strategy consulting](/it-strategy-consulting/) starts with: what you run, who can get into it and where the risk sits, written down in one place. If you're heading toward a customer security review as well, our [SOC 2 readiness](/soc-2-readiness/) work starts with the same kind of gap assessment.

## Fill in the evidence column before you sign

Before the form goes back, add a column beside each answer with the proof and the person who can show it. Any row you can't fill in is either a "no" or a task. If you'd like a second pair of eyes on the rows you can't fill in, [send us the questionnaire](/contact/).
