# LinkedIn: software-maintenance-after-launch

## Post 1: native text

Imagine a small chain of yoga studios whose class-booking app went live in the spring. One Saturday it stops sending confirmations, and the 9 a.m. class fills with people unsure whether they have a spot. If nobody set a maintenance budget, nobody is sure who gets the alert or who pays for the fix.

Launch often ends the project without settling that. Give maintenance its own budget line from the first month, separate from new features, even when the same people do both.

Most of it is steady work. The app sits on dozens or hundreds of open source packages that keep putting out security fixes, and skipped updates get harder to apply the longer they wait. Browsers and app stores change on their own schedules. Monitoring only helps if a person reads the alerts.

The studios' app also costs more to look after than a brochure site. It talks to a payment provider, a calendar service and an accounting system, and any of them can change underneath it. It has an iPhone app and an Android app alongside the website, so there are three versions to keep current. It holds member data, so a known vulnerability in one of its packages can't wait for next month's cycle.

Before the build team moves on, write down who gets the alerts and who can approve urgent work. Give a copy to whoever runs the studios as well as whoever runs the software.

The full write-up covers how maintenance is usually priced. Link's in the comments.

## Post 2: carousel (~/Documents/Motown Carousels/software-maintenance-after-launch.pdf)

Document title: Maintenance handover: settle these before launch

Go through these with your developer before the build ends, while they've still got the whole system in their heads. Each one's a gap that otherwise falls between teams, and the full write-up's in the comments.

## First comment (both posts)

https://motowntech.com/go/software-maintenance-after-launch
