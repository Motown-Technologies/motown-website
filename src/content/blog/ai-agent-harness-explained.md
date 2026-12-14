---
title: "AI agent harness: what to check before it touches real work"
image: ../../assets/blog/ai-agent-harness-explained-image.jpg
imageAlt: "A stone sphere held in a blue leather and brass harness, tethered by one strap to an iron ring in a pale floor"
cover: ../../assets/blog/ai-agent-harness-explained.png
description: "The tools, permissions and checks around an AI model decide what happens when it makes a mistake. What to ask before you connect one to your business."
pubDate: 2026-09-05
relatedPages: ["/ai-agent-development"]
category: ai
---

Consider an accounting firm in tax season, where someone wants an AI agent to sort the client emails that pile up every morning, most of them scanned receipts and invoices. Before it goes live, a colleague asks the awkward questions. Can it change the books? Who looks at a large payment before anything happens? What does it do when an attachment won't open?

The model can't answer any of those. They're settled by the software built around it, usually called the agent harness, which is why two products on the same model can behave nothing alike.

## What the harness does

On its own, a language model takes text in and gives text back. It can't open your inbox or look up a client file. The harness gives it tools, each with its own permissions, and runs the loop: the model picks a step, the harness carries it out and reports back, and that repeats until the job is done or a limit is hit. The harness also chooses what the model sees at each step and decides when [a person has to approve something](/blog/human-in-the-loop-ai/) first.

For the firm, that might mean the agent can read the inbox and look up client files but never change the books. It summarizes each email and tags it with the client it belongs to. If a client asks the firm to pay a bill, anything above a set value waits for a person.

Anthropic calls its Claude Agent SDK a "general-purpose agent harness" in its write-up on [harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents). In the same piece it describes a later session that would "see that progress had been made, and declare the job done" when it wasn't. Their fix was a progress file that each new session treats as the source of truth.

## The checks matter most

In a follow-up on [harness design](https://www.anthropic.com/engineering/harness-design-long-running-apps), Anthropic notes that "agents reliably skew positive when grading their own work." Their answer was a separate evaluator that clicked through the running app the way a user would and rejected work that failed.

If we could only get one part right, it would be this one. Suppose the agent files a receipt under the wrong client. Maybe it misread the name on a blurry scan, or the client system returned an error it couldn't read, and nothing compared the result with the email before it went through. A separate check that compares the client on the document with the sender catches that, whichever model is running.

## The harness is the part you keep

Models improve every few months, and moving to a newer one is often a small change. The firm's payment limits and checks live in the harness and carry over. The tradeoff is that the harness needs a review when the model changes. As Anthropic puts it, "every component in a harness encodes an assumption about what the model can't do on its own," and those assumptions "can quickly go stale as models improve." Drop the scaffolding a better model no longer needs, and keep the checks that protect clients.

## Give it a case it can't finish

Pick one task your team wants an agent to handle and give it a case it can't finish, like an email that says the invoice is attached when it isn't, on a morning when the accounting software is down. It should stop at a set point or hand the case to a person, and leave a record of what it did that someone can read. If nobody can say what happens next, settle that before it gets near a real inbox.

Our [AI agent development](/ai-agent-development/) page covers how we build agents. If you're weighing one for your business, [tell us about the task](/contact/).
