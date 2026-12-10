# LinkedIn: rag-and-fine-tuning-explained

## Post 1: native text

Say you run a garden center, and last week your team agreed a new refund rule for plants that die after planting. Ask an AI assistant about it and it has nothing to go on. It might say so, or it might make up a rule that isn't yours.

AI proposals usually offer two fixes, RAG and fine-tuning, and they change different things.

RAG (retrieval-augmented generation) changes what the model reads. Your documents are split into passages and indexed. A customer's question triggers a search, and the best passages go to the model with an instruction to answer from them and say which ones it used. Think open-book exam. Change the refund rule, update the index, and the next answer uses the new wording.

The catch is search. If it pulls up last year's rule, the model will still write a convincing answer, so check the passages as well as the reply.

Fine-tuning changes the model itself. You keep training it on replies your staff approved, which is closer to teaching a new hire how your shop writes. It's a poor place to keep the refund rule, though. When the rule changes, fixing it takes another training run.

Before either, try clear instructions and a few good examples in the prompt. That's often enough, and it gives you a baseline.

Start with five real refund questions customers asked and the answers you'd accept. That's your test set, and it tells you more about any proposal than its name does.

## Post 2: carousel (~/Documents/Motown Carousels/rag-and-fine-tuning-explained.pdf)

Document title: AI proposal terms, defined in plain English

Keep this beside the next AI proposal you're asked to approve, so words like weights, context and fine-tuning mean something specific. The full explanation's linked in the comments.

## First comment (both posts)

https://motowntech.com/go/rag-and-fine-tuning-explained
