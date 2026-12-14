---
title: "Security and reliability checks for a vibe-coded prototype"
image: ../../assets/blog/what-your-prototype-skipped-image.jpg
imageAlt: "A half-built stone arch supported by wooden scaffolding on a blue floor"
cover: ../../assets/blog/what-your-prototype-skipped.png
description: "What a vibe-coded or AI-built prototype usually skips before it holds real customer data, and the tests that show whether yours did."
pubDate: 2026-09-11
relatedPages: ["/prototype-to-production", "/ai-code-review"]
category: software
---

Say you run a tutoring company, and over a few weekends you built a booking app with an AI coding tool. Parents pick a tutor, choose a time and pay a deposit. Families are already asking for the link. It works every time you try it, but you always take the path you designed.

A vibe-coded or no-code prototype is good at getting people to agree on what the product should do. Working screens don't show whether one family can open another family's records, or what happens when the payment service goes down. Check both before real parents depend on it, even if you told the AI tool to make it secure.

## Who can reach what

Hiding a button doesn't block the action behind it. If the app hides the "all students" page from parents but the server still answers that request for anyone, a curious parent with the browser's developer tools can read every child's notes. The check belongs on the server, for every request, against who the person is and what their account allows.

Prototypes built on a hosted database often let the browser talk to it directly. That can be fine, as long as rules behind it decide which records each person can see. If yours runs on Supabase, its [data security guide](https://supabase.com/docs/guides/database/secure-data) explains how those rules work.

Then look for secrets. Private payment keys, email credentials and database passwords sometimes get pasted straight into the code. Any secret that was committed or reached the browser needs replacing, because deleting it from today's code leaves it in the history. Limit how often someone can try a password or call an expensive feature, too, so one script can't run up your AI bill overnight.

## What happens when something fails

Parents won't book the way you do. They tap "pay" twice on a slow phone, leave the form half done at bedtime and come back after the connection drops. A double tap shouldn't book two sessions or charge the card twice.

In many prototypes the data lives in memory or a store nobody designed, so a restart wipes the week's bookings. A production app needs a real database whose structure can change without losing anything, and backups someone has restored at least once.

For each outside service (payments, email reminders, sign-in), know who owns the account and what the app does when it's slow or down. A request that waits forever freezes the page, and one that fails silently loses the parent's booking. Add an alert for when the app stops responding, and find out whether anyone besides you can release an update and roll it back.

## The workflow is usually worth keeping

In one rebuild we took on, for [a senior-care operator's low-code prototype](/blog/prototype-to-production-health-data/), "submitted by" was a dropdown of six hard-coded names. Anyone with the link could submit as anyone. We kept the screens the team already knew and changed almost everything underneath. A booking flow your tutors and parents already like deserves the same treatment.

## Something to try this week

In a test copy of the app with dummy data, sign in as two different parents and try to open each other's bookings, including by calling the app directly. Then restart it and check the bookings are still there. If real records turn out to be exposed in the live app, restrict access right away, and replace any secret key that has leaked.

If you'd rather someone else ran these checks, that's our [AI-built app review](/ai-code-review/). Our [prototype to production](/prototype-to-production/) page covers the rest of the way. If you have an app that's about to meet real customers, [tell us what it does](/contact/).
