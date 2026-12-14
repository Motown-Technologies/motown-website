---
title: "Vector embeddings: why company search misses the answer"
image: ../../assets/blog/vector-embeddings-explained-image.jpg
imageAlt: "Paper index cards on a blue floor gathered into separate clusters, with one card on its own between two groups"
cover: ../../assets/blog/vector-embeddings-explained.png
description: "How vector embeddings let software search company documents by meaning, and where exact part numbers and access permissions trip them up."
pubDate: 2026-09-18
relatedPages: ["/rag-development", "/services/ai-development"]
category: ai
---

Say you sell heating and cooling parts to contractors, and your counter staff search the service bulletins when someone calls with a problem. A contractor says the unit keeps shutting off after a few minutes. The bulletin that answers it is titled "compressor short cycling." Staff type what the contractor said, the search looks for those words and finds nothing.

Vector embeddings let software search by meaning instead of matching words. We'd use them for a search like this one, with keyword search running alongside. The tradeoff is that you have to decide who can see what before anything goes in.

## How meaning becomes a place on a map

An embedding model reads a passage and returns a long list of numbers, often more than a thousand of them ([OpenAI's embeddings guide](https://developers.openai.com/api/docs/guides/embeddings) shows the idea). Software treats those numbers as a position, like coordinates on a map with far more than two dimensions.

Picture a bookshop that shelves books by what they're about instead of by title. A book on sourdough sits next to one on bread machines and a long way from a biography of a general. Embeddings put every passage of your documents on a map like that, so "keeps shutting off" lands near "short cycling" even though the two share no words. The question becomes numbers too, and search returns the passages nearest to it.

That's the search half of [retrieval-augmented generation](/blog/rag-and-fine-tuning-explained/), usually shortened to RAG: the embeddings find the passages, and a language model writes an answer from them.

The numbers need somewhere to live. Dedicated vector databases exist, but Postgres, which a lot of business software is built on, has an open-source extension called [pgvector](https://github.com/pgvector/pgvector) that adds vector search to it. We usually start with the database a client already has. A separate system means another bill, another set of credentials and another copy of the data to keep in sync, which pays off only once volume or speed calls for it.

## Part numbers are where meaning trips up

The same staff also search by part number. To an embedding model, HX-4410-B looks almost the same as HX-4410-C, so the closest match can be the wrong part, and the contractor finds out at the job site. Running keyword search alongside, usually called hybrid search, catches the exact strings.

Search by meaning also always returns something. Ask about a unit you've never stocked and it still hands back the nearest bulletin, and the language model writes a confident answer from it. The system needs a way to say it came up empty.

Switching embedding models later costs more than it sounds. Numbers from different models can't be compared, so every bulletin has to be processed again.

## The price list is in the same folder

Say the shared drive also holds your dealer price lists and the discount each contractor gets. Once that folder is indexed, anyone who can ask a question can surface it, unless access rules are checked at the moment of each search. Write down who's allowed to see what before anything is indexed.

## Collect the searches your team gave up on

Collect a few dozen searches your team gave up on, along with the passages they should have found, and include part numbers if you use them. Bring that list to any vendor, us included. Without it, search quality gets judged by reading a handful of answers, and a system can look fine that way while getting the hard questions wrong.

Our [RAG development](/rag-development/) page covers how we build search over company documents. If your team keeps giving up on searches, [tell us what they can't find](/contact/).
