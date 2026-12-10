# LinkedIn: open-source-licenses-explained

## Post 1: native text

Imagine a driving school that had a portal built for booking lessons and tracking each student's progress. Other driving schools want it, and an investor's reviewers ask for every open source package inside it, with its license.

A typical web app pulls in hundreds. Most ask very little: MIT and Apache 2.0 let you use the code in a closed commercial product if you keep the copyright notice.

A few ask more, and the portal shows when. While it ran only on the school's own server, GPL code inside it generally didn't count as distributed. Install a copy on another school's server and it does, so the source has to be available under the same license.

Host the portal for them instead and the GPL mostly stays quiet. The AGPL doesn't. It treats network use as distribution, so if you changed AGPL code and other schools log in over the web, your changed source has to be available to them.

(General information from a software team, not legal advice.)

The licenses only came up once the portal became a product.

Ask your developers for a tool-generated list of your dependencies and their licenses. If something needs replacing, now is when there's time to do it.

P.S. The write-up explains the main license families in plain words. First comment.

## Post 2: carousel (~/Documents/Motown Carousels/open-source-licenses-explained.pdf)

Document title: A license triage table for your dependencies

Use this to sort your dependency list into licenses that just need a notice and ones someone should review before they're added. It's general information, not legal advice, and the full write-up's in the comments.

## First comment (both posts)

https://motowntech.com/go/open-source-licenses-explained
