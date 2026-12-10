# LinkedIn: rag-or-fine-tuning

## Post 1: native text

Say you run an insurance brokerage and want an AI assistant that answers from carrier policy wordings. The proposal says fine-tuning. For that job, we'd start with retrieval.

Carriers update their wordings. With retrieval (RAG), the assistant searches your documents each time someone asks, so you update the index and the next answer uses the new wording. A fine-tuned model keeps the old one until someone retrains it.

Not every account manager should see every client's file. Retrieval checks permissions at search time, while anything a tuned model was trained on, it can repeat to anyone who asks the right way.

And when a client asks whether they're covered, they'll want to see the clause. Retrieval can point to the passage it used. A tuned model has nothing to point to.

Fine-tuning earns its place elsewhere at the same brokerage: sorting every incoming claim email into the right category and summarizing it in the fixed format the claims system expects. The model already knows the facts there. It has to say them in the same shape every time. The brokerage could use both, with retrieval pulling the client's policy wording into each summary.

If you do tune, keep the dataset and test set yourself. OpenAI is winding down its fine-tuning platform, and base models get replaced every year or so.

Either way, we build the test set first: real questions with agreed answers, scored the same way on every version. Which would your team find harder to write today, the questions or the agreed answers?

## Post 2: carousel (~/Documents/Motown Carousels/rag-or-fine-tuning.pdf)

Document title: RAG or fine-tuning? A decision table

For when an AI proposal lands on your desk: each card is a requirement and the approach it points to. The full write-up, with the test set we build first, is in the comments.

## First comment (both posts)

https://motowntech.com/go/rag-or-fine-tuning
