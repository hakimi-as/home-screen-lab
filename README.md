# home-screen-lab

A collection of iPhone and iPad Home Screen widgets I built with Claude. Most of them are small games that live on my Home Screen, and a couple are practical ones I use every day during my internship.

<img src="widgetverse/screenshots/large.png" width="300" alt="WidgetVerse"> <img src="living-pets/screenshots/large.png" width="300" alt="Living Pets"> <img src="internship-workdays/screenshots/large.png" width="300" alt="Internship Workdays">

Every widget has its own folder with its code, a README that explains how it works, and pictures of each size.

## WidgetVerse and its nine worlds

WidgetVerse puts nine silly worlds in one widget. Each world also exists as its own standalone widget.

| | Widget |
| --- | --- |
| <img src="widgetverse/screenshots/small.png" width="110" alt="WidgetVerse"> | **[WidgetVerse](widgetverse/)** <br> Nine silly little worlds packed into one widget. |
| <img src="corporate-survival/screenshots/small.png" width="110" alt="Corporate Survival"> | **[Corporate Survival](corporate-survival/)** <br> A countdown to escaping the office, with a sanity meter. |
| <img src="god-of-nowhere/screenshots/small.png" width="110" alt="God of Nowhere"> | **[God of Nowhere](god-of-nowhere/)** <br> You are the god of a tiny island that mostly worships a potato. |
| <img src="daily-loot/screenshots/small.png" width="110" alt="Daily Loot"> | **[Daily Loot](daily-loot/)** <br> One free mystery chest a day, full of ridiculous collectibles. |
| <img src="earths-last-defence/screenshots/small.png" width="110" alt="Earth's Last Defence"> | **[Earth's Last Defence](earths-last-defence/)** <br> Your steps charge Earth's shield before tonight's alien raid. |
| <img src="do-not-open/screenshots/small.png" width="110" alt="DO NOT OPEN"> | **[DO NOT OPEN](do-not-open/)** <br> A new suspicious door every day. You will open it. |
| <img src="space-idiots/screenshots/small.png" width="110" alt="Space Idiots"> | **[Space Idiots](space-idiots/)** <br> Send a very questionable crew on timed space missions. |
| <img src="kingdom-of-bad-decisions/screenshots/small.png" width="110" alt="Kingdom of Bad Decisions"> | **[Kingdom of Bad Decisions](kingdom-of-bad-decisions/)** <br> One royal dilemma a day, and you are the king. |
| <img src="the-bunker/screenshots/small.png" width="110" alt="The Bunker"> | **[The Bunker](the-bunker/)** <br> A survival bunker that reacts to the real weather in Kuala Lumpur. |
| <img src="haunted-phone/screenshots/small.png" width="110" alt="Haunted Phone"> | **[Haunted Phone](haunted-phone/)** <br> A polite little ghost lives in your phone and has moods. |

## The rest

| | Widget |
| --- | --- |
| <img src="living-pets/screenshots/small.png" width="110" alt="Living Pets"> | **[Living Pets](living-pets/)** <br> My biggest widget: a full pixel pet that lives on my Home Screen. |
| <img src="pocket-world/screenshots/small.png" width="110" alt="Pocket World"> | **[Pocket World](pocket-world/)** <br> A tiny floating island farm where crops grow in real time. |
| <img src="step-adventure/screenshots/small.png" width="110" alt="Step Adventure"> | **[Step Adventure](step-adventure/)** <br> Your steps walk a pixel adventurer along a fantasy trail. |
| <img src="internship-workdays/screenshots/small.png" width="110" alt="Internship Workdays"> | **[Internship Workdays](internship-workdays/)** <br> A boarding pass that counts down the workdays left in my internship. |

## How these run

These are widgets for the Claude app, not standalone Xcode projects. Each one is a `widget.js` file that the Claude app runs and draws with native iOS widgets. They need the Claude app on iOS or iPadOS 26.4 or later.

None of them need an API key. The Bunker and Living Pets read weather from the free [Open-Meteo](https://open-meteo.com) API, and the pixel art is stored right inside each `widget.js`.

Widgets can't read Apple Health, so the step based ones (Earth's Last Defence and Step Adventure) have buttons to log steps by hand.

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
