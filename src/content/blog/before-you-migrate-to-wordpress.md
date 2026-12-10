---
title: "Before you migrate to WordPress: pages or a working site?"
image: ../../assets/blog/before-you-migrate-to-wordpress-image.jpg
imageAlt: "A tall stack of paper pages next to a small clockwork mechanism of gears on a blue floor"
cover: ../../assets/blog/before-you-migrate-to-wordpress.png
description: "Moving a custom PHP, Django or proprietary site to WordPress suits sites that are mostly pages. Here is what changes when your site does real work."
pubDate: 2027-02-17
relatedPages: ["/migrate-from-wordpress", "/web-application-development"]
category: software
draft: true
---

Take a swim school (a made-up one) whose website was built by a freelancer years ago in PHP. Parents log in to see their child's level, register for the next session, join a waitlist when a class is full and book a make-up lesson after a missed week. The front desk also wants to edit the pricing page without calling anyone. A friend says to put the whole thing on WordPress, since everyone knows it. That advice fits about half the site.

## WordPress is a fair choice for pages

If the swim school's site were a homepage, a schedule page, a few staff bios and a contact form, we'd say go. A marketer can edit it, the themes are plentiful and plenty of developers can take it over. Our post on [when to leave WordPress](/blog/when-to-leave-wordpress/) says the same from the other side: for a site that is mostly pages, it does the job.

## The registration system doesn't come along

The trouble starts with the parts that do work. WordPress has no idea what a waitlist or a make-up lesson is. Those rules (who gets the opening, how many make-ups a family gets, what happens when a class is canceled) live in the old code. On WordPress they get rebuilt as plugins, or as custom theme code that a developer writes and nobody else understands.

Either way the school takes on two jobs. The first is the rebuild, which costs more than the page move because the rules were never written down anywhere but the code. The second lasts as long as the site does. Every plugin that touches registration needs updates, and one that falls behind can stall sign-ups the week before a session opens. Put a price on that before you sign off on the move.

## Keep the system, add an editor

For a site like this we'd usually keep or rebuild the working part as its own application, and add a content system so staff can edit the pages around it. The front desk changes the pricing page in a screen built for that. The registration rules stay in code written for them.

This route can cost more at the start than a WordPress theme, and two pieces means two things to maintain. If the old code is so tangled that nobody can safely change it, rebuilding the working part is the honest answer, and that is a bigger project than a migration.

## Ask what your site does before you pick a platform

Before anyone quotes a migration, list what happens on your site beyond showing pages. Anything where a customer logs in, pays, books or requests a quote is work, and each one needs a plan on WordPress. If the list is empty, WordPress may be exactly right, and our [WordPress migration](/migrate-from-wordpress/) page covers that kind of move. If it isn't, our [web application development](/web-application-development/) page shows what we'd build instead. [Send us the list](/contact/) and we'll tell you which side you're on.
