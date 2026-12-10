# LinkedIn: prompt-injection-explained

## Post 1: native text

If an AI tool reads your email, someone outside your company can write instructions for it.

Say you run a travel agency and an AI assistant works the shared inbox, reading each email and drafting a reply. A stranger's email arrives with a line hidden in white text, telling the assistant to send the next client's itinerary to an outside address. Nobody on your team sees it. The AI takes your instructions and that email as one stream of text, and it can't reliably tell which part to obey.

That's prompt injection, and there's no complete fix yet, so we plan for the AI being fooled and make that cheap.

The assistant drafts replies, and a person at the agency sends them. Booking changes and refunds wait for approval too. When it answers an email, it only gets the booking for the client on that thread, enforced outside the AI. If it never sees anyone else's itinerary, no hidden line can leak it.

The risky mix is a tool that reads outside content, can see private data and can send things out, even through a link it shows. An inbox assistant has all of it.

The price is an assistant that does less on its own. We think that's worth paying.

For one AI feature you run, jot down what it reads and what it can do. If it reads outside content and can act, make sure the worst it can do alone is something you can live with.

## Post 2: carousel (~/Documents/Motown Carousels/prompt-injection-explained.pdf)

Document title: Prompt injection: audit your AI feature

If an AI tool you run reads email, documents or web pages, go through these six questions before you give it more access. The full write-up's in the comments.

## First comment (both posts)

https://motowntech.com/go/prompt-injection-explained
