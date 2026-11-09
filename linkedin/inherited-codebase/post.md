# LinkedIn: inherited-codebase

## Post 1: native text

A healthcare practice handed us a website someone else had built: a React app, with a developer's admin screen doing duty as the CMS. Nothing was broken, but publishing a change meant asking a developer to run a script.

So the first month went into the foundations. We got a live key out of the code and made the site build and deploy the same way every time, so any change could be made and undone on purpose.

Search engines came next. A typical React app sends an empty page and fills it in with JavaScript in the browser, so search engines often see very little. We rebuilt it to produce finished pages ahead of time, and later so that nothing loads from the back end while a patient browses. It's plain HTML on a CDN now, and it stays up even when the back end is down.

Then the editors. They had no drafts or preview, and sometimes typed raw HTML. The framework underneath was losing support anyway, so we bundled that upgrade with a move to Wagtail, a proper CMS. The practice paid for one migration instead of two.

Every step kept a way back. The old system stayed running, and switching back took one setting.

Patients still see the same site. Editors hit publish, the site rebuilds itself, and a broken build never reaches patients.

Taking over a working system? Before agreeing to new features, have the new team publish a change and roll it back in front of you.

## Post 2: carousel (~/Documents/Motown Carousels/inherited-codebase.pdf)

Document title: Taking over a codebase that still works

If you've inherited software someone else built, run these checks before anyone adds a feature. They come from three years on a healthcare practice's website, and the full write-up's in the comments.

## First comment (both posts)

https://motowntech.com/go/inherited-codebase
