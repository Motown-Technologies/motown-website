---
title: "Human-in-the-loop AI: where to put the checkpoint"
image: ../../assets/blog/human-in-the-loop-ai-image.jpg
imageAlt: "A train of off-white toy carriages stopped on a curving track in front of a raised black signal arm on a blue floor"
cover: ../../assets/blog/human-in-the-loop-ai.png
description: "Where a person should review an AI's work, and how to keep that review useful when they face a queue of near-identical approvals."
pubDate: 2026-11-18
relatedPages: ["/ai-agent-development", "/case-studies/auction-operations"]
category: ai
---

Picture an online pet supply store where an AI tool now drafts replies to customer emails. Someone on the team reads each draft and clicks approve. That sounds safe until the Monday after a holiday weekend, when a hundred near-identical emails ask where the dog food went and the person approving is also packing orders.

The review step needs as much thought as the draft. We'd put a person in front of anything costly to get wrong, and then spend real effort making the review screen something a busy person can keep up with. It's more design work up front. Without it, approval turns into clicking through.

## Ask what happens if nobody checks

A language model doesn't fail loudly. It gives an answer that reads well and is wrong, in the same tone it uses when it's right, so your reviewer can't go by how sure it sounds.

So for each thing the AI does, the useful question is what happens if it's wrong and nobody looks. If it tags a split bag of kibble as a delivery question, someone sorts it again. If it promises a refund on an opened bag your policy doesn't cover, money goes out or a customer gets let down twice.

That sorts the store's work into three groups. Reading and summarizing emails can run with less review, though a bad summary can still mislead whoever reads it. Replies to customers and refunds get prepared by the AI and approved by a person. Deleting customer records, refunds above a set amount and changing who can see what stay outside the AI's permissions entirely, so the rule holds even when it misreads an instruction. Drawing those lines is most of the design work on an [AI agent](/ai-agent-development/).

## What we did at an auction house

We built an operations system for an auction house where a vision model reads item photos and drafts the catalog copy. A cataloger reviews each draft and either sends it back with feedback or approves it into inventory. The model never publishes anything on its own, and if the AI provider is failing, the queue stops instead of retrying over and over.

The split worked because the slow part, writing copy for thousands of items, went to the model, and the judgment stayed with the person who knows the collection. The [auction house case study](/case-studies/auction-operations/) has the full story.

## A review screen people can keep up with

The reviewer should be able to catch a mistake without redoing the work. At the pet store, that means the customer's email and order history sit right beside the draft reply, so the reviewer can see the late box is a monthly food subscription that was late last month too. Editing should take no more effort than approving, so fixing a small slip is as easy as letting it through. Unusual items should look unusual, too: a refund twice the normal size should stand out in a queue full of late-delivery apologies.

Starting with more review than you need is fine. After a few weeks the approval records show which replies a person almost never changes. If the where's-my-order answers go out untouched, they can move to spot checks. Refund replies that still get edited keep their checkpoint.

## Watch someone do the approving

Sit with the person who does the approving and ask them to show you a routine item and a hard one. If they can't see why the draft came out the way it did, or can't fix it without starting over, the review step needs work.

If you're planning an AI workflow and want a second opinion on where the checkpoints go, [get in touch](/contact/).
