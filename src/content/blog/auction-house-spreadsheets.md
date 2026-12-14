---
title: "Outgrowing spreadsheets: one record instead of three"
image: ../../assets/blog/auction-house-spreadsheets-image.jpg
imageAlt: "Loose paper slips and blank photos scattered across a blue surface, turning into a neat column of paper tags on the right"
cover: ../../assets/blog/auction-house-spreadsheets.png
description: "An auction house had three versions of every item's status. What moving to one record changed, and what still needed a person."
pubDate: 2026-10-21
relatedPages: ["/case-studies/auction-operations", "/spreadsheet-to-app", "/database-design", "/web-application-development"]
category: case-stories
---

An item could be "photographed" in the spreadsheet, "still in storage" in the group chat, and have two differently named photos in the shared folder. At an auction house we worked with, nobody was being careless. Each tool held part of the inventory process, and working out which version to trust had become a job of its own.

## Three tools gave three answers

The spreadsheet could tell you where an item was, as long as someone remembered to update it. It couldn't explain why the chat said something else. Photos were named by whoever took them, so a naming rule could help someone find one, but it couldn't change the item's status anywhere else. Each tool worked on its own. The trouble was knowing whether the person making the next decision had the current information.

Tidier tabs, color coding and stricter naming help for a while. The same fact is still stored in more than one place, by different people, and the copies drift.

## We gave every item one record

We replaced the three with one record per item that follows it from intake through photography, cataloging and sale. Developers call this a single source of truth: each fact is stored once, and every screen reads from that one place. Nobody types the status in. The system works it out from what has actually happened to the item, such as whether photos are attached, so every screen and report gives the same answer.

The new system also records who changed an item, and deleted records come back from a recently-deleted screen. With the spreadsheet, getting a row back meant restoring an older file and losing everyone's later edits, which is a bad trade the week before a sale.

## The typing went to software, and the decisions stayed with people

While we were in there, we looked at the repetitive work around the spreadsheet. Catalogers used to write every title and description by hand. Now an AI model drafts them from the photos, and a cataloger [reads, corrects and approves every draft](/blog/human-in-the-loop-ai/) before it goes into the inventory.

## What we'd look for again

You don't need to run an auction house to have this problem. The first sign here was the one in the opening: two places disagreed about an item, and nobody could say which one changed last or who changed it. The second was that a mistaken deletion was close to permanent. When a team has both, tidying the sheet won't hold for long.

If that sounds familiar, start with one recent disagreement about an item or an order. Trace where each version came from and decide who should own that information. You may be able to fix part of the process before replacing any software.

The [auction operations case study](/case-studies/auction-operations/) covers the inventory system and the catalogers' review step. If your team is ready to [move off spreadsheets](/spreadsheet-to-app/), [tell us how it works today](/contact/).
