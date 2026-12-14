---
title: "Web app, cross-platform or native app: how to choose"
image: ../../assets/blog/native-cross-platform-or-web-app-image.jpg
imageAlt: "A teacup, a glass beaker and an enamel mug on a blue table, each filled with milk to the same level"
cover: ../../assets/blog/native-cross-platform-or-web-app.png
description: "Choosing between a web app, a cross-platform app and native code starts with what people need from the phone and who maintains it after launch."
pubDate: 2026-11-11
relatedPages: ["/services/mobile-development", "/cross-platform-app-development", "/app-maintenance-and-support", "/responsive-web-design"]
category: software
---

Say you run a plumbing company and someone on the team suggests an app. Start with who would use it. A customer with a dripping tap wants to send a photo and find out when the van is coming, once a year, maybe twice. Nobody installs an app for that. Your technicians are another story: they'd use it all day, often in basements with no signal.

So one business can need both, and who uses the thing and how often settles it. Our default is a web app first. If you do need an app in the store, we build one shared codebase for both platforms and write native pieces only where we must. The tradeoff is that a web app is easier to ignore on a phone, notifications most of all.

## The three options

A [web app](/responsive-web-design/) runs in the phone's browser. People open a link, and every update reaches them the next time they load the page. A native app is written twice, once for iPhone and once for Android, so you're paying to [maintain two apps](/app-maintenance-and-support/). A cross-platform app shares most of its code across both platforms, using a framework such as [React Native](https://reactnative.dev/) or [Flutter](https://flutter.dev/), and goes to both app stores.

## When a web app is enough

The plumber's customers are the web case. Booking a visit and checking on the van is a form and a status page, and a page opened from a text message does it with nothing to install. Persuading people to download an app they'll open twice a year is real work, and it belongs in the comparison.

Notifications are the catch. Since iOS 16.4, a web app can [send push notifications on iPhone](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/), but only after someone adds it to their home screen and says yes. If the product lives on reminders, that's a lot to ask.

For a first version we build a web app by default, and our post on [what to build first in an MVP](/blog/mvp-what-to-build-first/) explains why.

## The signs you need an app in the store

- It needs background location, advanced camera controls or other phone features a browser doesn't offer. (A browser can use the camera and location; it can't do much once the page is closed.)
- People work without a signal for long stretches, like the technician in a basement, and their photos and notes sync once they're back in range.
- Notifications are part of how the product works, like a reminder to take a dose.
- Customers expect to find you in the App Store or Google Play.

If it's only the listing you want, don't wrap your website in a thin app shell. Apple's guidelines say an app should do more than act as [a repackaged website](https://developer.apple.com/app-store/review/guidelines/#minimum-functionality), so a thin wrapper risks rejection.

## Why we start with one codebase

Most of a typical business app is rules, data and talking to the server. That part behaves the same on iPhone and Android, so one team can share it across both. Each platform still needs its own testing and some code of its own. The risk is an app that feels slightly wrong on both, so we keep each platform's habits where people would notice, like navigation and gestures.

Two fully native apps earn their cost when performance is the product (heavy graphics, real-time audio, advanced camera work) or when the app lives on the newest phone features. A single native-only need rarely justifies that. We usually build that one part natively and share the rest. Our [cross-platform app development](/cross-platform-app-development/) page covers how we approach it.

## One thing to do this week

Write down who would use the app and how often, then the tasks they need to finish on a phone, including the awkward ones: poor signal, a missed notification. If nothing on that list needs more than a browser, build a web app.

If you're weighing this for a product of your own, [tell us what people need to do with it](/contact/).
