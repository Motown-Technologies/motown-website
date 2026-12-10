---
title: "Software maintenance after launch: what to budget for"
image: ../../assets/blog/software-maintenance-after-launch-image.jpg
imageAlt: "A small blue bonsai on a stone block, ringed by miniature watering cans, shears and an oil can on a blue background"
cover: ../../assets/blog/software-maintenance-after-launch.png
description: "The work and budget needed after launch, including updates, incident ownership and small fixes that otherwise fall between teams."
pubDate: 2027-01-27
relatedPages: ["/website-maintenance", "/app-maintenance-and-support"]
category: software
---

Picture a small chain of yoga studios whose class-booking app went live in the spring. Members book on the website or in the iPhone and Android apps, buy class passes and get a reminder the evening before. Then one Saturday the app stops sending booking confirmations, and the 9 a.m. class fills with people unsure whether they have a spot. Who gets the alert, and is fixing it in anyone's budget?

Launch often closes the project without settling that. Give maintenance its own budget line from the first month after launch, separate from new features, even when the same people do both jobs.

## What the money pays for

The biggest steady part is updates. Every modern application is built on dozens or hundreds of open source packages, and each of them releases security fixes. Skip a year and the updates pile up, each one harder to apply than it would have been on time.

Then there's change you don't control. Browsers, operating systems, hosting providers and app stores move on their own schedules, and the studios' phone apps face two operating system releases a year.

Someone also has to notice when booking stops working. Monitoring catches that, provided a person reads the alerts. Backups need the same care: we rehearse restores and tell the client how long recovery takes.

Last come the small requests, like a new price for the ten-class pass or a profile for a teacher who just joined. Agree which of these count as maintenance and which need their own estimate, or they'll sit between two budgets.

## Why the studios' app costs more to look after than a brochure site

Every integration is an outside company that can change underneath you. The studios' app talks to a payment provider, a calendar service and an accounting system, and any of them can break it without anyone at the front desk touching a thing. A brochure site with a contact form has almost none of that.

Member data raises the stakes. The app holds members' contact details and payment history, so if one of its packages has a known vulnerability, the fix can't wait for next month's cycle. Each platform adds its own updates too: the website plus iPhone and Android apps is three to keep current, and two of them answer to app store reviews.

Software where each update can be tried on a test copy first is cheaper to change than software someone has to check by hand. A product left alone for two years usually needs a catch-up project before routine maintenance can start. If you've taken over one like that, we wrote about [inheriting a codebase that still works](/blog/inherited-codebase/).

## A monthly plan or a block of hours

Most [maintenance](/app-maintenance-and-support/) runs on a monthly plan or a block of hours. A plan is easier to budget for. A block of hours suits a product that rarely changes but sometimes needs a burst of work.

Either way, ask what the monthly report contains: what was patched, what broke, what was fixed and what needs a decision, in words the studio owner can use. If you never hear from your maintenance provider, you can't tell whether the work is happening.

## Before the build team moves on

While your developer still has the whole system in their head, ask which parts depend on outside services and what a new developer would need to patch first.

Then write down who receives alerts and who can approve urgent work, along with what the budget covers. Give a copy to the person running the studios as well as the person running the software.

If your software launched without a plan like this, [tell us what it runs on](/contact/).
