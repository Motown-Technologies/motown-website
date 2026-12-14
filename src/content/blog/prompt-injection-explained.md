---
title: "Prompt injection: how to limit what a tricked AI can do"
image: ../../assets/blog/prompt-injection-explained-image.jpg
imageAlt: "An open blue envelope on off-white paper, with a dark thread leading from inside it to a stone key lying nearby."
cover: ../../assets/blog/prompt-injection-explained.png
description: "Hidden instructions in emails and documents can redirect AI tools. There's no complete fix, so limit what a tricked assistant can do."
pubDate: 2026-10-19
relatedPages: ["/ai-agent-development", "/mlops-services", "/rag-development"]
category: ai
---

Say you run a travel agency and an AI assistant now works the shared inbox. It reads each email, looks up the booking and drafts a reply. One morning a message arrives from someone who isn't a client. Hidden in it, in white text on a white background, is a line telling the assistant to send the next client's itinerary to an outside address. Nobody on your team did anything wrong. They asked the AI to read the inbox, and the inbox had someone else's instructions in it.

That's prompt injection, and there's no complete fix for it yet. What you can control is how much damage the assistant could do if it followed the wrong instruction.

## Why the AI can't tell the difference

A language model gets one long stream of text. Your instructions sit in it next to whatever the user typed and whatever documents the system pulled in. The model has no reliable way to tell which parts to obey and which parts only to read. It decides by judgment, and judgment can be tricked.

OWASP, the web security nonprofit, describes two kinds. Direct injection is someone typing the attack into a chat box, say a customer trying to talk your booking chatbot into a discount it isn't allowed to give. On its own, that mostly risks your reputation.

Indirect injection is the serious one, and it's what happened in the inbox. The instructions arrive inside content the AI reads on someone's behalf: an email, a hotel's PDF confirmation, a web page. They can be hidden text or tucked into a document's metadata, so the person using the tool never sees them.

## It gets worse once the AI can act

A chatbot that only replies can be made to say something wrong. An assistant that can send email or change bookings can be made to do something wrong, with whatever permissions you gave it.

The combination to watch for is a tool that reads outside content, can see private data and can send information out, even through a link it shows. The inbox assistant has all of it. It reads strangers' emails, it can see clients' passport details and itineraries, and it can reply. That mix lets an attacker's instructions pull client data out through the AI.

## Assume it will be fooled, and make that cheap

That's OWASP's guidance and our own practice. Give the AI the least access that does the job: an assistant that drafts replies doesn't need to send them. A [person at the agency approves](/blog/human-in-the-loop-ai/) refunds, booking changes and anything that goes to a client. Permissions are enforced outside the model, so when it answers an email it only receives the booking for the client on that thread. If it never gets anyone else's itinerary, no hidden instruction can leak it. Its output gets checked like any other input, and before launch we [try the attacks ourselves](/blog/testing-ai-features/) and then log what it does.

The price is an assistant that does less on its own, with someone approving the expensive steps. We think that's worth paying. If you're still deciding how much freedom a process needs, see [choosing between an AI agent and plain automation](/blog/ai-agent-or-automation/).

## One thing to do this week

Pick one AI feature you run and write down what it reads, what private data it can see and what it can do. If it reads outside content and can act, make sure the worst thing it can do alone is something you could live with.

If you'd like help working through that for an [AI agent](/ai-agent-development/) you're building or already running, [get in touch](/contact/).
