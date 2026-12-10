# LinkedIn: ai-agent-harness-explained

## Post 1: native text

Consider an accounting firm in tax season that wants an AI agent to sort the client emails piling up every morning. Reading the name off a scanned receipt is the easy part. Everything that decides whether it's safe comes from the software around the model, usually called the harness.

The harness decides what the agent can touch. It might read the inbox and look up client files but never change the books, and hold any payment above a set value for a person.

It also runs the checks, and that's the part we'd get right first. Anthropic's engineering team wrote that agents "reliably skew positive when grading their own work." So when the agent files a blurry scan under the wrong client, its own review may not catch it. A separate check that compares the client on the document with the sender will.

The harness is also the part you keep. Models improve every few months, and your permissions and payment limits carry over to the next one.

If you've got an agent running, give it a case it can't finish: an email that says the invoice is attached when it isn't, on a morning when the accounting software is down. It should stop at a set point or hand the case to a person, and leave a record someone can read.

## Post 2: carousel (~/Documents/Motown Carousels/ai-agent-harness-explained.pdf)

Document title: Questions to ask before you trust an AI agent

Ask these before an agent touches real work, whether someone's selling it to you or your team is building it. Every question is about the software around the model.

## First comment (both posts)

https://motowntech.com/go/ai-agent-harness-explained
