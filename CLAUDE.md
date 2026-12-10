# motown-lp

## Git

- **Never add attribution to commit messages.** No `Co-authored-by:` trailers, no
  `Claude-Session:` trailers, no "Generated with Claude Code" footers — in commit
  messages, PR titles, or PR bodies. Commits are authored by the repo owner alone.

## Content

- **Always run generated content through the `humanizer` skill before you
  finish.** This covers page copy, blog posts, LinkedIn posts, carousel text,
  meta descriptions and FAQs: any prose a reader will see. Run it on new
  copy and on rewrites, and do it before reporting the work as done.
- The humanizer removes AI tells. It must not remove opinions, specific
  details or warmth. If a pass leaves a paragraph bland, rewrite it around a
  specific detail instead of accepting the flat version.
- Every piece of copy goes through three skills, in this order:
  1. **Write** with `blog-post` (new posts) or edit with `copy-editing`
     (existing copy). Pick the copy-editing mode first: a point edit touches
     only the line asked about; a review runs the sweeps for clarity, voice,
     "so what" and specificity. Skip its proof, emotion and zero-risk sweeps
     and its expert panel: these are explainers, not sales pages, and the
     "add a number" advice there loses to the no-stats rule below.
  2. **LinkedIn** copy also follows `linkedin-skills:linkedin-post-writer`
     (rules listed under LinkedIn below).
  3. **Humanize** last, with `humanizer`.
- When a fact is missing, write `[NEED: ...]` and ask. Never invent one to
  make a sentence more specific. `.agents/product-marketing.md` holds the
  facts the marketing skills may use.
- Where a skill disagrees with this file, this file wins.

## Voice

Write for a non-technical business owner deciding whether to build, buy or
fix software. Be warm and direct: plain words, one clear opinion per post, and
a dry line now and then where the topic allows it. No hype.

**Case stories** (`category: case-stories`) read like a builder's notebook:
what we ran into at a client, what we decided, why, and what we'd do again.

- Open on the most surprising specific detail, not a thesis.
- Headings say what happened or what we learned, not instructions.
- Advice comes out of the story near the end; it doesn't set the structure.

**Explainers** (`software`, `ai`) read like a trusted advisor: open on a moment
the owner recognizes, give a recommendation and its tradeoff, and end on one
thing they can do this week. `backups-vs-disaster-recovery` is the model.

Every post:

- Grounded and human, with substance: the problem the client had, how we
  approached it, and what changed for the people using it.
- Never write about copy or wording changes, or about code-level work (tests,
  coverage, refactors). Describe what the software does and why, in terms an
  owner would use.
- Case stories may name the technology and explain the technical idea, as
  long as each one is explained in plain words the way an explainer would
  ("A React app builds each page in the browser, so search engines often see
  an empty shell."). Explain the concept; don't list the stack.
- No counts or stat-style numbers (pages, fields, findings, test results,
  milliseconds). They read like a pitch. Keep a number only when it explains
  how something works, like a wait time.
- Read like an explainer, not a sales pitch.
- Never frame our work as doing nothing ("shipped nothing new", "nothing
  changed"). Say what the work was, even when the client couldn't see it.
- Keep it short: about 350 to 600 words for a blog post. Shorter beats
  complete.
- One idea. Cut any section that doesn't serve it; the case study page holds
  the build inventory.
- Say what we think ("We'd skip this." "This is the gap we see most."), but
  only opinions we hold and facts from the site or the user.
- Keep the odd, specific detail. It is the voice. Don't generalize it away.
- "We" for what we did, "you" for the reader's situation. Instructions to the
  reader ("Make sure…", "Also check…") at most once or twice per post.
- Vary sentence length. A short sentence can carry the point.
- Examples: carry one concrete, everyday business through the post (a
  plumbing company, a dental practice) instead of scattering one-line stock
  examples ("a reminder to take a dose", "a warehouse"). Mark it as
  hypothetical; never present it as a client. Vary how you set it up
  ("Say you run...", "Picture a...", "Take a...", or start in the scene)
  so the blog doesn't open the same way twice in a row, and check
  `src/content/blog/` first so no business is used in two posts. The
  plumbing example in `linkedin/native-cross-platform-or-web-app/post.md`
  is the model: customers who use it twice a year get a web page,
  technicians in basements all day get an app.
- Don't write a rulebook. A post that's a default, then a list of signs,
  then a caveat, then homework reads like a lecture. Let the advice come out
  of the example.
- Endings vary too. An explainer still ends on one thing the reader can do,
  but the heading should name the action ("Ask where changes go before
  customers see them"), not repeat "One thing to do this week" on every
  post; use that literal heading on a few at most. Case stories end on what
  we learned, not a stock "What we'd tell another X". The closing /contact
  line asks for something specific to the post ("tell us what's in it"),
  not "tell us about it" every time.
- AI tells to remove on every edit (from `copy-editing` and `humanizer`):
  "it's not X, it's Y" reveals, "no X, no Y, no Z" lists, sentences that
  trail into extra comma clauses ("..., ensuring nothing slips"),
  self-answered questions ("The result?"), colon reveals ("The best part:
  ..."), stock openers ("Here's the thing", "In today's..."), one-line
  closers that repeat the paragraph, and em or en dashes. At most one
  contrast, one list of three and two standalone fragments per post.

## LinkedIn

From `linkedin-skills:linkedin-post-writer`, adapted to this voice:

- Story first for case stories. At most one bulleted list, and not in every
  post.
- Never open with a question. Line one is a statement or a scene, and the
  point lands in the first two lines (about 210 characters, before "see
  more").
- Ignore the skill's number-first opener: the no-stats rule wins. A number
  may open a post only when it explains how something works.
- No "Here's what/how", "Stop X, start Y", "The result?" or "Plot twist:".
- One or two sentences per paragraph, blank line between.
- Show real stakes: what goes wrong for the reader's business if they get
  this wrong.
- Close on something the reader can do or a short line about what the
  article gives them. A specific closing question or a one-line P.S. is fine
  now and then; vary it across posts. "Link's in the comments." is one
  closer among several ("first comment", a P.S., or no article mention at
  all), not the default; check the neighboring posts in `linkedin/` before
  reusing it or opening the closer with "This week,". No engagement bait
  ("tag someone", "comment X to get Y").
- No hashtags, no links in the body (the link goes in the first comment).
- Skip the skill's publishing, scheduling, voice-profile and illustration
  steps; `linkedin/schedule.md` and the carousel script cover those.
