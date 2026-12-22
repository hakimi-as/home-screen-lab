# God of Nowhere

You are the god of a tiny island that mostly worships a potato.

<img src="screenshots/large.png" width="342" alt="God of Nowhere, large size">

## What it is

A small pixel island with a windmill and a giant potato shrine. The hero number is the island's population, and the stats show faith, food and which era the island has reached.

Your power comes from favour, which refills by 1 every 6 hours up to a maximum of 5. Spend it on blessings or rain and watch the island grow into new eras as faith builds up. If you forget about it, nothing bad happens. The islanders just wait.

## How it works

- **Bless:** +8 faith, costs 1 favour.
- **Send rain:** +12 food, costs 2 favour.
- Favour refills 1 point every 6 hours, up to 5.
- Faith unlocks new eras (Era I, II and up).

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

After two rains food is up from 60% to 84% and the population has grown to 20.

<img src="screenshots/medium-later.png" width="342" alt="Medium after taps"> <img src="screenshots/large-later.png" width="342" alt="Large after taps">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
