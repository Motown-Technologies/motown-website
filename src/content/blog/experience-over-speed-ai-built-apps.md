---
title: "What you still pay a developer for when AI builds the app"
image: ../../assets/blog/experience-over-speed-ai-built-apps-image.jpg
imageAlt: "A paper model of a bridge span beside a single slim steel girder on a blue floor"
cover: ../../assets/blog/experience-over-speed-ai-built-apps.png
description: "AI can build a working app in a weekend. What it can't do is tell you which decisions it made for you, and which ones cost the most to change later."
pubDate: 2026-12-13
relatedPages: ["/ai-code-review", "/prototype-to-production", "/how-we-work"]
category: software
---

Say you own a craft brewery, and over a weekend you built a wholesale ordering app with an AI tool. Bars log in, pick their kegs and place an order. By Wednesday three of your accounts are using it, and nobody has to text the sales rep anymore.

It works. We use the same tools in our own projects, and a weekend prototype is a quick way to find out what you want. If you built one, you were right to.

What a weekend doesn't show is how many decisions the tool made without asking you.

## Three decisions nobody knew they were making

Two bars order the last keg of your seasonal stout in the same second. The app picked a winner somehow. Maybe both orders went through and you've promised a keg you don't have. Maybe one bar got an error. You find out which at 6pm on a Friday, from an annoyed bartender.

A bar owner opens the order screen and sees the discount you gave the bar down the street. The tool kept every price in one shared list because that was the simplest thing to build. Who gets to see which price is a business decision, and nobody made it.

Then you ask the AI to add delivery routes. It does, and invoices start coming out with the wrong totals. Routes and invoices had quietly come to share one idea of what an "order" is, so changing one bent the other. Each request worked on its own.

Typing the code is the cheap part now. Experience is knowing which of these questions to ask before they cost money.

## Keep the prototype as the spec

We'd keep the weekend app. It shows what your bars need more clearly than any requirements document would.

Then bring in a senior engineer for the decisions that are hard to undo: how stock is counted when orders overlap, who can see which prices, and how a new feature attaches to what's already there. Screens and wording are easy to change later. The shape of the data is not, once months of bar orders are sitting in it.

It's also [how we work](/how-we-work/). AI helps us write and test faster, and a senior engineer makes and reviews the decisions, with the tradeoffs explained in plain English. If the app already exists, our [AI-built app review](/ai-code-review/) ranks each part by risk and says whether to keep, fix or rebuild it. Who can reach what data is a separate question, covered in [what your prototype skipped](/blog/what-your-prototype-skipped/).

This is slower and costs more than another weekend of prompting. If three friendly bars are the whole customer list, keep prompting. Once bars plan their week around your app, the extra cost is cheaper than the Friday phone calls.

## List what your app decided without you

Write down every moment where two things happen at once or one change touches another: two orders for one keg, a price change in the middle of an order, a delivery canceled after the invoice went out. Try each one in the app with dummy data. Whatever surprises you is a decision to make on purpose.

If you'd like a second opinion on the list, [send it to us with a description of what the app does](/contact/).
