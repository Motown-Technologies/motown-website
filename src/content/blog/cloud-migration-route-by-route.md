---
title: "Cloud migration: read the bill before you move anything"
image: ../../assets/blog/cloud-migration-route-by-route-image.jpg
imageAlt: "Taped cardboard moving boxes floating above a blue floor, one box resting on the ground"
cover: ../../assets/blog/cloud-migration-route-by-route.png
description: "Before a cloud migration, find out which charges grew. How to sort workloads into move, bridge or stay, and then move one route at a time."
pubDate: 2026-09-03
relatedPages: ["/cloud-migration-services", "/cloud-application-development"]
category: software
---

Say you run a wedding photography studio. Couples log in to your site to download their full galleries, and this year the cloud bill climbed even though the bookings look much like last year's. Someone suggests moving everything to a cheaper provider. That's a lot of work if the expensive part turns out to be a database you'd keep anyway.

Our view: read the invoice first, move the pieces that save money, and leave the rest where it is. The tradeoff is that someone has to look after the new setup and whatever stayed behind, so a small saving can cost more than it's worth.

## The invoice shows what grew

Grouped by what each line pays for, the studio's bill probably leads with egress, the fee charged every time a file leaves the provider's network, which means every photo a couple downloads. Next might be servers sized for the June rush that sit idle in February, then a load balancer, firewall and CDN, each billed on its own.

If most of the cost sits in lines like those, a platform that bills differently can make a real difference. If most of it is GPU time or a large database that has to stay put, moving saves less.

## Each piece moves, needs a bridge or stays

Everything the application runs goes in one of three groups. Some things move as they are. Some need a bridge: they keep running where they are while the rest moves around them. Some stay. GPU workloads, long-running services that hold their own data, and anything behind a compliance boundary that took real effort to get right are usually best left alone. Moving those too can turn a cost-saving project into a rewrite, and leaving them alone is a perfectly good decision.

For the studio, the database of bookings and galleries probably stays at first. The photos are the obvious mover.

## What that looks like on Cloudflare

Here's a starting map. Each workload's fit and limits still need checking before it becomes a plan.

- Files in Amazon S3 move to R2, which uses the same S3 API and charges no egress fees. For the studio, that line alone may be the whole business case.
- API routes and the glue between services become [Workers](/case-studies/donation-platform/), billed per request, so there are no servers to size for June.
- Small databases can move to D1. A Postgres or MySQL database that stays put gets Hyperdrive in front of it, so the new code can still reach it quickly.
- Scheduled jobs, like a nightly email telling couples a gallery is about to expire, become Cron Triggers, and the server whose only job was running them can be shut down.

## One route at a time keeps problems small

Switching everything in one weekend makes a problem hard to pin down. Where the traffic setup allows it, we move individual routes, such as gallery downloads, while the rest keep running on the old platform. Couples keep the same links the whole way through, and most never notice anything changed.

## One thing to do this week

Pull last month's invoice and find the few line items that make up most of it, then check whether another platform charges less for those. If one does, price the easy moves on their own, each with its expected saving, the work involved and what it would take to reverse.

We plan and carry out moves like this as part of our [cloud migration](/cloud-migration-services/) work. If your bill has crept up, [send us the breakdown](/contact/).
