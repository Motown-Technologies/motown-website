# SEO changelog: /blog/rag-or-fine-tuning/

Date: 2026-12-14
Files: src/content/blog/rag-or-fine-tuning.md

## Checked and fine

- Title "How do you get AI to answer from your company documents?" (56 characters) is the question owners type; description (130 characters) covers when to use each approach and what to settle first.
- About 620 words, one hypothetical business (an insurance brokerage) carried through, no dashes, cites OpenAI's deprecation notice for its fine-tuning platform. Links to RAG development, LLM fine-tuning, the embeddings post and its sibling explainer.

## Technical

- This post and "RAG and fine-tuning: how AI uses your company's information" had identical relatedPages, so they competed for the same two slots. This one answers the buyer's question ("answer from your company documents"), which is word for word what the custom AI chatbot page sells. Added /custom-ai-chatbot to its relatedPages, so it now appears on the chatbot page and the two sibling posts lead to different services. See the overlap note in the sibling post's changelog.

## Text

- No changes.

## Tracking

- Closing "Start a conversation" button tracked through the post template.

## Verified

- npm run build passes with 0 errors; /custom-ai-chatbot/ now lists this post among its related posts.
