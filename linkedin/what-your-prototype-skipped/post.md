# LinkedIn: what-your-prototype-skipped

## Post 1: native text

A prototype that works every time you try it has mostly been tested by the person who built it.

Say you run a tutoring company and built a booking app with an AI coding tool over a few weekends. Parents pick a tutor, choose a time and pay a deposit. Families are already asking for the link.

Before they get it, check what a demo never touches. Hiding the "all students" page from parents doesn't stop the server answering that request, so the check has to happen on the server, for every request.

A parent on a slow phone will tap "pay" twice. That shouldn't book two sessions or charge the card twice.

If the bookings live in memory, a restart wipes the week. And if a payment key was ever pasted into the code, deleting it leaves it in the history, so it needs replacing.

We found the same kind of gap in a senior-care operator's low-code prototype, where "submitted by" was a dropdown of six hard-coded names. The workflow was right, so we kept the screens staff knew and rebuilt what sat underneath.

You can start this week in a test copy with dummy data. Sign in as two different parents and try to open each other's bookings, then restart the app and check the bookings are still there.

## Post 2: carousel (~/Documents/Motown Carousels/what-your-prototype-skipped.pdf)

Document title: Tests to run on your prototype before launch

Run these in a test environment with dummy data before a vibe-coded or no-code prototype holds real customer records. Each one checks something a demo never touches.

## First comment (both posts)

https://motowntech.com/go/what-your-prototype-skipped
