# Corporate Survival

A countdown to escaping the office, with a sanity meter.

<img src="screenshots/large.png" width="342" alt="Corporate Survival, large size">

## What it is

A skeleton slumped at a desk counts down the days until you escape. The big number is days left, and under it sits a short office quip that changes with your mood, like "Inbox zero energy." or "Teams pings are rising."

Sanity starts at 70%. Taking a break pushes it up and logging a meeting drags it down, so the widget turns into a small, honest diary of how the week is really going. It has four mood states that change the quip as sanity rises and falls.

## How it works

- **Take break:** +10 sanity, up to 3 times a day.
- **Log meeting:** -5 sanity and one more meeting on the counter.
- **Coffee:** counts the cups you have had.
- The countdown moves on by itself at midnight.

## Sizes

| Small | Medium |
| --- | --- |
| <img src="screenshots/small.png" width="162" alt="Small"> | <img src="screenshots/medium.png" width="342" alt="Medium"> |

| Large | Extra large |
| --- | --- |
| <img src="screenshots/large.png" width="342" alt="Large"> | <img src="screenshots/extraLarge.png" width="342" alt="Extra large"> |

**Lock Screen**

<img src="screenshots/rectangular.png" width="342" alt="Lock Screen">

## After a few taps

After six meetings sanity is down to 40% and the quip changes.

<img src="screenshots/medium-later.png" width="342" alt="Medium after taps"> <img src="screenshots/large-later.png" width="342" alt="Large after taps">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
