# LinkedIn: technical-debt-explained

## Post 1: native text

Take an online flower delivery shop that wants checkout to ask whether the bouquet should arrive in the morning or the afternoon. The team says that one question will take two weeks. That's technical debt, and a full rewrite is usually the wrong fix.

Technical debt is the extra work of changing software whose earlier design or shortcuts no longer fit. Ward Cunningham coined the metaphor in 1992, and Martin Fowler puts it in money terms: the extra effort to add features is the interest.

Some of it was a sensible choice, like launching with a simple checkout to see whether people would order bouquets online. Most built up as the shop added weekly subscriptions and same-day delivery, and the software got bent to fit each time.

You can spot it without reading code. A routine release breaks the sales report nobody touched. Estimates keep growing. One person understands how same-day cutoffs are worked out, and everyone waits for them.

A rewrite freezes new work for months, and the new system has to rediscover every rule the old one handled, like the price increase that switches on the week before Valentine's Day. We'd pay the debt down where it hurts instead. Debt in the old wedding-order form nobody uses costs almost nothing. Debt in checkout costs you every week.

This week, ask your team which part they're most nervous about changing, and why. Then put a cost and a priority against the fixes they name.

## Post 2: carousel (~/Documents/Motown Carousels/technical-debt-explained.pdf)

Document title: Technical debt: questions for your team

Bring these to your next planning meeting if you approve engineering budgets but don't read code. Each answer gives you a specific fix to cost and rank, and the full write-up's in the comments.

## First comment (both posts)

https://motowntech.com/go/technical-debt-explained
