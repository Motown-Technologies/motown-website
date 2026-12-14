---
title: "When to leave WordPress, and when staying is fine"
image: ../../assets/blog/when-to-leave-wordpress-image.jpg
imageAlt: "A heavy old filing cabinet next to a single slim blue binder on a blue floor"
cover: ../../assets/blog/when-to-leave-wordpress.png
description: "The signs that WordPress upkeep has become a job of its own, when staying put is fine, and what moving off it involves."
pubDate: 2026-10-09
relatedPages: ["/migrate-from-wordpress", "/website-maintenance"]
category: software
---

Say you run a wedding venue, and the website is where most couples find you. Your events coordinator posts photos after each weekend's wedding, and the inquiry form feeds her calendar. Lately a dozen plugins are waiting on updates and nobody is sure which one will break the gallery. Bots hammer `/wp-admin` all day. Couples say the photo pages crawl on their phones, and nobody has worked out why. The theme only makes sense to the developer who built it, and he's moved on.

That's close to what we hear on first calls. Our rule of thumb: leave WordPress when keeping the site alive takes more of your team's time than writing for it.

## When staying is fine

If the venue's site ran a handful of plugins, updates went through without drama and the gallery loaded quickly on a phone, WordPress would be doing its job. A migration takes real work, and we wouldn't spend it on a site that isn't causing problems.

Even when the complaints sound familiar, find the cause before deciding. The slow pages might come down to oversized photos, and the risky updates to one abandoned plugin. Ask another developer whether they could take over the theme. Then compare the cost of those repairs with the disruption of a move.

## You might not need to replace the editor

The coordinator likes posting in WordPress, and leaving it for visitors doesn't have to mean taking it away from her. WordPress can stay the place she writes while the public pages are built ahead of time and served separately. Or the content can move to another content system.

Each has a cost. Keeping WordPress for editing keeps a tool she knows, but adds a build process someone has to maintain. A new system can fix editing frustrations, but she has to learn it and every page has to be checked in its new home. Have the people who publish try the workflow before you choose.

## A clinic that kept WordPress for editing

An endoscopy center we worked with ran its whole site on WordPress. Staff liked editing in it; nobody liked how it loaded for patients. So we kept WordPress as the back office and rebuilt the public site as pages built ahead of time from its content. Staff still edit in the admin they know. Patients never touch WordPress, and if it has a bad day, only staff notice. We wrote up [how that rebuild works](/blog/headless-wordpress-clinic/), and the [endoscopy center case study](/case-studies/endoscopy-center/) has the details.

## What a move involves around the pages

The pages are the easy part. The inquiry form, the newsletter signup, the archive of wedding photos and the analytics all need someone to run them afterward, so name that person before the move. A simpler site for couples can still create new chores for the coordinator.

Then the old addresses. Past couples and wedding blogs link to old gallery pages, and those links should still work. Record every URL and where it should go, plan a redirect wherever one changes, and test it. Keep the current site running until the new one checks out, agree who approves the switch, and watch Search Console after launch.

## Start with a list this week

Write down the maintenance and publishing problems you actually want to solve, and the work your editors would have to learn if you moved. If the list is short, [fix the site you have](/website-maintenance/). If it's long, our [WordPress migration](/migrate-from-wordpress/) page covers what moving involves, and we're happy to [go through the list with you](/contact/).
