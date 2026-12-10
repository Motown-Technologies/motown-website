---
title: "Spreadsheet or database: signs it's time to move"
image: ../../assets/blog/when-a-spreadsheet-should-become-a-database-image.jpg
imageAlt: "A leaning tower of loose paper beside a closed blue steel filing cabinet"
cover: ../../assets/blog/when-a-spreadsheet-should-become-a-database.png
description: "How to recognize when a shared spreadsheet needs a different home, and how to move the work without losing the knowledge inside it."
pubDate: 2027-01-13
relatedPages: ["/spreadsheet-to-app", "/database-design"]
category: software
---

Imagine a catering company where every event booking lives in one shared spreadsheet. A couple calls about a wedding in June, and the events coordinator adds a row with the menu and pencils in the staff. She understands the formulas, knows which tab is current and can explain why the monthly revenue total looks wrong. Everyone else waits for her when something breaks. Her vacation becomes a planning problem.

That dependence is reason enough to consider a database, even for a small workbook. Size usually isn't the reason. Excel's [published limit](https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3) is 1,048,576 rows per worksheet and Google Sheets allows [up to 20 million cells](https://support.google.com/drive/answer/37603), but heavy formulas and lookups across tabs slow most business sheets down long before either. The better test is whether the team can maintain the sheet and trust its numbers.

## The problems show up together

The sheet probably started clean. Then it grew a tab per month, and a client who books every holiday party now appears in several of them with two different phone numbers. Someone saved a copy before a big change, and now two files have "final" in their names. A wrong paste wiped out the formulas in the headcount column, and the coordinator spent an afternoon working out what changed, with no way to see who changed it. Meanwhile anyone with the link can read every client's address and phone number.

Any one of those is fixable in the workbook. When several keep returning, it's time to weigh tidying the sheet against moving the shared work into an app.

## What a database won't let slide

A database holds rules about the records themselves. An event's status comes from a fixed list, so "Confirmed", "confirmed " and "???" can't all turn up in the same column. An event has to belong to a client who exists, and its menu has to be one the kitchen actually offers. A client is stored once and every event points to that record, so a new phone number reaches all of them. A rushed edit late on a Friday can't break those rules without anyone noticing.

With an app in front of it, each person gets their own login and screens for their part of the job. The coordinator sees every upcoming event, the kitchen sees only this week's menus and headcounts, and you get the monthly totals without asking anyone.

## When the spreadsheet is still right

Keep it when one person owns it, when it's for analysis or a one-off calculation, or when the process behind it still changes every week. Software built around a process nobody has settled yet will need rebuilding once they do.

## The workbook already knows how the business works

Every formula and workaround records how things actually get done, exceptions included: the venue that won't let caterers in before 4 p.m., the client who only answers texts. Write it all down before anyone designs a screen, then agree what a client, an event and a menu mean, and which links between them must stay intact. That's where the duplicates surface, and a new screen won't settle a disagreement about the records underneath. Import the data and keep the old sheet running alongside until the team trusts the new system.

The [auction house project](/blog/auction-house-spreadsheets/) shows one version of that move, and our [spreadsheet to app](/spreadsheet-to-app/) page has more.

## One thing to do this week

Ask the person who knows the workbook to walk you through a normal day and a difficult one. Write down the exceptions as well as the formulas. That list is most of the brief for whatever replaces the sheet.

If your business runs on a sheet like this, [tell us what's in it](/contact/).
