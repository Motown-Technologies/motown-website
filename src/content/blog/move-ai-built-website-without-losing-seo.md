---
title: "Moving an AI-built website without losing SEO"
image: ../../assets/blog/move-ai-built-website-without-losing-seo-image.jpg
imageAlt: "A sealed display case holding a brochure next to an open ring binder of loose pages"
cover: ../../assets/blog/move-ai-built-website-without-losing-seo.png
description: "How to give your team an editor for a site built with Bolt, v0, Lovable, Replit or Base44, and move it without losing your Google rankings."
pubDate: 2026-12-10
relatedPages: ["/prototype-to-production", "/migrate-from-wordpress", "/website-redesign"]
category: software
---

Picture a boutique hotel whose owner built the website over a weekend with an AI builder. It looks better than the old one. Then the front-desk manager needs to change the winter package rate and swap in new room photos, and finds there's no login. Every edit goes back to the owner to re-prompt the tool, or to a developer. Rates on the site stay wrong for a week.

Bolt, v0, Lovable, Replit and Base44 all write code, and the words on your pages live inside it. Changing a rate means changing the code.

## Why Google may see an empty page

Many of these tools produce a React app, which builds each page in the visitor's browser. What a search engine first receives can be a nearly empty shell, with the room descriptions filled in only after the scripts run. Google does run those scripts, but it queues the work, and its own [JavaScript guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) still recommends server-side rendering or pre-rendering.

The tools are changing on this. [Lovable](https://docs.lovable.dev/tips-tricks/seo) says newer apps return fully rendered pages, and older ones hand search engines a prepared version while hosted with them. Base44's [documentation](https://docs.base44.com/developers/skills/base44-platform-platform/references/web-tanstack) describes its newer apps as server-rendered, too. Ask whoever built yours which kind you have, and whether the prepared pages travel with the site if you host it elsewhere.

## Three ways to give the front desk an editor

Add an editing layer to the current site. It's the quickest, and every address stays the same. The hotel is still running on code nobody on staff wrote, and the empty-shell question stays open.

Move to WordPress. The editor is familiar and plenty of people can help with it, but the pages get rebuilt anyway and the plugins need constant updates (more in [when to leave WordPress](/blog/when-to-leave-wordpress/)).

Rebuild the site with a content system. Search engines get every page complete, and the manager changes rates and photos in a simple form. The design and the addresses can carry over. It takes longer than an editing layer.

For this hotel, we'd rebuild. An editing layer leaves the prompt-built code in charge, and WordPress trades that for plugin upkeep. A rebuild fixes the missing login and the empty shell in one move.

## What protects your rankings in a move

[Rankings follow addresses](/website-redesign/). Before anything moves, the hotel lists every page Google knows about, from the sitemap and Search Console, and keeps each address where it can. If the winter packages page moves, a permanent (301) redirect on the server sends Google there. Google's [site move guide](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) says to keep those redirects for at least a year.

The titles, headings and text should come across unchanged. A rewrite can wait until the move has settled, so you know what changed the rankings. After launch, submit the new sitemap and watch Search Console for crawl errors. Our [WordPress migration](/migrate-from-wordpress/) page walks through the same redirect work, and [prototype to production](/prototype-to-production/) covers sites that need more than an editor.

## Ask who owns the content before you choose

This week, ask the person who built the site for a copy of every page's text and photos in a form you can open. If that's hard to get, you've learned how stuck you are. If you'd like a second opinion on which path fits, [tell us what the site does](/contact/).
